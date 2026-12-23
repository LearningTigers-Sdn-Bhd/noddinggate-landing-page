import { guides, type GuideSlug } from '../data/productGuides';
import type { Product } from '../data/products';
import { VacationRental } from './VacationRental';
import { AirbnbManagement } from './AirbnbManagement';
import { StayPreview } from './StayPreview';
import { DemoBanner } from './DemoBanner';
import { Disclosure, ProductFaq, RelatedPages } from './ProductSections';

function Actions() {
	return (
		<div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium">
			<a href="/demo" className="rounded-full bg-action px-5 py-3 hover:bg-action-deep">Book a demo ↗</a>
			<a href="/pricing" className="inline-flex min-h-11 items-center underline underline-offset-4">See pricing</a>
		</div>
	);
}

function Walkthrough({ slug, steps, problems }: Pick<Product, 'steps' | 'problems'> & { slug: GuideSlug }) {
	const guide = guides[slug];
	return (
		<section className="bg-lilac" aria-labelledby="walkthrough">
			<div className="wrap py-12 md:py-16 lg:py-24">
				<div className="mb-7 md:mb-10 grid items-end gap-5 md:grid-cols-2 md:gap-16 lg:mb-14">
					<h2 id="walkthrough" className="editorial">{guide.title}</h2>
					<p className="max-w-[44ch] text-base leading-relaxed text-ink-muted lg:text-lg">
						{guide.intro ?? problems.join(' ')}
					</p>
				</div>
				<div role="radiogroup" aria-labelledby="walkthrough" className="walkthrough grid md:grid-cols-2 md:gap-x-16">
					{steps.map(({ title, body }, index) => (
						<div key={title} className="group contents">
							<label className="col-start-1 md:col-start-2 grid cursor-pointer grid-cols-[2.5rem_1fr] content-center border-t border-ink/20 py-3 md:py-5 hover:text-action has-checked:text-action has-focus-visible:outline-2 lg:grid-cols-[4rem_1fr]">
								<input id={`stay-step-${index}`} type="radio" name="stay" aria-describedby={`stay-description-${index}`} defaultChecked={index === 0} aria-controls={`stay-${index}`} className="sr-only" />
								<span className="step-number pt-1 text-sm tabular-nums">0{index + 1}</span>
								<span className="step-title text-lg font-medium tracking-tight md:text-xl lg:text-2xl">{title}</span>
								<span className="col-start-2 mt-2 hidden max-w-md md:block text-[15px] leading-relaxed text-ink-muted">{body}</span>
							</label>
							<p id={`stay-description-${index}`} className="col-span-full row-start-3 hidden text-[15px] leading-relaxed text-ink-muted max-md:group-has-checked:block">{body}</p>
							<div id={`stay-${index}`} className="col-span-full row-start-4 hidden md:col-span-1 group-has-checked:grid md:col-start-1 md:row-start-1 md:row-end-5 md:pt-0">
								<StayPreview slug={slug} index={index} />
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

function HomestaySections({ product }: { product: Product }) {
	const slug = product.slug as GuideSlug;
	const guide = guides[slug];
	const { problems, steps, features, scenario, panel, comparison } = product;
	return (
		<>
			<Walkthrough slug={slug} problems={problems} steps={steps} />

			<section className="wrap grid items-center gap-10 py-12 md:py-16 md:grid-cols-2 lg:gap-24 lg:py-28" aria-labelledby="features-title">
				<div>
					<h2 id="features-title" className="editorial mb-8">{guide.features}</h2>
					{features.map(({ title, body }, i) => <Disclosure key={title} title={title} body={body} expanded={i === 0} />)}
					<Actions />
				</div>
				<img src={guide.photo} alt="" loading="lazy" width="614" height="614" className="aspect-[4/3] w-full object-cover md:aspect-[4/5]" />
			</section>

			<section className="bg-ink text-paper" aria-labelledby="scenario-title">
				<div className="wrap grid items-center gap-10 py-12 md:py-16 lg:grid-cols-2 lg:gap-24 lg:py-24">
					<div>
						<p className="mb-5 text-sm text-lilac">{scenario.label}</p>
						<h2 id="scenario-title" className="editorial mb-7">{scenario.heading}</h2>
						{scenario.paragraphs.map(text => <p key={text} className="mt-4 max-w-xl leading-relaxed text-paper/85">{text}</p>)}
					</div>
					<figure>
						<figcaption className="mb-4 text-2xl font-medium tracking-tight">{panel.title}</figcaption>
						<ul className="border-b border-white/20">
							{panel.rows.map((row, index) => (
								<li key={`${row.primary}-${row.secondary}`} className="grid grid-cols-[auto_1fr] items-center border-t border-white/20 py-5 sm:grid-cols-[auto_1fr_auto]">
									{guide.unitPhotos[index] && (
										<img src={guide.unitPhotos[index] ?? undefined} alt="" loading="lazy" className="row-span-2 mr-5 size-16 rounded-md object-cover sm:row-span-1 sm:w-24" />
									)}
									<div className="col-start-2"><p className="font-medium">{row.primary}</p><p className="text-sm text-white/70">{row.secondary}</p></div>
									<span className="col-start-2 text-sm text-lilac sm:col-start-3">{row.status}</span>
								</li>
							))}
						</ul>
					</figure>
				</div>
			</section>

			<section className="wrap py-12 md:py-16 lg:py-24" aria-labelledby="comparison-title">
				<h2 id="comparison-title" className="editorial mb-7 md:mb-10 max-w-3xl">{comparison.heading}</h2>
				<table className="w-full table-fixed text-left text-sm leading-relaxed sm:text-base lg:text-lg">
					<thead>
						<tr>
							<th scope="col" className="hidden w-1/5 text-base font-medium md:table-cell">Task</th>
							<th scope="col" className="py-4 pr-3 font-medium">Without NoddingGate</th>
							<th scope="col" className="bg-lilac p-4 font-medium text-action sm:px-8">With NoddingGate</th>
						</tr>
					</thead>
					<tbody>
						{comparison.rows.map(row => (
							<tr key={row.topic} className="border-t border-ink/15 align-top">
								<th scope="row" className="hidden py-6 font-medium md:table-cell">{row.topic}</th>
								<td className="py-5 pr-3 text-ink-muted md:py-6 sm:pr-8">{row.without}</td>
								<td className="bg-lilac px-3 py-5 sm:px-8 md:py-6">{row.withNoddingGate}</td>
							</tr>
						))}
					</tbody>
				</table>
			</section>

		</>
	);
}

export function GuidedProduct({ product }: { product: Product }) {
	const { faqs, alsoSee } = product;
	const portfolio = product.audience === 'Vacation rental';
	const Sections = portfolio ? VacationRental : product.audience === 'Airbnb' ? AirbnbManagement : HomestaySections;
	return (
		<>
			<Sections product={product} />
			<ProductFaq faqs={faqs} editorial />
			<RelatedPages heading={portfolio ? "More tools for vacation rentals" : `More tools for ${product.audience === 'Airbnb' ? 'Airbnb' : 'homestay'} hosts`} alsoSee={alsoSee} editorial />
			<DemoBanner
				topic={product.seoTitle.split('|')[0].trim()}
				description={portfolio ? 'Tell us how many properties you manage and which part of your team’s day you’d like to explore.' : product.audience === 'Airbnb'
					? 'Tell us how many listings you manage and what you’d like to see in your demo.'
					: 'Tell us how many units you manage and which part of a stay you’d like to see.'}
			/>
		</>
	);
}
