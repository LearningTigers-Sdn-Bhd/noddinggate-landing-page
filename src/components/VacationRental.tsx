import type { Product } from '../data/products';
import { rentalGuides, type RentalSlug, type RentalView } from '../data/rentalGuides';
import { optionsFor, RentalPreview } from './RentalPreview';

const owners = [
	{ name: 'Bay Villas', first: 1, count: 7, stays: 31, arrivals: [1, 4], cleaning: [6] },
	{ name: 'Garden Suites', first: 8, count: 6, stays: 26, arrivals: [9, 12], cleaning: [10, 13] },
	{ name: 'Cliff Houses', first: 14, count: 5, stays: 23, arrivals: [16], cleaning: [18] },
	{ name: 'Harbour Lofts', first: 19, count: 7, stays: 34, arrivals: [19, 21, 24], cleaning: [20] },
];

function OwnerCard({ index }: { index: number }) {
	const { name, first, count, stays, arrivals, cleaning } = owners[index];
	return (
		<>
			<div className="flex flex-wrap items-baseline justify-between gap-2">
				<h3 className="text-2xl font-medium tracking-tight">{name}</h3>
				<span className="text-sm text-ink-muted">September · {stays} stays</span>
			</div>
			<div className="my-7 grid grid-cols-5 gap-1.5 sm:gap-2" aria-label="Units in this portfolio">
				{Array.from({ length: 25 }, (_, j) => {
					const unit = j + 1;
					const selected = unit >= first && unit < first + count;
					return (
						<span key={unit} aria-hidden="true" className={`rounded-sm py-2 text-center text-sm tabular-nums sm:py-3 ${selected ? 'bg-action font-semibold' : 'border border-ink/15 text-ink-muted'}`}>
							{String(unit).padStart(2, '0')}
						</span>
					);
				})}
			</div>
			<p className="sr-only">Units {first} to {first + count - 1}</p>
			<dl className="divide-y divide-ink/15 text-sm">
				{[{ label: 'Arriving today', units: arrivals }, { label: 'Cleaning due', units: cleaning }].map(({ label, units }) => (
					<div key={label} className="flex flex-wrap justify-between gap-2 py-2">
						<dt>{label}</dt><dd className="font-medium">{units.length > 1 ? 'Units' : 'Unit'} {units.join(', ')}</dd>
					</div>
				))}
			</dl>
		</>
	);
}

function Portfolio({ scenario, view }: Pick<Product, 'scenario'> & { view: RentalView }) {
	const options = view === 'portfolio'
		? owners.map(({ name, count }, i) => ({ name, label: `Owner ${'ABCD'[i]} · ${count} units` }))
		: optionsFor(view);
	return (
		<section aria-labelledby="portfolio-title" className="bg-ink text-paper">
			<div className="wrap py-12 md:py-16 lg:py-24">
				<div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
					<div>
						<p className="mb-5 text-sm text-lilac">{scenario.label}</p>
						<h2 id="portfolio-title" className="editorial">{scenario.heading}</h2>
					</div>
					<p className="max-w-xl text-lg leading-relaxed text-lilac">{scenario.paragraphs[0]}</p>
				</div>
				<div role="radiogroup" aria-labelledby="portfolio-title"
					className="mt-10 grid grid-cols-2 lg:mt-16 lg:grid-cols-[2fr_3fr] lg:gap-x-20">
					{options.map(({ name, label }, i) => (
						<div className="group contents" key={label}>
							<label className="grid cursor-pointer items-center gap-1 border-t border-paper/25 py-4 pr-2 text-paper/70 hover:text-white has-checked:border-paper has-checked:text-white has-focus-visible:outline-2 lg:col-start-1 lg:grid-cols-[1fr_auto] lg:py-6">
								<input type="radio" name="example" defaultChecked={i === 0} className="sr-only" aria-controls={`example-${i}`} />
								<span className="text-xs">{label}</span>
								<span className="text-base font-medium tracking-tight lg:col-start-1 lg:text-2xl">{name}</span>
								<span aria-hidden="true" className="hidden text-xl lg:group-has-checked:block lg:col-start-2 lg:row-span-2 lg:row-start-1">→</span>
								<span className="h-1 w-8 group-has-checked:bg-paper lg:hidden" />
							</label>
							<div id={`example-${i}`} className="col-span-full row-start-3 mt-5 hidden content-center bg-lilac p-4 text-ink group-has-checked:grid sm:p-9 lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mt-0">
								{view === 'portfolio' ? <OwnerCard index={i} /> : <RentalPreview view={view} index={i} />}
							</div>
						</div>
					))}
				</div>
				<p className="mt-8 max-w-2xl leading-relaxed text-lilac">{scenario.paragraphs[1]}</p>
			</div>
		</section>
	);
}

export function VacationRental({ product }: { product: Product }) {
	const { steps, features, scenario, comparison } = product;
	const guide = rentalGuides[product.slug as RentalSlug];
	return (
		<>
			<section aria-labelledby="setup-title" className="bg-lilac">
				<div className="wrap py-12 md:py-16 lg:py-24">
					<div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
						<h2 className="editorial" id="setup-title">{guide.setup}</h2>
						<p className="max-w-lg text-lg leading-relaxed text-ink-muted">{guide.intro}</p>
					</div>
					<ol className="mt-10 grid gap-7 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
						{steps.map(({ title, body }, i) => (
							<li key={title} className="border-t border-ink/25 pt-4">
								<span className="editorial text-4xl text-action">0{i + 1}</span>
								<h3 className="mt-5 text-xl font-medium tracking-tight">{title}</h3>
								<p className="mt-2 leading-relaxed text-ink-muted">{body}</p>
							</li>
						))}
					</ol>
				</div>
			</section>
			<section aria-labelledby="operations-title" className="bg-white">
				<div className="wrap py-12 md:py-16 lg:py-24">
					<h2 className="editorial mb-7 md:mb-10 lg:mb-14" id="operations-title">{guide.title}</h2>
					<div className="grid gap-12 md:grid-cols-3 md:gap-6 lg:gap-9">
						{guide.chapters.map(([title, indices], index) => (
							<article key={title}>
								<img alt="" width="498" height="1012" loading="lazy" src={`/vacation/${guide.id === 'portfolio' ? ['villa', 'turnover', 'terrace'][index] : guide.id + '-' + index}.webp`} className="aspect-[5/4] w-full object-cover md:aspect-[4/5]" />
								<h3 className="editorial mt-6 text-4xl xl:text-5xl">{title}</h3>
								{indices.map(i => (
									<div key={i} className="mt-5 border-t border-ink/15 pt-4">
										<h4 className="font-medium">{features[i].title}</h4>
										<p className="mt-2 text-base leading-relaxed text-ink-muted">{features[i].body}</p>
									</div>
								))}
							</article>
						))}
					</div>
				</div>
			</section>
			<Portfolio view={guide.id} scenario={scenario} />
			<section aria-labelledby="workflow-title" className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-24">
				<h2 className="editorial" id="workflow-title">{comparison.heading}</h2>
				<div>
					{comparison.rows.map(row => (
						<div key={row.topic} className="border-t border-ink/20 py-5">
							<h3 className="mb-3 text-xl font-medium tracking-tight">{row.topic}</h3>
							<div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
								<p className="text-ink-muted"><span className="sr-only">Before NoddingGate. </span>{row.without}</p>
								<span className="hidden text-action sm:block" aria-hidden="true">→</span>
								<p className="font-medium text-action"><span className="sr-only">With NoddingGate. </span>{row.withNoddingGate}</p>
							</div>
						</div>
					))}
				</div>
			</section>
		</>
	);
}
