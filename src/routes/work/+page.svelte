<script lang="ts">
 import { onMount } from 'svelte';
 import { base } from '$app/paths';
 import VisualWork from '$lib/components/VisualWork.svelte';
 import WorkTransition from '$lib/components/WorkTransition.svelte';
 import { parseWorkCSV, type WorkRow } from '$lib/work';
 let archive:HTMLElement;let archiveHeading:HTMLElement;
 let rows:WorkRow[]=[];let error='';let loaded=false;
 let scope='Writing';let search='';let selectedTypes=new Set<string>();let selectedStacks=new Set<string>();
 const typeName=(r:WorkRow)=>r.type||'Uncategorised';
 const toggle=(set:Set<string>,value:string)=>{const n=new Set(set);n.has(value)?n.delete(value):n.add(value);return n;};
 function setScope(value:string){scope=value;selectedTypes=new Set();selectedStacks=new Set();}
 $: scoped=rows.filter(r=>scope==='All work'||(scope==='Writing'?r.type.toLowerCase()==='writing':r.type.toLowerCase()!=='writing'));
 $: searched=scoped.filter(r=>Object.values(r.raw).join(' ').toLowerCase().includes(search.trim().toLowerCase()));
 $: types=Array.from(new Set(searched.map(typeName))).sort();
 $: typed=searched.filter(r=>!selectedTypes.size||selectedTypes.has(typeName(r)));
 $: stacks=Array.from(new Set(typed.flatMap(r=>r.stacks))).sort();
 $: filtered=typed.filter(r=>!selectedStacks.size||r.stacks.some(s=>selectedStacks.has(s)));
 $: typeCounts=Object.fromEntries(types.map(t=>[t,searched.filter(r=>typeName(r)===t).length]));
 $: stackCounts=Object.fromEntries(stacks.map(s=>[s,typed.filter(r=>r.stacks.includes(s)).length]));
 function pdfHref(value:string){const p=value?.replace(/[\u200B-\u200D\uFEFF]/g,'').trim();return !p||/^(no|n\/a|-)$/i.test(p)?null:/^https?:\/\//i.test(p)?p:`${base}/downloads/${encodeURIComponent(p)}`;}
 function dateISO(date:string){const [d,m,y]=date.split('-');const months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];return d&&m&&y?`${Number(y)<100?2000+Number(y):y}-${String(months.indexOf(m)+1).padStart(2,'0')}-${d.padStart(2,'0')}`:undefined;}
 onMount(()=>{const abort=new AbortController();fetch(`${base}/data/data.csv`,{signal:abort.signal}).then(r=>{if(!r.ok)throw Error(`Unable to load work (${r.status})`);return r.text();}).then(text=>{rows=parseWorkCSV(text);loaded=true;}).catch(e=>{if(e.name!=='AbortError'){error=e.message;loaded=true;}});if(new URLSearchParams(location.search).get('view')==='all')scope='All work';return()=>abort.abort();});
 onMount(()=>{
  const measureHeading=()=>archive.style.setProperty('--archive-heading-height',`${archiveHeading.offsetHeight}px`);
  const resize=new ResizeObserver(measureHeading);resize.observe(archiveHeading);measureHeading();
  return()=>resize.disconnect();
 });

</script>
<svelte:head><title>Work · Areena Arora</title><meta name="description" content="Selected visual stories, interactive explainers and writing by information designer and journalist Areena Arora."/></svelte:head>
<main class="work-page" id="top">
 <header class="intro"><h1><span class="trying">(trying to)</span> make storytelling <span class="headline-highlight">more engaging.</span><br />Here are some of my humble attempts!</h1></header>
 {#if error}<p role="alert">{error}. <a href={`${base}/data/data.csv`}>Open the work index</a>.</p>{:else if loaded}<VisualWork {rows}/><WorkTransition/>{:else}<p class="loading" role="status">Loading selected work…</p>{/if}
 <section class="archive" bind:this={archive} id="writing" aria-labelledby="writing-title">
  <header class="archive-heading" bind:this={archiveHeading}><h2 id="writing-title">Writing</h2><p aria-live="polite">{filtered.length} {scope==='Writing'?'pieces':'projects'}{filtered.length!==scoped.length?` / ${scoped.length}`:''}</p><a href="#top">Back to top ↑</a></header>
  <div class="archive-layout">
   <aside aria-label="Filter work"><fieldset class="scope"><legend>Browse</legend>{#each ['Writing','Other work','All work'] as option}<label><input type="radio" name="scope" value={option} checked={scope===option} on:change={()=>setScope(option)}/><span>{option}</span><small>{rows.filter(r=>option==='All work'||(option==='Writing'?r.type.toLowerCase()==='writing':r.type.toLowerCase()!=='writing')).length}</small></label>{/each}</fieldset>
    <label class="search">Find a piece<input type="search" bind:value={search} placeholder="Search work"/></label>
    {#if types.length>1}<fieldset><legend>Format</legend>{#each types as type}<label><input type="checkbox" checked={selectedTypes.has(type)} on:change={()=>selectedTypes=toggle(selectedTypes,type)}/><span>{type}</span><small>{typeCounts[type]}</small></label>{/each}</fieldset>{/if}
    {#if stacks.length>1}<fieldset><legend>Tools</legend>{#each stacks as stack}<label><input type="checkbox" checked={selectedStacks.has(stack)} on:change={()=>selectedStacks=toggle(selectedStacks,stack)}/><span>{stack}</span><small>{stackCounts[stack]}</small></label>{/each}</fieldset>{/if}
    {#if selectedStacks.size||selectedTypes.size||search}<button class="clear" on:click={()=>{search='';selectedTypes=new Set();selectedStacks=new Set();}}>Clear filters ×</button>{/if}
   </aside>
   <!-- svelte-ignore a11y_no_noninteractive_tabindex (Keyboard access is necessary for this horizontally scrollable table region.) -->
   <div class="table-scroll" tabindex="0" role="region" aria-label="Work table; scroll horizontally on smaller screens">
    <table><caption class="sr-only">{scope}, ordered newest first</caption><colgroup><col class="headline-col"/><col class="date-col"/><col class="source-col"/><col class="summary-col"/><col class="pdf-col"/></colgroup><thead><tr><th scope="col">Headline</th><th scope="col">Date</th><th scope="col">Publication</th><th scope="col">Summary</th><th scope="col">PDF</th></tr></thead><tbody>
    {#each filtered as row}<tr><th scope="row"><a class="headline" href={row.url} target="_blank" rel="noopener noreferrer">{row.headline}</a>{#if scope!=='Writing'}<small class="format">{typeName(row)}</small>{/if}</th><td class="date"><time datetime={dateISO(row.date)}>{row.date}</time></td><td class="source"><a href={row.url} target="_blank" rel="noopener noreferrer">{row.publication||'Read online'} ↗</a></td><td class="summary">{row.summary}</td><td>{#if pdfHref(row.pdf)}<a class="pdf" href={pdfHref(row.pdf)} target="_blank" rel="noopener noreferrer" aria-label={`PDF: ${row.headline}`}>PDF ↗</a>{:else}<span class="empty" aria-label="No PDF available">—</span>{/if}</td></tr>{/each}
    {#if loaded&&!filtered.length}<tr><td colspan="5" class="no-results">No pieces match these filters.</td></tr>{/if}
    </tbody></table>
   </div>
  </div>
 </section>
 
</main>
<style>
 .work-page{--blue:#000dff;max-width:1660px;margin:0 auto;padding:45px 4vw 0;background:#fff}.intro{font-family:Arial,Helvetica,sans-serif;margin-bottom:42px}.intro h1{font-size:clamp(34px,4.4vw,68px);line-height:1.05;font-weight:750;letter-spacing:-.055em;margin:0 0 14px}.loading{min-height:70vh}.archive{--archive-top:0px;--archive-heading-height:130px;scroll-margin-top:var(--archive-top);padding:0 0 80px;border-top:1px solid #18181c}.archive-heading{position:sticky;top:var(--archive-top);z-index:10;background:#fff;display:flex;align-items:baseline;gap:25px;margin:0;padding:28px 0 30px}.archive-heading h2{color:#FF69B4;font:500 clamp(45px,5vw,72px)/1 var(--serif);letter-spacing:-.03em;margin:0}.archive-heading p{font:11px ui-monospace,monospace;color:#66666e}.archive-heading>a{font:11px Arial,sans-serif;margin-left:auto;text-decoration:none}.archive-layout{display:grid;grid-template-columns:160px minmax(0,1fr);gap:35px}aside{font:12px/1.4 Arial,sans-serif;align-self:start;position:sticky;top:calc(var(--archive-top) + var(--archive-heading-height) + 12px)}fieldset{border:0;padding:0;margin:0 0 30px;min-width:0}legend,.search{font-size:10px;letter-spacing:.05em;text-transform:uppercase;color:#686871;margin-bottom:12px}fieldset label{display:flex;align-items:center;gap:8px;margin-bottom:11px;cursor:pointer}fieldset label span{flex:1}fieldset small{font-size:10px;color:#676771}input{accent-color:var(--blue)}input[type=radio],input[type=checkbox]{margin:0;width:12px;height:12px}.search{display:block}.search input{display:block;width:100%;min-width:0;margin-top:10px;padding:9px 0;font:12px Arial,sans-serif;border:0;border-bottom:1px solid #bbb;border-radius:0;background:transparent}.table-scroll{min-width:0;overflow:visible;align-self:start}table{border-collapse:separate;border-spacing:0;width:100%;min-width:0;table-layout:fixed}.headline-col{width:30%}.date-col{width:10%}.source-col{width:12%}.summary-col{width:39%}.pdf-col{width:9%}thead{position:sticky;top:calc(var(--archive-top) + var(--archive-heading-height));z-index:5}thead th{font:10px/1.4 Arial,sans-serif;text-transform:uppercase;letter-spacing:.06em;text-align:left;color:#60606a;background:#fff;border-bottom:1px solid #777;padding:12px 20px 13px 0}tbody th,tbody td{vertical-align:top;text-align:left;padding:28px 22px 29px 0;border-bottom:1px solid #dedee2;font-weight:400}.headline{font:500 25px/1.14 var(--serif);text-decoration:none;letter-spacing:-.015em}.headline:hover,.source a:hover{color:var(--blue)}.summary{font:18px/1.45 var(--serif);color:#62626a}.date,.source{font:10px/1.5 Arial,sans-serif}.source a{text-underline-offset:3px}.date{white-space:nowrap;color:#676771}.pdf{display:inline-block;border:1px solid #bfc0c7;padding:7px 9px;font:10px Arial,sans-serif;text-decoration:none}.pdf:hover{background:var(--blue);border-color:var(--blue);color:#fff}.empty{color:#aaa;font-size:13px}.format{display:block;font:10px Arial,sans-serif;margin-top:12px;color:#666}.clear{padding:0;border:0;background:none;color:var(--blue);font:12px Arial,sans-serif;cursor:pointer}.no-results{font:20px var(--serif)}a:focus-visible,input:focus-visible,button:focus-visible,.table-scroll:focus-visible{outline:2px solid var(--blue);outline-offset:4px}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
 @media(max-width:1000px){.table-scroll{overflow-x:auto;overscroll-behavior-x:contain}table{min-width:1000px}thead{position:static}.archive-layout{grid-template-columns:130px minmax(0,1fr);gap:20px}.work-page{padding-top:30px}}
 @media(max-width:800px){.work-page{padding:30px 22px 0}.intro{margin-bottom:35px}.intro h1{font-size:43px;max-width:550px}.archive-layout{display:block}aside{position:static;display:flex;align-items:start;flex-wrap:wrap;gap:22px;margin-bottom:25px}fieldset{margin:0}.scope{flex:1 0 100%}.scope label{display:inline-flex;margin:12px 20px 0 0}.scope legend{margin:0}.search{width:180px}.archive-heading{gap:12px;flex-wrap:wrap;padding:20px 0 24px}.archive-heading>a{font-size:10px}.headline{font-size:24px}.summary{font-size:18px}table{min-width:1000px}.archive{padding-bottom:50px}}
 @media(max-width:640px){.archive{--archive-top:var(--header-h,56px)}}
 .intro h1 .trying{font-size:calc(1em - 13px)}
 .headline-highlight{background-image:url("/images/work/crayon-highlight.svg");background-repeat:no-repeat;background-size:100% 100%;background-position:center;padding:0 .05em;margin:0 -.05em;box-decoration-break:clone;-webkit-box-decoration-break:clone}
</style>
