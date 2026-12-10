<script lang="ts">
	import { onDestroy } from 'svelte';
	import type { PageData } from './$types';

	export let data: PageData;
	const email = 'mailto:areena.arora@columbia.edu';
	const speakingBio = 'Areena Arora is an editorial coder and data journalist at The Hindu. Her work sits at the intersection of reporting, code, information design and visual storytelling. She previously reported on public education in Tennessee and now develops interactive and data-driven journalism in India. She also teaches workshops on mobile-first design, data journalism and visual storytelling.';
	let bioLabel = 'Copy bio';
	let timer: ReturnType<typeof setTimeout> | undefined;
	async function copyBio() {
		try {
			await navigator.clipboard.writeText(speakingBio);
			bioLabel = 'Copied';
			if (timer) clearTimeout(timer);
			timer = setTimeout(() => { bioLabel = 'Copy bio'; }, 1800);
		} catch {
			bioLabel = 'Select the bio text to copy';
		}
	}
	onDestroy(() => { if (timer) clearTimeout(timer); });
</script>

<svelte:head>
	<title>Workshops & Talks | Areena Arora</title>
	<meta name="description" content="Teaching and workshops on data journalism, information design and visual storytelling by Areena Arora." />
</svelte:head>

<main class="teaching-page">
	<header class="introduction">
		<h1>Workshops &amp; talks</h1>
		<p>I teach data journalism, information design and visual storytelling. Here are some examples!</p>
	</header>

	<section class="workshops" aria-label="Workshops and courses">
		{#each data.workshops as workshop}
			<article id={workshop.id}>
				<div class="workshop-copy">
					<h2>{workshop.title}</h2>
					<p>{workshop.deck}</p>
				</div>
				<details class="workshop-details">
					<summary>Details <span aria-hidden="true">+</span></summary>
					<dl>
						{#each workshop.details as item}
							<div><dt>{item.label}</dt><dd>{item.value}</dd></div>
						{/each}
					</dl>
				</details>
			</article>
		{/each}
	</section>

	<div class="afterword">
		<section class="speaker-bio" aria-labelledby="bio-title">
			<h2 id="bio-title">Speaker bio</h2>
			<div class="bio-content">
				<p>{speakingBio}</p>
				<button type="button" on:click={copyBio} aria-live="polite">{bioLabel}</button>
			</div>
		</section>
		<section class="contact" aria-labelledby="contact-title">
			<h2 id="contact-title">Let’s teach something useful.</h2>
			<p>For a workshop, classroom session or talk, <a href={email}>get in touch</a>.</p>
		</section>
	</div>

	{#if data.library.length}
		<details class="local-library">
			<summary>Teaching library <span>Local preview only</span></summary>
			<p class="library-note">Your material index. This section is omitted from the published page.</p>
			{#each data.library as workshop}
				<section aria-label={workshop.title}>
					<h3>{workshop.title}</h3>
					<ul>{#each workshop.links as link}<li><a href={link.href}>{link.label}</a></li>{/each}</ul>
				</section>
			{/each}
		</details>
	{/if}
</main>

<style>
	.teaching-page{width:min(100% - 48px,960px);margin:0 auto;padding:clamp(50px,7vw,100px) 0 70px;color:#242424}
	h1,h2,h3,p{margin:0}
	.introduction{max-width:650px;margin-bottom:60px}
	h1{font-size:clamp(36px,4.6vw,56px);font-weight:500;line-height:1.05;letter-spacing:-.035em}
	.introduction p{font-size:21px;line-height:1.45;color:#575757;max-width:53ch;margin-top:20px}
	.workshops{border-top:1px solid #dcdcdc}
	.workshops article{display:grid;grid-template-columns:minmax(0,1fr) 280px;gap:40px;padding:29px 0 30px;border-bottom:1px solid #e6e6e6;scroll-margin-top:90px}
	.workshop-copy h2{font-size:27px;font-weight:500;line-height:1.14;letter-spacing:-.015em}
	.workshop-copy>p{font-size:22px;line-height:1.45;color:#626262;margin-top:9px;max-width:45ch}
	summary,button,.library-note{font-family:Arial,Helvetica,sans-serif}
	summary{cursor:pointer;list-style:none;font-size:14px;line-height:1.4;color:#777;min-height:34px;display:flex;align-items:center;gap:16px}
	summary::-webkit-details-marker{display:none}summary span{font-size:15px;color:#929292}details[open]>summary span{transform:rotate(45deg)}
	.workshop-details summary{justify-content:flex-end}
	dl{margin:13px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5}
	dl>div{margin-bottom:12px}dt{color:#777;font-size:13px;letter-spacing:.03em;margin-bottom:3px}dd{margin:0;color:#555}
	.afterword{margin-top:52px;display:grid;gap:40px;align-items:start}
	.contact h2{font-size:25px;font-weight:500;letter-spacing:-.02em}.contact p{font-size:18px;line-height:1.5;color:#626262;margin-top:9px}
	a{color:inherit;text-underline-offset:4px;text-decoration-color:#aaa}a:hover{text-decoration-color:#222}
	.speaker-bio{display:grid;grid-template-columns:180px minmax(0,1fr);gap:35px;border-top:1px solid #dcdcdc;padding-top:30px}.speaker-bio h2{font-size:27px;font-weight:500;line-height:1.14}.speaker-bio p{font-size:21px;line-height:1.5;color:#575757;max-width:64ch}
	button{background:none;border:0;border-bottom:1px solid #bbb;padding:5px 0;font-size:13px;color:#777;cursor:pointer;margin-top:16px}
	summary:focus-visible,a:focus-visible,button:focus-visible{outline:2px solid #8585ae;outline-offset:5px}
	.local-library{margin-top:85px;border-top:1px solid #eee;padding-top:17px}
	.local-library>summary{justify-content:space-between;color:#666}.local-library>summary span{font-size:10px;color:#999;transform:none}
	.library-note{font-size:11px;color:#888;line-height:1.5;margin:12px 0 25px}
	.local-library section{padding:15px 0;border-top:1px solid #eee}.local-library h3{font-size:20px;font-weight:500}.local-library ul{list-style:none;padding:0;margin:10px 0 0;display:flex;gap:5px 22px;flex-wrap:wrap}.local-library a{display:inline-block;padding:7px 0;font:12px/1.5 Arial,Helvetica,sans-serif}
	@media(max-width:650px){.teaching-page{width:calc(100% - 40px);padding-top:42px}.introduction{margin-bottom:36px}.introduction p{font-size:19px}.workshops article{grid-template-columns:1fr;gap:10px;padding:24px 0}.workshop-copy h2{font-size:25px}.workshop-copy>p{font-size:20px}.workshop-details summary{justify-content:flex-start}summary{min-height:44px}.workshop-details dl{display:grid;grid-template-columns:1fr 1fr;gap:8px 20px}.afterword{gap:32px;margin-top:36px}.speaker-bio{grid-template-columns:1fr;gap:16px;padding-top:25px}.speaker-bio h2{font-size:25px}.speaker-bio p{font-size:20px}.contact h2{font-size:24px}.contact p{font-size:17px}.local-library{margin-top:48px}}
</style>
