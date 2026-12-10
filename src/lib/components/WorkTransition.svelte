<script lang="ts">
 import { onMount } from 'svelte';
 import ProjectArtwork from './ProjectArtwork.svelte';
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
   root.style.setProperty('--travel',`${gutter-settled*travel}px`);root.style.setProperty('--fade',String(1-progress));root.style.setProperty('--shrink',String(.65-progress*.25));
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(measure);}
  const resize=new ResizeObserver(schedule);resize.observe(root);resize.observe(phrase);
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);reduced.addEventListener('change',schedule);narrow.addEventListener('change',schedule);schedule();
  return()=>{cancelAnimationFrame(frame);resize.disconnect();removeEventListener('scroll',schedule);removeEventListener('resize',schedule);reduced.removeEventListener('change',schedule);narrow.removeEventListener('change',schedule);};
 });
</script>
<section class="bridge" bind:this={root} aria-label="Information design + making sense of things">
 <div class="stage" bind:this={stage}><div class="receding" aria-hidden="true"><ProjectArtwork id="heat"/></div><p bind:this={phrase}>Information design <span>+</span> making sense of things</p></div>
</section>
<style>
 .bridge{height:160vh;position:relative;margin:20px -4vw 90px}.stage{position:sticky;top:0;height:100vh;overflow:hidden;display:flex;align-items:center}.stage p{position:relative;flex:none;white-space:nowrap;font:800 clamp(64px,9vw,150px)/1 Arial,Helvetica,sans-serif;letter-spacing:-.065em;margin:0;transform:translate3d(var(--travel,40px),0,0) scale(var(--scale,1));transform-origin:left center;will-change:transform}.stage p span{color:#000dff}.receding{position:absolute;width:65%;right:0;opacity:calc(var(--fade,1)*.35);transform:scale(var(--shrink,.65));transform-origin:right center;pointer-events:none}
 @media(max-width:800px),(prefers-reduced-motion:reduce){.bridge{height:auto;margin:60px 0 100px}.stage{position:static;height:auto;overflow:visible}.stage p{flex:1;min-width:0;width:100%;white-space:normal;font-size:clamp(45px,9vw,80px);transform:none;will-change:auto}.receding{display:none}}
</style>
