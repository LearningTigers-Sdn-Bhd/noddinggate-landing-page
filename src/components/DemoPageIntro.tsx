const steps = [
	['We review your details', 'We look at your property and the tools you picked.'],
	['A short call', 'We check how you run things today, so the walkthrough fits your operation.'],
	['Walkthrough and written quote', 'You see the workflow with your setup, then get a quote for the tools you need.'],
];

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
				className="text-balance text-[2.125rem] sm:text-[clamp(2.6rem,5vw,4.75rem)] font-semibold leading-none tracking-[-0.055em] text-ink"
			>
				Book a demo
			</h1>
			<p className="mt-3 max-w-[44ch] leading-[1.55] sm:mt-5 sm:text-lg sm:leading-[1.6] text-ink">
				See NoddingGate with your own units, not a sample account. Tell us what you run and we will walk
				through the workflow that matters to you.
			</p>
		</div>
	);
}

export function DemoNextSteps() {
	return (
		<div>
			<h2 className="text-lg font-semibold tracking-tight sm:text-xl">What happens next</h2>
			<ol className="mt-4 space-y-4 max-sm:text-[.9375rem] sm:space-y-5">
				{steps.map(([title, body], i) => (
					<li key={title} className="grid grid-cols-[auto_1fr] gap-3 sm:gap-4">
						<span aria-hidden="true" className="grid size-8 place-items-center sm:size-9 rounded-full bg-white font-medium text-action">{i + 1}</span>
						<div>
							<h3 className="font-semibold">{title}</h3>
							<p className="mt-0.5 max-w-[40ch] leading-relaxed">{body}</p>
						</div>
					</li>
				))}
			</ol>
		</div>
	);
}

export function DemoDetails() {
	return (
		<div>
			<h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">What you will see</h2>
			<ul className="mt-3 space-y-3">
				{points.map((point) => (
					<li key={point} className="flex gap-3 text-[.9375rem] sm:text-base leading-[1.6] text-ink">
						<span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
						<span>{point}</span>
					</li>
				))}
			</ul>
		</div>
	);
}
