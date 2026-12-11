/** Shared by every route, including links rendered after navigation or filtering. */
const palette = ['#E85F5C', '#2d632c', '#DC8BE5', '#000dff', '#3C91E6'] as const;

export function installLinkHoverColors() {
	function linkAt(target: EventTarget | null): HTMLAnchorElement | null {
		return target instanceof Element ? target.closest<HTMLAnchorElement>('a[href]') : null;
	}

	function recolor(link: HTMLAnchorElement) {
		const previous = link.style.getPropertyValue('--link-hover-color');
		const choices = palette.filter((color) => color !== previous);
		link.style.setProperty('--link-hover-color', choices[Math.floor(Math.random() * choices.length)]);
		link.dataset.linkHover = '';
	}

	function onPointerOver(event: PointerEvent) {
		if (event.pointerType === 'touch') return;
		const link = linkAt(event.target);
		if (!link || (event.relatedTarget instanceof Node && link.contains(event.relatedTarget))) return;
		recolor(link);
	}

	function onFocusIn(event: FocusEvent) {
		const link = linkAt(event.target);
		if (link?.matches(':focus-visible') && !link.matches(':hover')) recolor(link);
	}

	document.addEventListener('pointerover', onPointerOver);
	document.addEventListener('focusin', onFocusIn);
	return () => {
		document.removeEventListener('pointerover', onPointerOver);
		document.removeEventListener('focusin', onFocusIn);
	};
}
