<script lang="ts">
 import { onMount } from 'svelte';
 import { base } from '$app/paths';
 const artwork = (name:string) => `${base}/images/work/experience/${name}.webp`;
 let root:HTMLElement;let phrase:HTMLElement;let stage:HTMLElement;
 onMount(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');const narrow=matchMedia('(max-width:800px)');let frame=0;
  function measure(){frame=0;if(reduced.matches||narrow.matches){root.style.setProperty('--travel','0px');root.style.setProperty('--fade','0');root.style.setProperty('--scale','1');return;}
   const r=root.getBoundingClientRect();const distance=Math.max(1,root.offsetHeight-stage.offsetHeight);const progress=Math.max(0,Math.min(1,-r.top/distance));
   // Finish the movement early enough to hold the complete phrase on screen.
   const settled=Math.min(1,progress/.8);
   const gutter=Math.max(24,stage.clientWidth*.04);
   const fit=Math.min(1,(stage.clientWidth-gutter*2)/phrase.scrollWidth);
   const scale=1-(1-fit)*settled;
   const travel=Math.max(0,phrase.scrollWidth*scale-stage.clientWidth+gutter*2);
   root.style.setProperty('--scale',String(scale));
   root.style.setProperty('--travel',`${gutter-settled*travel}px`);root.style.setProperty('--fade',String(1-progress));root.style.setProperty('--shrink',String(1-progress*.22));
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(measure);}
  const resize=new ResizeObserver(schedule);resize.observe(root);resize.observe(phrase);
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduced.addEventListener('change',schedule);narrow.addEventListener('change',schedule);schedule();
  return()=>{cancelAnimationFrame(frame);resize.disconnect();removeEventListener('scroll',schedule);removeEventListener('resize',schedule);reduced.removeEventListener('change',schedule);narrow.removeEventListener('change',schedule);};
 });
</script>
<section class="bridge" bind:this={root} aria-label="Information design + making sense of things">
 <div class="stage" bind:this={stage}><div class="receding" aria-hidden="true">
   <img class="satellite" src={artwork('kk-2025')} alt="" width="1440" height="903" loading="lazy" decoding="async"/>
   <img class="ocean" src={`${base}/images/work/selected/el-nino-ocean.svg`} alt="" width="1000" height="480" loading="lazy" decoding="async"/>
   <img class="craft" src={`${base}/images/work/selected/voyager-craft.webp`} alt="" width="1200" height="800" loading="lazy" decoding="async"/>
   <img class="rain-map" src={`${base}/images/work/selected/el-nino-map.svg`} alt="" width="600" height="678" loading="lazy" decoding="async"/>
   <img class="record" src={artwork('record-front')} alt="" width="1200" height="1200" loading="lazy" decoding="async"/>
   <img class="cook" src={artwork('sathya')} alt="" width="915" height="1080" loading="lazy" decoding="async"/>
   <img class="fisher" src={artwork('anand')} alt="" width="915" height="1080" loading="lazy" decoding="async"/>
  </div><p bind:this={phrase}>Information design <span>+</span> making sense of things</p></div>
</section>
<style>
 .bridge{height:160vh;position:relative;margin:20px -4vw 90px}.stage{position:sticky;top:0;height:100vh;overflow:hidden;display:flex;align-items:center}.stage p{position:relative;flex:none;white-space:nowrap;font:800 clamp(64px,9vw,150px)/1 Arial,Helvetica,sans-serif;letter-spacing:-.065em;margin:0;transform:translate3d(var(--travel,40px),0,0) scale(var(--scale,1));transform-origin:left center;will-change:transform}.stage p span{color:#000dff}.receding{position:absolute;inset:8% 3%;opacity:calc(var(--fade,1)*.42);transform:scale(var(--shrink,1));transform-origin:center;pointer-events:none;isolation:isolate}
 .receding img{position:absolute;object-fit:contain}
 .satellite{left:7%;top:36%;width:37%;height:40%;object-fit:cover!important;transform:rotate(-12deg)}
 .ocean{left:33%;top:1%;width:41%;height:36%;transform:rotate(7deg)}
 .craft{left:0;top:0;width:51%;height:76%;transform:rotate(-9deg)}
 .rain-map{right:4%;top:5%;width:24%;height:68%;transform:rotate(10deg)}
 .record{left:34%;bottom:1%;width:20%;height:36%;clip-path:circle(48%)}
 .cook{right:25%;bottom:1%;width:26%;height:65%;object-position:bottom}
 .fisher{right:9%;bottom:0;width:24%;height:59%;object-position:bottom}

 @media(max-width:800px),(prefers-reduced-motion:reduce){.bridge{height:auto;margin:60px 0 100px}.stage{position:static;height:auto;overflow:visible}.stage p{flex:1;min-width:0;width:100%;white-space:normal;font-size:clamp(45px,9vw,80px);transform:none;will-change:auto}.receding{display:none}}
</style>
