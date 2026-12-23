import { rentalGuides, type RentalSlug } from '../data/rentalGuides';
import { airbnbTools } from '../data/airbnbTools';
import type { Product } from '../data/products';

export function ProductHero({ product }: { product: Product }) {
	if (product.audience === 'Vacation rental') {
		const guide = rentalGuides[product.slug as RentalSlug];
		return (
			<section aria-labelledby="product-title" className="grid min-h-svh grid-rows-[1fr_auto] bg-paper text-ink">
				<div className="relative min-h-60 md:min-h-36">
					<img src={product.heroPhoto} width="1672" height="941" alt="" fetchPriority="high"
						className="absolute inset-0 size-full object-cover" style={{ objectPosition: guide.focus }} />
					<div className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-ink/80 to-transparent" />
				</div>
				<div className="wrap grid items-end gap-5 py-[clamp(1.5rem,5svh,4rem)] md:grid-cols-[1.65fr_1fr] md:gap-10 lg:gap-20">
					<div>
						<p className="mb-3 text-sm font-medium text-action">{guide.label}</p>
						<h1 id="product-title" className="editorial text-[clamp(2.2rem,10vw,4rem)] md:text-[clamp(2.75rem,min(5.55vw,9.5svh),5.5rem)]">
							{product.h1}
						</h1>
					</div>
					<div className="max-w-[27rem] md:pb-1">
						<p className="leading-relaxed text-ink-muted lg:text-lg">{product.subhead}</p>
						<div className="mt-5 flex items-center gap-6 text-sm font-medium">
							<a href="#demo" className="inline-flex min-h-11 items-center gap-3 rounded-full bg-action px-5 hover:bg-action-deep">
								Book a demo <span aria-hidden="true">↘</span>
							</a>
							<a href="/pricing" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">See pricing</a>
						</div>
					</div>
				</div>
			</section>
		);
	}
	if (product.audience === 'Airbnb') {
		return (
			<section aria-labelledby="product-title" className="grid min-h-[calc(100svh-4.25rem)] grid-rows-[auto_1fr] md:min-h-[calc(100svh-5.25rem)] md:grid-cols-[53%_47%] md:grid-rows-1">
				<div className="mx-5 self-center pt-[4svh] pb-6 md:my-8 md:mr-[4vw] md:ml-[max(1.25rem,50vw-38rem)] md:py-0">
					<p className="mb-5 [@media(max-height:640px)]:mb-3 flex items-center gap-3 text-sm font-medium">
						<span aria-hidden="true" className="size-2.5 bg-action" />Airbnb / {airbnbTools[product.slug]?.label ?? 'Multi-listing hosts'}
					</p>
					<h1 id="product-title" className="text-[clamp(1.85rem,9.4vw,4rem)] leading-[.98] font-[550] tracking-[-.067em] text-balance [word-break:keep-all] md:text-[clamp(2.6rem,min(6.15vw,10svh),5.85rem)]">
						{product.h1.replace('co-host', 'co‑host')}
					</h1>
					<p className="mt-6 [@media(max-height:640px)]:mt-3 max-w-[40ch] leading-relaxed text-ink-muted lg:text-xl">{product.subhead}</p>
					<div className="mt-7 [@media(max-height:640px)]:mt-4 flex items-center gap-6 text-sm font-medium">
						<a href="#demo" className="inline-flex min-h-11 items-center gap-3 rounded-full bg-action px-5 hover:bg-action-deep">
							Book a demo <span aria-hidden="true">↘</span>
						</a>
						<a href="/pricing" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">See pricing</a>
					</div>
				</div>
				<div data-enter="right" className="relative min-h-56 md:min-h-[min(8rem,17svh)]">
					<img src={product.heroPhoto} alt="" width="615" height="1242" fetchPriority="high"
						className="absolute inset-0 size-full object-cover object-[50%_65%]" />
				</div>
			</section>
		);
	}
	return (
		<section aria-labelledby="product-title" className="grid min-h-[calc(100svh-4.25rem)] grid-rows-[auto_1fr] md:min-h-[calc(100svh-5.25rem)]">
			<div className="wrap grid items-end gap-5 py-[clamp(1.5rem,5svh,5rem)] [@media(max-height:640px)]:py-3 md:grid-cols-[1.65fr_1fr] md:gap-10 lg:gap-20">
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
			<div className="relative min-h-48 md:min-h-[min(8rem,15svh)]">
				<img src={product.heroPhoto ?? '/noddinggate-courtyard.webp'} alt="" width="1242" height="615" fetchPriority="high"
					className="absolute inset-0 size-full object-cover"
					style={{ objectPosition: product.family === 'Smart lock' ? '68% 50%' : product.family === 'Messaging' ? '50% 78%' : 'center' }} />
			</div>
		</section>
	);
}
