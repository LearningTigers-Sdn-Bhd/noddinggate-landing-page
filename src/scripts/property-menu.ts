for (const menu of document.querySelectorAll<HTMLDetailsElement>('[data-property-menu]')) {
	const trigger = menu.querySelector('summary')!;
	let hovering = false;

	menu.addEventListener('pointerenter', event => {
		if (event.pointerType !== 'mouse' || !matchMedia('(min-width: 48rem)').matches) return;
		hovering = !menu.open;
		menu.open = true;
	});
	menu.addEventListener('pointerleave', event => {
		if (event.pointerType !== 'mouse') return;
		hovering = false;
		if (!menu.matches(':focus-within')) menu.open = false;
	});
	trigger.addEventListener('click', event => {
		if (hovering && event.detail > 0) event.preventDefault();
		hovering = false;
	});
	document.addEventListener('keydown', event => {
		if (menu.open && event.key === 'Escape') {
			menu.open = false;
			hovering = false;
			trigger.focus();
		}
	});
	for (const event of ['click', 'focusin']) {
		document.addEventListener(event, e => {
			if (!(e.target instanceof Element)) return;
			if (!menu.contains(e.target) || (event === 'click' && e.target.closest('a'))) {
				menu.open = false;
			}
		});
	}
}
