const points = [
	'Your units on one calendar, not a generic sample account.',
	'How a guest question, check-in step and payment sit beside the same booking.',
	'Which modules fit your operation and what a quote would cover.',
];

export function DemoPageIntro() {
	return (
		<div>
			<h1
				id="demo-title"
				className="text-balance text-[clamp(2.6rem,5vw,4.75rem)] font-semibold leading-none tracking-[-0.055em] text-ink"
			>
				Book a demo
			</h1>
			<p className="mt-5 max-w-[44ch] text-lg leading-[1.6] text-ink">
				See NoddingGate with your own units, not a sample account. Tell us what you run and we will walk
				through the workflow that matters to you.
			</p>
		</div>
	);
}

export function DemoDetails() {
	return (
		<div>
			<h2 className="font-display text-3xl font-semibold tracking-tight">What you will see</h2>
			<ul className="mt-3 space-y-3">
				{points.map((point) => (
					<li key={point} className="flex gap-3 text-[16px] leading-[1.6] text-ink">
						<span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
						<span>{point}</span>
					</li>
				))}
			</ul>
			<p className="mt-8 max-w-[44ch] text-base leading-relaxed text-ink">
				Include your unit count and preferred time in your message.
			</p>
		</div>
	);
}
