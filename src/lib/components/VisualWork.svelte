<script lang="ts">
 import { onMount } from 'svelte';
 import { replaceState } from '$app/navigation';
 import { selections, type WorkRow } from '$lib/work';
 import ProjectArtwork from './ProjectArtwork.svelte';
 export let rows: WorkRow[] = [];
 $: projects = selections.flatMap(s => { const row=rows.find(r=>r.url.includes(s.match)); return row ? [{...s,row}] : []; });
 let root: HTMLElement;
 let track: HTMLElement;
 let current = 0;
 let position = 0;
 let linear = false;
 const clamp = (n:number) => Math.max(0,Math.min(1,n));
 // Hold each composition, then share a reversible transition with its neighbour.
 const entrance = (i:number,at:number) => clamp((i-at-.2)/.6);
 const departure = (i:number,at:number) => clamp((at-i-.2)/.6);
 const effects = ['flip','reveal','zoom'];
 function panelMotion(i:number,at:number,staticMode:boolean){
  if(staticMode)return `z-index:${i+1}`;
  const incoming=entrance(i,at),outgoing=departure(i,at);
  const arriving=incoming>0;
  const effect=effects[arriving?i-1:i];
  const amount=arriving?incoming:outgoing;
  const t=amount*amount*(3-2*amount);
  let transform='none',clip='none',opacity=1;
  if(effect==='flip'){
   // Turn the complete card edge-on, then turn the next card into view.
   transform=`translateZ(${-Math.sin(t*Math.PI)*90}px) rotateY(${arriving?t*180:-t*180}deg)`;
   opacity=t<.5?1:0;
  }else if(effect==='reveal'){
   // The next complete panel opens through an iris over the receding one.
   if(arriving){clip=`circle(${(1-t)*85}% at 50% 45%)`;transform=`scale(${1+t*.08})`;}
   else transform=`scale(${1-t*.12})`;
  }else if(effect==='zoom'){
   // Trade depth rather than horizontal position: one card shrinks, the next unfolds.
   transform=arriving?`rotateZ(${t*16}deg) scale(${1-t*.48})`:`rotateZ(${-t*12}deg) scale(${1-t*.38})`;
   opacity=arriving?Math.min(1,(1-t)*2):1;
  }
  return `z-index:${i+1};transform:${transform};clip-path:${clip};opacity:${opacity}`;
 }
 function visit(event:MouseEvent,id:string) {
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  const target=document.getElementById(id);
  const url=new URL(location.href);url.hash=id;replaceState(url,{});
  target?.scrollIntoView({behavior:linear?'auto':'smooth',block:'start'});
 }
 onMount(() => {
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const narrow=matchMedia('(max-width: 800px)');
  let frame=0;let restoreFrame=0;let typeFrame=0;
  const index=root.querySelector<HTMLElement>('.index')!;
  function fitIndex(){
   typeFrame=0;
   if(linear){index.style.removeProperty('--index-size');return;}
   const links=Array.from(index.querySelectorAll<HTMLElement>('a:not(.writing-jump)'));
   const footer=index.querySelector<HTMLElement>('.writing-jump')!;
   const available=index.clientHeight-footer.getBoundingClientRect().height-10;
   let low=22,high=160;
   // Fit typography, rather than adding empty space between project entries.
   for(let i=0;i<12;i++){
    const size=(low+high)/2;index.style.setProperty('--index-size',`${size}px`);
    const height=links.reduce((sum,link)=>sum+link.getBoundingClientRect().height,0);
    const fitsWidth=links.every(link=>link.scrollWidth<=link.clientWidth+1);
    if(height<=available&&fitsWidth)low=size;else high=size;
   }
   index.style.setProperty('--index-size',`${low.toFixed(2)}px`);
  }
  function scheduleType(){if(!typeFrame)typeFrame=requestAnimationFrame(fitIndex);}
  function measure(){
   frame=0;
   if(linear){
    const chapters=Array.from(root.querySelectorAll<HTMLElement>('.project'));
    chapters.forEach((el,i)=>{const r=el.getBoundingClientRect();if(r.top<=innerHeight*.45&&r.bottom>innerHeight*.45)current=i;});
   }else{
    position=Math.max(0,Math.min(projects.length-1,(20-track.getBoundingClientRect().top)/innerHeight));
    current=Math.round(position);
   }
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(measure);}
  function preference(){linear=reduced.matches||narrow.matches;schedule();scheduleType();}
  reduced.addEventListener('change',preference);narrow.addEventListener('change',preference);
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('resize',scheduleType);
  const resize=new ResizeObserver(()=>{schedule();scheduleType();});resize.observe(root);resize.observe(index);preference();
  const hash=decodeURIComponent(location.hash.slice(1));
  if(projects.some(p=>p.id===hash))restoreFrame=requestAnimationFrame(()=>document.getElementById(hash)?.scrollIntoView());
  return()=>{cancelAnimationFrame(frame);cancelAnimationFrame(restoreFrame);cancelAnimationFrame(typeFrame);resize.disconnect();reduced.removeEventListener('change',preference);narrow.removeEventListener('change',preference);removeEventListener('scroll',schedule);removeEventListener('resize',schedule);removeEventListener('resize',scheduleType);};
 });
</script>
<section class={`showcase ${linear ? 'linear' : ''}`} bind:this={root} style={`--count:${projects.length}`} aria-label="Selected interactive projects">
 <nav class="index" aria-label="Project index">
  {#each projects as p,i}
   <a href={`#${p.id}`} on:click={(e)=>visit(e,p.id)} class:active={current===i} aria-current={current===i?'location':undefined}><span class="number">0{i+1}</span><span class="name"><span class="project-name">{p.name}</span><small>{p.label}</small></span><span class="arrow" aria-hidden="true">↗</span></a>
  {/each}
  <a class="writing-jump" href="#writing">Writing & other work ↓</a>
 </nav>
 <div class="projects" bind:this={track}>
  {#if !linear}{#each projects as p,i}<div class="chapter-anchor" id={p.id} style={`--chapter:${i}`} aria-hidden="true"></div>{/each}{/if}
  <div class="stage">
   {#each projects as p,i}
    <article class={`project ${current===i ? 'active' : ''} ${linear||Math.abs(position-i)<1 ? 'visible' : ''}`} id={linear?p.id:undefined} inert={!linear&&current!==i} aria-hidden={!linear&&current!==i} aria-labelledby={`${p.id}-title`} style={panelMotion(i,position,linear)}>
     <div class="resting">
      <div class="mobile-label">0{i+1} / {p.label}</div>
      <ProjectArtwork id={p.id}/>
      <div class="caption"><p class="publication">{p.row.publication} / {p.row.date}</p><h2 id={`${p.id}-title`}>{p.row.headline}</h2><p class="description">{p.row.summary}</p><p class="credit">{p.row.role}</p><a class="explore" href={p.row.url} target="_blank" rel="noopener noreferrer">Explore project ↗<span class="sr-only"> — {p.name}</span></a></div>
      <p class="asset-credit">{p.id==='voyager'?'Spacecraft & Golden Record: NASA/JPL-Caltech. Orbit lines are schematic.':p.id==='myanmar'?'Satellite imagery: Google Earth, as published in The Hindu.':p.id==='heat'?'Photographs: Ragu R., Jothi Ramalingam B. & S. Shivaraj / The Hindu.':'Diagrams from the published story by Areena Arora / The Hindu. Rainfall map: IMD.'}</p>
     </div>
    </article>
   {/each}
  </div>
 </div>
</section>
<style>
 .showcase{display:grid;grid-template-columns:31% minmax(0,1fr);gap:5%;font-family:Arial,Helvetica,sans-serif}.index{position:sticky;top:30px;align-self:start;display:flex;flex-direction:column;height:calc(100svh - 60px);padding:0;overflow-y:auto}.index a{display:flex;gap:14px;flex:0 0 auto;border-top:1px solid #dedee2;padding:18px 0;text-decoration:none;color:#72727a;align-items:center}.number{font:11px ui-monospace,monospace}.name{font-size:var(--index-size,clamp(32px,4.5vw,76px));line-height:1.04;font-weight:700;letter-spacing:-.045em;flex:1}.project-name{display:block;max-width:9ch}.name small{display:block;font-size:clamp(13px,calc(var(--index-size,48px)*.3),22px);line-height:1.4;font-weight:400;letter-spacing:0;margin-top:8px;color:#66666e}.arrow{opacity:0;font-size:29px}.index .active{color:#000dff}.active .arrow{opacity:1}.index a:hover,.index a:focus-visible{color:#000dff}.index a:focus-visible,.explore:focus-visible{outline:2px solid #000dff;outline-offset:5px}.index .writing-jump{font:12px/1.5 Arial,sans-serif;color:#252530;margin-top:auto;border:0;padding:22px 0 0}.projects{position:relative;height:calc(var(--count)*100svh);min-width:0}.chapter-anchor{position:absolute;top:calc(var(--chapter)*100svh);height:1px;width:100%;scroll-margin-top:20px}.stage{position:sticky;top:20px;height:calc(100svh - 40px);perspective:1400px;isolation:isolate;overflow:clip}/* Each boundary has its own effect; artwork and text remain one panel. */
 .project{position:absolute;inset:0;visibility:hidden;pointer-events:none;background:#fff;transform-origin:50% 50%;backface-visibility:hidden}.project.visible{visibility:visible}.project.active{pointer-events:auto}.resting{position:relative;height:100%;display:flex;flex-direction:column;padding:0 0 8px}.resting :global(.art){flex:1 1 0;min-height:0;height:auto}.caption{position:relative;flex:0 0 auto;max-width:none;padding-top:20px}.publication{font:12px/1.5 ui-monospace,monospace;color:#64646e;text-transform:uppercase;letter-spacing:.06em;margin:4px 0 12px}.caption h2{font-size:clamp(28px,3vw,42px);line-height:1.08;letter-spacing:-.035em;margin:0 0 12px}.description{font-size:clamp(16px,1.35vw,20px);line-height:1.5;max-width:62ch;margin:0 0 13px}.credit{font-size:13px;line-height:1.5;color:#62626a;margin:0 0 18px}.explore{font-size:16px;font-weight:700;color:#000dff;text-underline-offset:5px}.asset-credit{flex:0 0 auto;font:11px/1.5 Arial,sans-serif;color:#72727a;margin:20px 0 0;max-width:600px}.mobile-label{display:none}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}

 
 @media(min-width:801px) and (max-height:620px){.caption{padding-top:12px}.caption h2{font-size:28px}.description{font-size:16px}.credit{margin-bottom:12px}.asset-credit{margin-top:12px}}
 .linear.showcase{display:block}.linear .index{position:static;display:flex;flex-direction:row;height:auto;overflow:visible;gap:18px;flex-wrap:wrap;padding:0 0 35px}.linear .index a{border:0;padding:0;gap:6px}.linear .index .name{font-size:16px;letter-spacing:-.02em}.linear .project-name{max-width:none}.linear .name small,.linear .arrow,.linear .index .writing-jump{display:none}.linear .projects{height:auto}.linear .stage{position:static;height:auto;perspective:none;overflow:visible}.linear .project{position:relative;inset:auto;transform:none;background:transparent;visibility:visible;pointer-events:auto;margin-bottom:75px;scroll-margin-top:calc(var(--header-h,64px) + 12px)}.linear .resting{height:auto;display:block;padding:0;transform:none}.linear .resting :global(.art){height:clamp(280px,36vw,470px);flex:none}.linear .caption,.linear .asset-credit{opacity:1;transform:none;transition:none}.linear .mobile-label{display:block;font:10px ui-monospace,monospace;color:#62626a;margin-bottom:15px}.linear .caption h2{font-size:28px}.linear .description{font-size:16px}.linear .credit{font-size:12px}.linear .asset-credit{font-size:10px}.linear .explore{font-size:15px}
 @media(max-width:800px){.linear .resting :global(.art){height:340px}}
 @media(max-width:450px){.linear .resting :global(.art){height:280px}}
 @media(prefers-reduced-motion:reduce){.caption,.asset-credit{transition:none}}
</style>
