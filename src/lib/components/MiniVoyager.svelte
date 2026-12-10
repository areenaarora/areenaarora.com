<script lang="ts">
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	export let paused = false;
	const DAY = 86400000;
	const START = Date.UTC(1977, 8, 6);
	const END = Math.min(Date.now(), Date.UTC(2049, 11, 30));
	const AU_KM = 149597870.7;
	const milestones = [
		{ label: '1977', name: 'Departure', at: START, detail: 'Voyager I begins its journey out of the inner Solar System.' },
		{ label: '1979', name: 'Jupiter', at: Date.UTC(1979, 2, 5, 12, 5, 26), detail: 'Jupiter’s gravity bends and accelerates Voyager towards Saturn.' },
		{ label: '1980', name: 'Saturn', at: Date.UTC(1980, 10, 12, 23, 46, 30), detail: 'The Saturn encounter sends Voyager north of the planetary plane.' },
		{ label: '1990', name: 'Pale Blue Dot', at: Date.UTC(1990, 1, 14, 5, 22), detail: 'Voyager looks back towards Earth for the Pale Blue Dot photograph.' },
		{ label: '2012', name: 'Interstellar', at: Date.UTC(2012, 7, 25), detail: 'Voyager crosses the heliopause, beyond the Sun’s protective bubble.' },
		{ label: 'Now', name: 'Today', at: END, detail: 'Explore Voyager’s continuing journey beyond the heliopause.' }
	];
	const PLANETS = [
		{ key: 'mercury', label: 'Mercury', orbit: 0.387, radius: 0.023, color: 0xaaa8a3, orbitColor: 0x898886, e: 0.20564, i: 7.005, node: 48.331, peri: 29.127 },
		{ key: 'venus', label: 'Venus', orbit: 0.723, radius: 0.057, color: 0xd6b77e, orbitColor: 0xc8aa72, e: 0.00678, i: 3.395, node: 76.68, peri: 54.923 },
		{ key: 'earth', label: 'earth', orbit: 1, radius: 0.06, color: 0x5797cf, orbitColor: 0x4f9bd1, e: 0.01671, i: 0, node: 0, peri: 102.938 },
		{ key: 'mars', label: 'Mars', orbit: 1.524, radius: 0.032, color: 0xb9684d, orbitColor: 0xb65d43, e: 0.09339, i: 1.85, node: 49.56, peri: 286.497 },
		{ key: 'jupiter', label: 'Jupiter', orbit: 5.203, radius: 0.673, color: 0xc6a17b, orbitColor: 0xd09c58, e: 0.04839, i: 1.304, node: 100.474, peri: 274.255 },
		{ key: 'saturn', label: 'Saturn', orbit: 9.537, radius: 0.567, color: 0xd7c28f, orbitColor: 0xbda66a, e: 0.05386, i: 2.486, node: 113.662, peri: 338.936 },
		{ key: 'uranus', label: 'Uranus', orbit: 19.191, radius: 0.241, color: 0x83cbd4, orbitColor: 0x57b7c7, e: 0.04726, i: 0.773, node: 74.017, peri: 96.937 },
		{ key: 'neptune', label: 'Neptune', orbit: 30.069, radius: 0.233, color: 0x4d70bc, orbitColor: 0x536cba, e: 0.00859, i: 1.77, node: 131.784, peri: 273.181 }
	];
	type Sample = [number, number, number, number];
	type Data = { voyager: Sample[]; planets: Record<string, Sample[]> };
	let host: HTMLDivElement;
	let epoch = END;
	let playing = false;
	let loading = true;
	let error = '';
	let detail = milestones[5].detail;
	let distance = '—';
	let signal = '—';
	let focusAt: ((time: number) => void) | undefined;
	let renderAt: ((time: number) => void) | undefined;
	let adjustView: ((action: string) => void) | undefined;
	$: date = new Date(epoch).toISOString().slice(0, 10);
	$: dateLabel = new Intl.DateTimeFormat('en-GB', {day:'numeric', month:'short', year:'numeric', timeZone:'UTC'}).format(epoch);
	$: renderAt?.(epoch);
	$: if (paused) playing = false;

	function interpolate(series: Sample[], at: number): number[] {
		if (at <= series[0][0]) return series[0].slice(1);
		if (at >= series[series.length - 1][0]) return series[series.length - 1].slice(1);
		let low = 0, high = series.length - 1;
		while (low + 1 < high) { const mid = (low + high) >> 1; if (series[mid][0] <= at) low = mid; else high = mid; }
		const a = series[low], b = series[high], mix = (at - a[0]) / (b[0] - a[0]);
		return [1,2,3].map(i => a[i] + (b[i] - a[i]) * mix);
	}
	function choose(at: number, text = 'Move through the timeline to explore Voyager’s journey.') { playing = false; epoch = Math.max(START, Math.min(END, at)); detail = text; renderAt?.(epoch); focusAt?.(epoch); }
	function togglePlay() { if (epoch >= END) epoch = START; playing = !playing; if (playing) adjustView?.('reset'); detail = 'Time-lapse playback · approximately one year per second.'; }

	onMount(() => {
		let disposed = false, cleanup = () => {};
		const abort = new AbortController();
		async function init() {
			try {
				const [graphics, orbitModule, response] = await Promise.all([
					import('three'), import('three/addons/controls/OrbitControls.js'), fetch(`${base}/data/voyager/ephemeris.json`, {signal: abort.signal})
				]);
				if (!response.ok) throw new Error('Trajectory data could not be loaded.');
				const data: Data = await response.json();
				if (disposed) return;
				// The existing Three.js dependency is JavaScript; keep its inferred types local.
				const T: any = graphics;
				const Orbit: any = orbitModule.OrbitControls;
				const scene = new T.Scene();
				scene.background = new T.Color('#ffffff');
				const camera = new T.PerspectiveCamera(43, 1, .01, 300);
				const renderer = new T.WebGLRenderer({antialias: true, alpha: false});
				renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
				renderer.outputColorSpace = T.SRGBColorSpace;
				const canvas = renderer.domElement; canvas.setAttribute('aria-hidden', 'true'); host.appendChild(canvas);
				const controls = new Orbit(camera, canvas);
				controls.enableDamping = false; controls.enableZoom = false; controls.enablePan = false;
				// Preserve ordinary touch scrolling; explicit controls also offer rotation.
				controls.enableRotate = matchMedia('(pointer: fine)').matches;
				canvas.style.touchAction = 'pan-y';
				scene.add(new T.AmbientLight(0xffffff, 1.4));
				const light = new T.DirectionalLight(0xfff5df, 2); light.position.set(0, 10, 8); scene.add(light);
				let dirty = true;
				const toDisplay = (v: number[]) => { const r = Math.hypot(...v); const scale = r ? Math.log1p(r * 1.7) * 5.2 / r : 0; return new T.Vector3(v[0] * scale, v[2] * scale, -v[1] * scale); };
				const labels: {mesh: any; element: HTMLSpanElement}[] = [];
				function label(mesh: any, text: string, important = false) { const el = document.createElement('span'); el.className = 'orbit-label' + (important ? ' important' : ''); el.textContent = text; el.setAttribute('aria-hidden','true'); host.appendChild(el); labels.push({mesh,element:el}); }
				const sun = new T.Mesh(new T.SphereGeometry(.38,24,16),new T.MeshBasicMaterial({color:0xc49a3d})); scene.add(sun); label(sun,'Sun');
				const planets = new Map<string, any>();
				for (const p of PLANETS) {
					const mesh = new T.Mesh(new T.SphereGeometry(Math.max(p.radius, .085),24,16),new T.MeshStandardMaterial({color:p.color, roughness:.8}));
					scene.add(mesh); planets.set(p.key,mesh);
					if (['earth','jupiter','saturn','neptune'].includes(p.key)) label(mesh,p.key === 'earth' ? 'Earth' : p.label);
					if (p.key === 'saturn') { const ring = new T.Mesh(new T.RingGeometry(p.radius*1.25,p.radius*2.3,48),new T.MeshBasicMaterial({color:0xb8a172,side:T.DoubleSide,transparent:true,opacity:.65})); ring.rotation.x = Math.PI/2.5; mesh.add(ring); }
					// Same approximate J2000 reference ellipses and distance transform as the full story.
					const points = Array.from({length:257},(_,i) => {
						const a=i/256*Math.PI*2, rad=Math.PI/180, inc=p.i*rad, node=p.node*rad, u=p.peri*rad+a;
						const r=p.orbit*(1-p.e*p.e)/(1+p.e*Math.cos(a));
						return toDisplay([r*(Math.cos(node)*Math.cos(u)-Math.sin(node)*Math.sin(u)*Math.cos(inc)),r*(Math.sin(node)*Math.cos(u)+Math.cos(node)*Math.sin(u)*Math.cos(inc)),r*Math.sin(u)*Math.sin(inc)]);
					});
					scene.add(new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:p.orbitColor,transparent:true,opacity:.7})));
				}
				// Reuse the original controller's spacecraft construction.
				const craft = new T.Group();
				const dark = new T.MeshStandardMaterial({color:0x333333,roughness:.72});
				const pale = new T.MeshStandardMaterial({color:0xe7e0cc,side:T.DoubleSide});
				const bus = new T.Mesh(new T.CylinderGeometry(.24,.24,.38,10),dark); bus.rotation.z=Math.PI/2; craft.add(bus);
				const dish = new T.Mesh(new T.CylinderGeometry(.52,.08,.16,32,1,true),pale); dish.position.x=-.3; dish.rotation.z=-Math.PI/2; craft.add(dish);
				for (const end of [[1.25,.07,0],[.72,-.78,0],[.42,.25,.9],[.42,.25,-.9]]) craft.add(new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(.1,0,0),new T.Vector3(...end)]),new T.LineBasicMaterial({color:0x746a51})));
				craft.scale.setScalar(.6); scene.add(craft); label(craft,'Voyager I',true);
				const pathSamples = data.voyager.filter(s=>s[0] <= END);
				pathSamples.push([END,...interpolate(data.voyager,END)] as Sample);
				const pathGeometry = new T.BufferGeometry().setFromPoints(pathSamples.map(s=>toDisplay(s.slice(1))));
				const future = new T.Line(pathGeometry,new T.LineBasicMaterial({color:0xb3b6b7,transparent:true,opacity:.4})); scene.add(future);
				const past = new T.Line(pathGeometry.clone(),new T.LineBasicMaterial({color:0xa1692c})); scene.add(past);
				renderAt = (at) => {
					const vector = interpolate(data.voyager,at); craft.position.copy(toDisplay(vector)); craft.lookAt(sun.position);
					let craftScale = .6;
					for (const p of PLANETS) {
						const mesh = planets.get(p.key); mesh.position.copy(toDisplay(interpolate(data.planets[p.key],at)));
						const gap = mesh.position.distanceTo(craft.position);
						// Enlarged bodies must not hide the spacecraft at the real encounter position.
						mesh.scale.setScalar(Math.min(1, gap / (Math.max(p.radius,.085) * (p.key==='saturn'?2.3:1) * 3)));
						craftScale = Math.min(craftScale, gap / 3.9);
					}
					craft.scale.setScalar(Math.max(craftScale,.00001));
					let n=pathSamples.findIndex(s=>s[0]>at); if(n<0) n=pathSamples.length;
					past.geometry.setDrawRange(0,Math.max(1,n));
					const earth = interpolate(data.planets.earth,at); const au=Math.hypot(...vector.map((v,i)=>v-earth[i]));
					const km=au*AU_KM; distance=km>=1e9?(km/1e9).toFixed(2)+' bn km':km>=1e6?(km/1e6).toFixed(2)+' mn km':Math.round(km).toLocaleString('en-GB')+' km'; const minutes=Math.round(au*8.316746);
					signal=minutes>=60 ? `${Math.floor(minutes/60)}h ${minutes%60}m` : minutes ? `${minutes} min` : '<1 min';
					dirty=true;
				};
				const reset = () => { const fit=Math.max(1,1.35/camera.aspect); controls.target.set(0,2,0); camera.near=.01;camera.updateProjectionMatrix();camera.position.set(0,31*fit,40*fit);controls.update();dirty=true; };
				adjustView = (action) => { if(action==='reset') return reset(); const offset=camera.position.clone().sub(controls.target); if(action==='in'||action==='out') offset.multiplyScalar(action==='in'?.8:1.25); else offset.applyAxisAngle(new T.Vector3(0,1,0), action==='left'?.25:-.25); if(offset.length()>5&&offset.length()<120) camera.position.copy(controls.target).add(offset); controls.update(); dirty=true; };
				focusAt = (at) => {
					const milestone = milestones.find(m=>Math.abs(m.at-at)<DAY && ['Jupiter','Saturn'].includes(m.name));
					if(!milestone){reset();return;}
					const planet = planets.get(milestone.name.toLowerCase());
					const midpoint = craft.position.clone().add(planet.position).multiplyScalar(.5);
					const gap = craft.position.distanceTo(planet.position);
					camera.near=Math.min(.01,gap*.04);camera.updateProjectionMatrix();
					controls.target.copy(midpoint);camera.position.copy(midpoint).add(new T.Vector3(0,gap*2.5,gap*4));controls.update();dirty=true;
				};
				controls.addEventListener('change',()=>dirty=true); reset(); renderAt(epoch);
				const resize=new ResizeObserver(()=>{const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return; const previousAspect=camera.aspect;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);if(Math.abs(previousAspect-camera.aspect)>.2)reset();dirty=true;}); resize.observe(host);
				let visible=true; const visibility=new IntersectionObserver(([e])=>visible=e.isIntersecting);visibility.observe(host);
				let frame=0,last=0;
				function animate(now: number) {
					frame=requestAnimationFrame(animate); const delta=last?Math.min((now-last)/1000,.1):0;last=now;
					if(!visible||document.hidden)return;
					if(playing&&!paused){epoch=Math.min(END,epoch+delta*365.25*DAY);renderAt?.(epoch);if(epoch>=END)playing=false;}
					if(!dirty)return;
					renderer.render(scene,camera);
					const w=host.clientWidth,h=host.clientHeight;
					for(const {mesh,element} of labels){ const point=mesh.position.clone().project(camera);const half=(element.textContent?.length||0)*3+7;element.style.left=`${Math.max(half,Math.min(w-half,(point.x*.5+.5)*w))}px`;element.style.top=`${(-point.y*.5+.5)*h}px`;element.style.visibility=Math.abs(point.x)>1||Math.abs(point.y)>1||point.z>1?'hidden':'visible'; }
					dirty=false;
				}
				frame=requestAnimationFrame(animate); loading=false;
				cleanup=()=>{renderAt=undefined;focusAt=undefined;adjustView=undefined;cancelAnimationFrame(frame);resize.disconnect();visibility.disconnect();controls.dispose();scene.traverse((node:any)=>{node.geometry?.dispose();if(node.material)node.material.dispose();});renderer.dispose();canvas.remove();labels.forEach(l=>l.element.remove());};
			} catch(e) { if(!disposed){error=e instanceof Error?e.message:'The 3D view is unavailable.';loading=false;} }
		}
		init();return()=>{disposed=true;abort.abort();cleanup();};
	});
</script>

<section class="mini-voyager" aria-label="Explore Voyager I’s journey">
	<div class="viewer-header"><span>Follow Voyager I</span><time datetime={date}>{dateLabel}</time><a href="https://www.thehindu.com/infographics/2026-11-05/nasa-voyager-i-49-years-in-space/index.html#voyager-journey" target="_blank" rel="noopener noreferrer">Full controller ↗</a></div>
	<div class="space" bind:this={host}>
		{#if loading}<p class="status" role="status">Loading JPL trajectory…</p>{/if}
		{#if error}<p class="status" role="status">The interactive view couldn’t load. <a href="https://www.thehindu.com/infographics/2026-11-05/nasa-voyager-i-49-years-in-space/index.html#voyager-journey" target="_blank" rel="noopener noreferrer">Explore it in the full story ↗</a></p>{/if}
		<span class="view-hint">Drag to orbit · compressed distances</span>
	</div>
	<div class="metrics"><p><span>From Earth</span>{distance}</p><p><span>One-way signal</span>{signal}</p></div>
	<div class="transport"><button class="play" disabled={loading||!!error||paused} aria-label={playing?'Pause Voyager journey':'Play Voyager journey'} on:click={togglePlay}>{playing?'Ⅱ Pause':'▷ Play'}</button><input type="range" aria-label="Voyager mission timeline" min={START} max={END} step={DAY} value={epoch} aria-valuetext={dateLabel} on:input={(e)=>choose(Number(e.currentTarget.value))} disabled={loading||!!error} /><button aria-label="Reset Voyager view" on:click={()=>adjustView?.('reset')} disabled={loading||!!error}>Reset</button></div>
	<div class="milestones" role="group" aria-label="Voyager mission milestones">{#each milestones as m}<button aria-pressed={Math.abs(epoch-m.at)<DAY} on:click={()=>choose(m.at,m.detail)} disabled={loading||!!error}>{m.label}<span>{m.name}</span></button>{/each}</div>
	<p class="event" aria-live="polite">{detail}</p>
	<details class="view-tools"><summary>View controls</summary><div><button on:click={()=>adjustView?.('left')} aria-label="Rotate view left">←</button><button on:click={()=>adjustView?.('right')} aria-label="Rotate view right">→</button><button on:click={()=>adjustView?.('in')} aria-label="Zoom in">+</button><button on:click={()=>adjustView?.('out')} aria-label="Zoom out">−</button></div></details>
	<p class="source">A compact version of the story’s controller. Positions: <a href="https://ssd.jpl.nasa.gov/horizons/" target="_blank" rel="noopener noreferrer">NASA/JPL Horizons</a>. Distances are compressed; planet and spacecraft sizes are enlarged. Orbit rings are approximate. Playback is a time-lapse.</p>
</section>

<style>
	.mini-voyager{min-width:0;width:100%;background:#fff;color:#333;border-block:1px solid #ddd;padding:14px 0 0;}
	.viewer-header{display:flex;justify-content:space-between;gap:12px;align-items:baseline;font-size:22px;}
	.viewer-header a{font:9px/1.4 ui-monospace,monospace;color:#666;text-underline-offset:3px;}
	time{font:10px/1.4 ui-monospace,monospace;color:#777;}
	.space{height:370px;position:relative;overflow:hidden;isolation:isolate;}
	.space :global(canvas){display:block;width:100%;height:100%;}
	.space :global(.orbit-label){position:absolute;transform:translate(-50%,10px);font:9px/1.3 ui-monospace,monospace;color:#777;pointer-events:none;white-space:nowrap;}
	.space :global(.orbit-label.important){color:#8b5928;background:#fffffff0;padding:3px 5px;border-radius:3px;transform:translate(-50%,-25px);}
	.view-hint{position:absolute;left:0;bottom:10px;font:9px/1.4 ui-monospace,monospace;color:#888;z-index:2;pointer-events:none;}
	.status{position:absolute;inset:30% 5% auto;text-align:center;font-size:18px;z-index:3;background:#fff;}
	.metrics{display:flex;gap:35px;border-top:1px solid #eee;padding-top:12px;}
	.metrics p{font:15px/1.5 ui-monospace,monospace;margin:0;}
	.metrics span{display:block;color:#888;font-size:9px;text-transform:uppercase;letter-spacing:.04em;margin-bottom:3px;}
	.transport{display:flex;gap:12px;align-items:center;margin:18px 0;}
	button{background:#fff;border:1px solid #ddd;padding:7px 10px;color:#444;font:11px/1.4 ui-monospace,monospace;cursor:pointer;}
	button:disabled{opacity:.45;cursor:default;}
	button:hover:not(:disabled){border-color:#777;}
	button:focus-visible,input:focus-visible,summary:focus-visible{outline:2px solid #5555ad;outline-offset:3px;}
	input{width:100%;min-width:0;accent-color:#9a753d;cursor:pointer;}
	.play{min-width:72px;}
	.milestones{display:grid;grid-template-columns:repeat(6,1fr);gap:5px;}
	.milestones button{border:0;border-top:1px solid #ddd;padding:8px 0;text-align:left;color:#777;font-size:10px;}
	.milestones button[aria-pressed='true']{border-top-color:#444;color:#222;}
	.milestones span{display:block;font:14px/1.2 var(--serif);margin-top:5px;}
	.event{font-size:17px;line-height:1.3;min-height:44px;margin:14px 0;color:#555;}
	.view-tools{font:10px/1.4 ui-monospace,monospace;color:#777;}
	.view-tools summary{cursor:pointer;}
	.view-tools div{display:flex;gap:8px;margin:10px 0;}
	.source{font:9px/1.6 ui-monospace,monospace;color:#888;margin:12px 0 0;}
	.source a{text-underline-offset:2px;}
	@media(max-width:799px){.space{height:330px}.milestones{grid-template-columns:repeat(3,1fr);gap:7px 15px}.viewer-header{font-size:23px}.source{font-size:10px}.milestones span{font-size:16px}.event{font-size:18px}}
</style>
