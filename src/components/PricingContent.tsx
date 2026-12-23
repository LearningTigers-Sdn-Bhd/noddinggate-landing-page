const steps = [
	['Share your setup', 'Tell us how many units you manage, who needs access and which tools you’d like to see.'],
	['Walk through a booking', 'We’ll follow a stay from enquiry to checkout, check your listing connections and discuss what to bring over from your current tools.'],
	['Review your quote', 'You’ll get a written quote covering the units, modules, team access and setup we discussed.'],
];

export function PricingContent() {
	return (
		<>
			<section aria-labelledby="pricing-title" className="grid min-h-[calc(100svh-4.25rem)] grid-rows-[1fr_auto] md:min-h-[calc(100svh-5.25rem)] md:grid-cols-[48%_52%] md:grid-rows-1">
				<div data-enter="left" className="relative min-h-52 md:min-h-32">
					<img src="/noddinggate-blue-hour.webp" width="1920" height="1280" alt="" fetchPriority="high"
						className="absolute inset-0 size-full object-cover object-[87%_62%]" />
				</div>
				<div className="mx-5 self-center [@media(max-height:640px)]:py-3 py-[clamp(1.5rem,5svh,4rem)] md:ml-[6vw] md:mr-[max(1.25rem,50vw-38rem)]">
					<p className="mb-4 text-sm font-medium text-action">NoddingGate pricing</p>
					<h1 id="pricing-title" className="editorial text-[clamp(2.65rem,11vw,4rem)] md:text-[clamp(3rem,min(6.5vw,11svh),6.5rem)]">
						Pricing for the way you host
					</h1>
					<p className="mt-5 max-w-[39ch] leading-relaxed text-ink-muted lg:text-xl">
						Your quote depends on how many units you manage, the tools you use and who needs access. We’ll confirm the price in writing after your walkthrough.
					</p>
					<div className="mt-6 flex flex-wrap items-center gap-x-6 max-[360px]:gap-x-3 max-[360px]:text-xs text-sm font-medium">
						<a href="#demo" className="inline-flex min-h-11 items-center gap-3 rounded-full bg-action px-5 hover:bg-action-deep">Book a demo <span aria-hidden="true">↘</span></a>
						<a href="#quote" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">How it works</a>
					</div>
				</div>
			</section>
			<section id="quote" aria-labelledby="quote-title" className="bg-lilac">
				<div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24 lg:py-24">
					<h2 id="quote-title" className="editorial">How we put your quote together</h2>
					<ol className="divide-y divide-ink/15">
						{steps.map(([title, body], i) => (
							<li key={title} className="grid grid-cols-[auto_1fr] gap-6 py-7 first:pt-0 last:pb-0">
								<span aria-hidden="true" className="editorial text-4xl text-action">0{i + 1}</span>
								<div>
									<h3 className="text-2xl font-medium tracking-tight">{title}</h3>
									<p className="mt-2 max-w-[48ch] leading-relaxed text-ink-muted">{body}</p>
								</div>
							</li>
						))}
					</ol>
				</div>
			</section>
		</>
	);
}
