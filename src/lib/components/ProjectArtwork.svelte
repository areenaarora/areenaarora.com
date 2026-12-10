<script lang="ts">
 import { base } from '$app/paths';
 export let id: string;
 const image = (name: string) => `${base}/images/work/experience/${name}.webp`;
</script>
<div class="art" class:voyager={id==='voyager'} class:nino={id==='el-nino'} class:myanmar={id==='myanmar'} class:heat={id==='heat'}>
 {#if id==='voyager'}
  <svg class="orbits" viewBox="0 0 800 440" fill="none" aria-hidden="true"><g stroke="#b5b9c7"><ellipse cx="380" cy="260" rx="320" ry="125" transform="rotate(-17 380 260)"/><ellipse cx="380" cy="260" rx="235" ry="80" transform="rotate(-17 380 260)"/><ellipse cx="380" cy="260" rx="140" ry="45" transform="rotate(-17 380 260)"/></g><path d="M110 370 Q280 410 430 240 T750 70" stroke="#000dff" stroke-width="2" stroke-dasharray="4 6"/><circle cx="380" cy="260" r="8" fill="#000dff"/></svg>
  <img class="record layer back" src={image('record-front')} alt="The Golden Record carried aboard Voyager" width="1200" height="1200" />
  <img class="craft layer front" src={`${base}/images/work/selected/voyager-craft.webp`} alt="Voyager spacecraft, with its dish and long instrument booms" width="1200" height="800" fetchpriority="high" />
  <span class="annotation">A journey beyond the solar system</span>
 {:else if id==='el-nino'}
  <img class="ocean layer back" src={`${base}/images/work/selected/el-nino-ocean.svg`} alt="The published story’s diagram of Pacific Ocean circulation" width="1000" height="480" loading="lazy" />
  <img class="rain-map layer front" src={`${base}/images/work/selected/el-nino-map.svg`} alt="The story’s map of rainfall departures by Indian State, October 1–November 23, 2026" width="600" height="678" loading="lazy" />
  <span class="annotation">Ocean → monsoon → decisions on the ground</span>
 {:else if id==='myanmar'}
  <img class="satellite old layer back" src={image('kk-2019')} alt="KK Park in November 2019, before the compound expanded" width="1440" height="903" loading="lazy" />
  <img class="satellite new layer front" src={image('kk-2025')} alt="The same river bend in February 2025, filled with buildings" width="1440" height="903" loading="lazy" />
  <span class="sat-date before">2019</span><span class="sat-date after">2025</span>
  <span class="annotation">Two dates. The same river bend.</span>
 {:else if id==='heat'}
  <span class="heat-word" aria-hidden="true">HEAT</span>
  <img class="worker cook layer back" src={image('sathya')} alt="Sathya, a tiffin cook in Chennai" width="915" height="1080" loading="lazy" />
  <img class="worker fisher layer front" src={image('anand')} alt="Anand, a fisherman in Chennai" width="915" height="1080" loading="lazy" />
  <img class="worker steel layer back" src={image('prakash')} alt="Prakash, a steel worker in Chennai" width="915" height="1080" loading="lazy" />
  <span class="annotation">One city. Different working days.</span>
 {/if}
</div>
<style>
 /* The artwork is a fixed composition. Only its parent project panel moves. */
 .art{position:relative;width:100%;height:clamp(260px,36vw,470px);isolation:isolate;overflow:hidden;pointer-events:none}
 .layer{position:absolute;object-fit:contain}
 .orbits{position:absolute;inset:0;width:100%;height:100%}
 .record{width:25%;height:auto;aspect-ratio:1;object-fit:cover;right:9%;top:8%;border-radius:50%;clip-path:circle(48%)}
 .craft{width:83%;height:90%;left:0;top:4%}
 .annotation{position:absolute;bottom:3px;left:0;font:10px/1.4 ui-monospace,monospace;letter-spacing:.06em;color:#5b6070;text-transform:uppercase}
 .ocean{width:88%;height:70%;left:0;top:4%;transform:rotate(-7deg)}
 .rain-map{width:38%;height:75%;right:3%;bottom:8%;transform:rotate(8deg);filter:drop-shadow(0 0 2px #fff)}
 .satellite{width:70%;height:70%;object-fit:cover}
 .old{left:0;top:3%;transform:rotate(-7deg)}
 .new{right:0;bottom:9%;transform:rotate(5deg)}
 .sat-date{position:absolute;background:white;padding:5px 10px;font:12px ui-monospace,monospace}.before{top:5%;left:2%}.after{bottom:12%;right:2%}
 .heat-word{position:absolute;top:4%;left:5%;font:900 clamp(90px,16vw,210px)/1 Arial,sans-serif;letter-spacing:-.08em;color:#ea482e}
 .worker{height:90%;bottom:6%;width:48%;object-position:bottom}
 .cook{left:0;z-index:2}.fisher{left:29%;z-index:3}.steel{right:-3%;z-index:1}
 @media(max-width:800px){.art{height:340px}.heat-word{font-size:120px}.annotation{font-size:9px}}
 @media(max-width:450px){.art{height:280px}.heat-word{font-size:100px}}
</style>
