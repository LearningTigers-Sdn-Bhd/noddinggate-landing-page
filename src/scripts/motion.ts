const motion = matchMedia('(prefers-reduced-motion: no-preference)');
let cleanup: (() => void) | undefined;

function startMotion() {
	const controller = new AbortController();
	const { signal } = controller;
	const compact = matchMedia('(max-width: 47.99rem)');
	const running = new Map<Element, Animation>();
	const observer = new IntersectionObserver(entries => {
		const delays = new Map<Element, number>();
		for (const entry of entries) {
			const el = entry.target;
			// Replay on downward entry, without restarting when a transform crosses the edge.
			if (!entry.isIntersecting) {
				if (entry.boundingClientRect.bottom <= 0) running.get(el)?.cancel();
				continue;
			}
			if (entry.boundingClientRect.top < 0 || running.has(el) || el.matches(':focus-within')) continue;

			const section = el.closest('section, nav, footer') ?? document.body;
			const delay = delays.get(section) ?? 0;
			const interval = compact.matches ? 40 : 65;
			delays.set(section, Math.min(delay + interval, interval * 3));

			let transform = 'translateY(22px)';
			let duration = 600;
			if (el.matches('h2')) {
				transform = 'translateY(36px)';
				duration = 720;
			} else if (el.matches('img, article')) {
				transform = 'translateY(32px) scale(.95)';
				duration = 800;
			} else if (el.matches('#modules button, main nav li, main details')) {
				transform = 'translateX(-20px)';
			} else if (el.matches('[role="radiogroup"], #modules figcaption, main table')) {
				transform = 'translateY(24px) scale(.975)';
				duration = 740;
			}

			const animation = el.animate([
				{ opacity: 0, transform },
				{ opacity: 1, transform: 'none' },
			], {
				duration: compact.matches ? duration * .8 : duration,
				delay,
				easing: 'cubic-bezier(.2,.75,.2,1)',
				fill: 'backwards',
			});
			running.set(el, animation);
			animation.onfinish = animation.oncancel = () => running.delete(el);
		}
	});

	// Observe the stationary wrapper at the viewport edge so the artwork can replay.
	const sketch = document.querySelector('[data-sketch]');
	const sketchObserver = new IntersectionObserver(entries => {
		for (const entry of entries) entry.target.toggleAttribute('data-visible', entry.isIntersecting);
	});
	if (sketch) sketchObserver.observe(sketch);

	// Observe the content itself so tall sections reveal in reading order on phones.
	const targets = [
		'main h2', 'main h2 + p', 'main section:not(:has(h1)) img[width]:not([width="48"], article img)',
		'main section:not(:has(h1)) article:not([id])', 'main ol > li', 'main nav li',
		'main li:has(> a.group)', 'main details', 'main [role="radiogroup"]:not(.walkthrough)',
		'.walkthrough > .group > label', '.walkthrough > .group > div > :first-child',
		'#modules button', '#modules figcaption', '#property-tools li', 'main h2 + ul > li', '#demo :is(a, button)', 'main table',
		'[aria-labelledby="workflow-title"] div:has(> h3)',
		'[aria-labelledby="comparison-title"] dl', '[aria-labelledby="scenario-title"] ul > li',
		'footer .wrap > *',
	];
	for (const el of document.querySelectorAll(targets.join(','))) {
		if (el.closest('[role="radiogroup"] [id], .page-dashboard') &&
			!el.matches('#property-tools li, .walkthrough > .group > div > :first-child')) continue;
		observer.observe(el);
	}

	// Never make keyboard users wait for a control to finish entering.
	document.addEventListener('focusin', event => {
		if (!(event.target instanceof Element)) return;
		for (const animation of running.values()) {
			const effect = animation.effect;
			if (effect instanceof KeyframeEffect && effect.target?.contains(event.target)) animation.cancel();
		}
	}, { signal });

	const banner = document.querySelector<HTMLElement>('#demo.bg-action');
	if (banner) {
		const reset = () => {
			banner.style.removeProperty('--pointer-x');
			banner.style.removeProperty('--pointer-y');
		};
		banner.addEventListener('pointermove', event => {
			if (event.pointerType !== 'mouse') return;
			const rect = banner.getBoundingClientRect();
			banner.style.setProperty('--pointer-x', String((event.clientX - rect.left) / rect.width - .5));
			banner.style.setProperty('--pointer-y', String((event.clientY - rect.top) / rect.height - .5));
		}, { signal });
		banner.addEventListener('pointerleave', reset, { signal });
		signal.addEventListener('abort', reset);
	}

	return () => {
		controller.abort();
		observer.disconnect();
		sketchObserver.disconnect();
		for (const animation of running.values()) animation.cancel();
	};
}

function syncMotion() {
	cleanup?.();
	cleanup = motion.matches ? startMotion() : undefined;
}

motion.addEventListener('change', syncMotion);
syncMotion();
