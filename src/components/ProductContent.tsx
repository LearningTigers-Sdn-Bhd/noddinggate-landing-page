import { PageHero } from './PageHero';
import type { Product } from '../data/products';

function ActionLinks() {
	return (
		<div className="mt-7 flex flex-wrap gap-3">
			<a
				href="/demo"
				className="inline-flex min-h-12 items-center rounded-full bg-action px-6 text-base font-bold text-ink transition-colors hover:bg-action-deep"
			>
				Book a demo
			</a>
			<a
				href="/pricing"
				className="inline-flex min-h-12 items-center rounded-full border border-line px-6 text-base font-bold text-ink transition-colors hover:bg-white"
			>
				See pricing
			</a>
		</div>
	);
}

export function ProductContent({ product }: { product: Product }) {
	const panoramic = product.audience === 'Homestay';
	const showPanel = product.audience !== 'Vacation rental';
	const panel = (
		<figure>
			<div className="rounded-[24px] border border-ink/10 bg-white p-5 shadow-[0_30px_60px_-42px_rgba(30,27,75,0.45)] sm:p-6">
				<div className="flex items-baseline justify-between gap-3">
					<span className="font-display text-lg font-extrabold">{product.panel.title}</span>
					<span className="text-sm font-medium text-ink-muted">Illustrative view</span>
				</div>
				<ul className="mt-4 divide-y divide-ink/10 text-[15px]">
					{product.panel.rows.map((row) => (
						<li
							key={`${row.primary}-${row.secondary}`}
							className={
								row.highlight
									? '-mx-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-xl bg-lilac px-3 py-3.5'
									: 'flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3.5'
							}
						>
							<div>
								<p className="font-semibold">{row.primary}</p>
								<p className="text-sm text-ink-muted">{row.secondary}</p>
							</div>
							<span className="text-sm font-semibold">{row.status}</span>
						</li>
					))}
				</ul>
			</div>
			<figcaption className="mt-3 text-sm text-ink-muted">{product.panel.caption}</figcaption>
		</figure>
	);

	return (
		<>
			{panoramic ? (
				<section aria-labelledby="product-title" className="grid min-h-[calc(100dvh-4.25rem-1px)] grid-rows-[auto_1fr] md:min-h-[calc(100dvh-5.25rem-1px)]">
					<div className="wrap grid items-end gap-5 py-[clamp(1.5rem,5dvh,5rem)] [@media(max-height:640px)]:py-3 md:grid-cols-[1.65fr_1fr] md:gap-10 lg:gap-20">
						<div>
							<p className="mb-4 text-sm font-medium text-action">{product.audience} / {product.family}</p>
							<h1 id="product-title" className="editorial text-[clamp(2.2rem,10vw,4rem)] md:text-[clamp(2.75rem,4.8vw,4.25rem)]">
								{product.h1}
							</h1>
						</div>
						<div className="max-w-[27rem] md:pb-1">
							<p className="leading-relaxed text-ink-muted lg:text-lg">{product.subhead}</p>
							<div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-medium">
								<a href="/demo" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-action px-5 hover:bg-action-deep">
									Book a demo <span aria-hidden="true">↗</span>
								</a>
								<a href="/pricing" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
									See pricing
								</a>
							</div>
						</div>
					</div>
					<div className="relative min-h-[min(8rem,15dvh)]">
						<img src={product.heroPhoto ?? '/roommah-courtyard.webp'} alt="" width="1920" height="1280" fetchPriority="high"
							className="absolute inset-0 size-full object-cover object-[65%_62%]" />
					</div>
				</section>
			) : (
				<PageHero
					design={product.audience === 'Airbnb' ? 'swiss' : 'product'}
					title={product.h1}
					subhead={product.subhead}
					label={product.audience + ' / ' + product.family}
					panel={product.panel}
				/>
			)}

			<section aria-labelledby="problems-title" className="border-t border-ink/10 bg-white">
				<div className="mx-auto grid max-w-[1160px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12 lg:py-16">
					<div className={showPanel ? 'self-center space-y-6' : 'contents'}>
						<h2
							id="problems-title"
							className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em]"
						>
							What the week looks like now
						</h2>
						<ul className="divide-y divide-ink/10">
							{product.problems.map((problem) => (
								<li key={problem} className="py-4 font-display text-xl font-bold leading-snug first:pt-0 last:pb-0">
									{problem}
								</li>
							))}
						</ul>
					</div>
					{showPanel && panel}
				</div>
			</section>

			<section aria-labelledby="steps-title" className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 lg:py-16">
				<h2
					id="steps-title"
					className="max-w-[28ch] text-balance font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em]"
				>
					How it works in {product.steps.length} steps
				</h2>
				<ol className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
					{product.steps.map((step, index) => (
						<li key={step.title} className="border-t border-ink/15 pt-4">
							<span aria-hidden="true" className="font-display text-2xl font-extrabold text-ink-muted">
								{String(index + 1).padStart(2, '0')}
							</span>
							<h3 className="mt-2 font-display text-lg font-extrabold">{step.title}</h3>
							<p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{step.body}</p>
						</li>
					))}
				</ol>
			</section>

			<section aria-labelledby="features-title" className="border-t border-ink/10 bg-white">
				<div className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 lg:py-16">
					<h2
						id="features-title"
						className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em]"
					>
						What you get
					</h2>
					<div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
						{product.features.map((feature) => (
							<div key={feature.title} className="border-t border-ink/10 pt-4">
								<h3 className="font-display text-lg font-extrabold">{feature.title}</h3>
								<p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-ink-muted">
									{feature.body}
								</p>
							</div>
						))}
					</div>
					<ActionLinks />
				</div>
			</section>

			<section aria-labelledby="scenario-title" className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 lg:py-16">
				<p className="text-sm font-semibold text-ink-muted">{product.scenario.label}</p>
				<h2
					id="scenario-title"
					className="mt-2 max-w-[24ch] text-balance font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em]"
				>
					{product.scenario.heading}
				</h2>
				<div className="mt-5 space-y-4">
					{product.scenario.paragraphs.map((paragraph) => (
						<p key={paragraph} className="max-w-[64ch] text-[16px] leading-[1.65] text-ink-muted">
							{paragraph}
						</p>
					))}
				</div>
				<p className="mt-4 text-sm text-ink-muted">Illustrative setup, not a customer story.</p>
			</section>

			<section aria-labelledby="comparison-title" className="border-y border-ink/10 bg-white">
				<div className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 lg:py-16">
					<h2
						id="comparison-title"
						className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em]"
					>
						{product.comparison.heading}
					</h2>
					<p className="mt-3 max-w-[52ch] text-base leading-relaxed text-ink-muted">
						{product.comparison.intro}
					</p>
					<div className="mt-7 hidden gap-6 border-b border-ink/15 pb-3 text-sm font-bold md:grid md:grid-cols-[160px_1fr_1fr]">
						<span aria-hidden="true" />
						<span className="text-ink-muted">Without Roommah</span>
						<span>With Roommah</span>
					</div>
					<ul>
						{product.comparison.rows.map((row) => (
							<li
								key={row.topic}
								className="grid gap-2 border-b border-ink/10 py-5 md:grid-cols-[160px_1fr_1fr] md:gap-6"
							>
								<h3 className="font-display text-base font-extrabold">{row.topic}</h3>
								<p className="text-[15px] leading-relaxed text-ink-muted">
									<span className="mb-0.5 block text-sm font-semibold text-ink md:hidden">
										Without Roommah
									</span>
									{row.without}
								</p>
								<p className="text-[15px] leading-relaxed text-ink">
									<span className="mb-0.5 block text-sm font-semibold text-ink-muted md:hidden">
										With Roommah
									</span>
									{row.withRoommah}
								</p>
							</li>
						))}
					</ul>
				</div>
			</section>

			<section aria-labelledby="faq-title" className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 lg:py-16">
				<h2
					id="faq-title"
					className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em]"
				>
					Questions hosts ask
				</h2>
				<div className="mt-6 max-w-[72ch] border-t border-ink/10">
					{product.faqs.map((faq) => (
						<details key={faq.question} className="group border-b border-ink/10">
							<summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
								<span>{faq.question}</span>
								<span
									aria-hidden="true"
									className="shrink-0 text-2xl font-normal leading-none text-ink-muted transition-transform group-open:rotate-45"
								>
									+
								</span>
							</summary>
							<p className="pb-4 text-[16px] leading-[1.65] text-ink-muted">{faq.answer}</p>
						</details>
					))}
				</div>
			</section>

			<section aria-labelledby="also-see-title" className="border-t border-ink/10 bg-white">
				<div className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 lg:py-16">
					<h2
						id="also-see-title"
						className="font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em]"
					>
						Also see
					</h2>
					<ul className="mt-5 grid gap-x-10 border-t border-ink/10 md:grid-cols-2">
						{product.alsoSee.map((link) => (
							<li key={link.slug} className="border-b border-ink/10">
								<a
									href={`/${link.slug}`}
									className="inline-flex min-h-11 items-center py-2 text-base font-bold underline underline-offset-4"
								>
									{link.label}
								</a>
							</li>
						))}
					</ul>
					<ActionLinks />
				</div>
			</section>
		</>
	);
}
