import { PageHero } from './PageHero';

const factors = [
	{
		title: 'Unit count',
		body: 'The number of units and properties you manage is the first thing that shapes a quote.',
	},
	{
		title: 'Modules you need',
		body: 'Bookings, channel sync, guest messages, check-in, payments or owner reporting, depending on your operation.',
	},
	{
		title: 'Team access',
		body: 'Whether staff need their own logins and assigned tasks or roles.',
	},
	{
		title: 'Setup needs',
		body: 'What has to move from your current tools, spreadsheets or chat threads.',
	},
];

const nextSteps = [
	{
		title: 'Book a demo',
		body: 'Tell us your unit count and the parts of the day that take the most time.',
	},
	{
		title: 'Walk through your setup',
		body: 'We look at the modules that fit and confirm what connects for your listings.',
	},
	{
		title: 'Get a written quote',
		body: 'Pricing follows the walkthrough, with the scope written down before you commit.',
	},
];

export function PricingContent() {
	return (
		<>
			<PageHero
				design="swiss"
				demoHref="/demo#demo"
				label="Pricing"
				title="Pricing that fits the units you run"
				subhead="We quote after a walkthrough. Price depends on the size of your operation and the modules you need, so the quote matches your setup."
				secondary={{ href: '/#modules', text: "See what's inside" }}
			/>

			<section aria-labelledby="factors-title" className="border-y border-ink/10 bg-white">
				<div className="mx-auto grid max-w-[1160px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12 lg:py-16">
					<h2
						id="factors-title"
						className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em]"
					>
						What changes the price
					</h2>
					<div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
						{factors.map((factor) => (
							<div key={factor.title} className="border-t border-ink/10 pt-4">
								<h3 className="font-display text-lg font-extrabold">{factor.title}</h3>
								<p className="mt-2 max-w-[46ch] text-[15px] leading-relaxed text-ink-muted">
									{factor.body}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<section aria-labelledby="next-title" className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 lg:py-16">
				<h2
					id="next-title"
					className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em]"
				>
					What happens next
				</h2>
				<ol className="mt-8 grid gap-8 md:grid-cols-3">
					{nextSteps.map((step, index) => (
						<li key={step.title} className="border-t border-ink/15 pt-4">
							<span aria-hidden="true" className="font-display text-2xl font-extrabold text-ink-muted">
								{String(index + 1).padStart(2, '0')}
							</span>
							<h3 className="mt-2 font-display text-lg font-extrabold">{step.title}</h3>
							<p className="mt-2 max-w-[40ch] text-[15px] leading-relaxed text-ink-muted">{step.body}</p>
						</li>
					))}
				</ol>
				<a
					href="/demo"
					className="mt-8 inline-flex min-h-12 items-center rounded-full bg-action px-6 text-base font-bold text-ink transition-colors hover:bg-action-deep"
				>
					Book a demo
				</a>
			</section>
		</>
	);
}
