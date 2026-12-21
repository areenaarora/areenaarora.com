<script lang="ts">
 import { base } from '$app/paths';
 export let id: string;
 let comparison=50;
 const image = (name: string) => `${base}/images/work/experience/${name}.webp`;
</script>
<div class="art" class:voyager={id==='voyager'} class:nino={id==='el-nino'} class:myanmar={id==='myanmar'} class:heat={id==='heat'}>
 {#if id==='delimitation'}
  <div class="map-preview">
   <div class="map-copy">
    <p>Redraw<br class="map-break" /> the map.</p>
    <span>One fictional district, three constituencies.</span>
   </div>
   <img src={`${base}/images/work/selected/delimitation-map.svg`} alt="A river runs through a fictional district divided into three constituencies, shown in blue, teal and gold." width="650" height="460" />
  </div>
 {:else if id==='voyager'}
  <svg class="orbits" viewBox="0 0 800 440" fill="none" aria-hidden="true"><g stroke="#b5b9c7"><ellipse cx="380" cy="260" rx="320" ry="125" transform="rotate(-17 380 260)"/><ellipse cx="380" cy="260" rx="235" ry="80" transform="rotate(-17 380 260)"/><ellipse cx="380" cy="260" rx="140" ry="45" transform="rotate(-17 380 260)"/></g><path d="M110 370 Q280 410 430 240 T750 70" stroke="#000dff" stroke-width="2" stroke-dasharray="4 6"/><circle cx="380" cy="260" r="8" fill="#000dff"/></svg>
  <img class="record layer back" src={image('record-front')} alt="The Golden Record carried aboard Voyager" width="1200" height="1200" />
  <img class="craft layer front" src={`${base}/images/work/selected/voyager-craft.webp`} alt="Voyager spacecraft, with its dish and long instrument booms" width="1200" height="800" fetchpriority="high" />
 {:else if id==='el-nino'}
  <img class="game-preview" src={`${base}/images/work/selected/el-nino-game.webp`} alt="Snapshot of the El Niño game: a hand-drawn farm, reservoir and a crop-choice slider asking what farmers should sow" width="1280" height="720" fetchpriority="high"/>
 {:else if id==='myanmar'}
  <div class="comparison" style={`--split:${comparison}%`}>
   <img src={image('kk-2025')} alt="KK Park in February 2025, with the expanded compound filling the river bend" width="1440" height="903" loading="lazy"/>
   <img class="comparison-before" src={image('kk-2019')} alt="The same area in November 2019, before the compound expanded" width="1440" height="903" loading="lazy"/>
   <div class="comparison-dates" aria-hidden="true"><span>November 2019</span><span>February 2025</span></div>
   <div class="comparison-line" aria-hidden="true"><span>↔</span></div>
   <input type="range" min="0" max="100" step="1" bind:value={comparison} aria-label="Compare KK Park satellite imagery from November 2019 and February 2025" aria-valuetext={`${comparison}% of the 2019 image revealed`}/>
  </div>
 {:else if id==='heat'}
  <span class="heat-word" aria-hidden="true">HEAT</span>
  <img class="worker cook layer back" src={image('sathya')} alt="Sathya, a tiffin cook in Chennai" width="915" height="1080" loading="lazy" />
  <img class="worker fisher layer front" src={image('anand')} alt="Anand, a fisherman in Chennai" width="915" height="1080" loading="lazy" />
  <img class="worker steel layer back" src={image('prakash')} alt="Prakash, a steel worker in Chennai" width="915" height="1080" loading="lazy" />
 {/if}
</div>
<style>
 /* The artwork is a fixed composition. Only its parent project panel moves. */
 .art{position:relative;width:100%;height:clamp(260px,36vw,470px);isolation:isolate;overflow:hidden;pointer-events:none}
 .layer{position:absolute;object-fit:contain}
 .orbits{position:absolute;inset:0;width:100%;height:100%}
 .record{width:25%;height:auto;aspect-ratio:1;object-fit:cover;right:9%;top:8%;border-radius:50%;clip-path:circle(48%)}
 .craft{width:83%;height:90%;left:0;top:4%}
 
 .game-preview{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
 .map-preview{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,2fr) minmax(0,3fr);align-items:center;gap:clamp(12px,2vw,30px);padding:clamp(16px,3vw,48px);color:#192447}
 .map-copy p{margin:0 0 .24em;font:700 clamp(31px,min(5.6vw,10vh),90px)/.94 var(--serif,Georgia,serif);letter-spacing:-.055em}
 .map-copy span{font:500 clamp(12px,1.3vw,17px)/1.4 Arial,sans-serif}
 .map-preview img{width:100%;height:100%;min-height:0;object-fit:contain}
 @media(max-width:540px){
  .map-preview{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr);text-align:center;gap:8px}
  .map-break{display:none}
 }
 .comparison{position:relative;width:100%;height:100%;overflow:hidden;pointer-events:auto}
 .comparison img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
 .comparison-before{clip-path:inset(0 calc(100% - var(--split)) 0 0)}
 .comparison-dates{position:absolute;top:12px;left:12px;right:12px;display:flex;justify-content:space-between;pointer-events:none}
 .comparison-dates span{background:rgb(255 255 255 / 94%);padding:6px 9px;font:11px/1.2 ui-monospace,monospace;color:#111}
 .comparison-line{position:absolute;left:var(--split);top:0;bottom:0;width:2px;background:#fff;box-shadow:0 0 0 1px rgb(0 0 0 / 25%);transform:translateX(-50%);pointer-events:none}
 .comparison-line span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:grid;place-items:center;width:40px;height:40px;background:#fff;border:1px solid #555;border-radius:50%;font:23px Arial,sans-serif;color:#111}
 .comparison input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}
 .comparison:focus-within{outline:3px solid #000dff;outline-offset:-3px}
 .heat-word{position:absolute;top:4%;left:5%;font:900 clamp(90px,16vw,210px)/1 Arial,sans-serif;letter-spacing:-.08em;color:#ea482e}
 .worker{height:90%;bottom:6%;width:48%;object-position:bottom}
 .cook{left:0;z-index:2}.fisher{left:29%;z-index:3}.steel{right:-3%;z-index:1}
 @media(max-width:800px){.art{height:340px}.heat-word{font-size:120px}}
 @media(max-width:450px){.art{height:280px}.heat-word{font-size:100px}}
</style>
