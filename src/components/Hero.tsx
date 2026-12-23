import { PageHero } from './PageHero';

const routerCards = [
	{
		audience: 'Homestay owner',
		task: 'Keep deposits, arrival details and guest questions together for your own units.',
		href: '/homestay-management-system',
		linkLabel: 'See the homestay system',
	},
	{
		audience: 'Airbnb host',
		task: 'Keep several listings, guest replies and income in one view instead of switching apps.',
		href: '/airbnb-management-software',
		linkLabel: 'See the Airbnb system',
	},
	{
		audience: 'Property manager',
		task: 'Run every unit and owner report from one portfolio view, without chasing tabs.',
		href: '/vacation-rental-software',
		linkLabel: 'See portfolio software',
	},
];

export function Hero() {
	return (
		<>
			<PageHero
				home
				design="cinematic"
				title="Run your homestay, Airbnb or vacation rental from one place"
				subhead="Bookings, guest messages, check-in and payments in one spot, so you can sort the day from your phone between arrivals."
				secondary={{ href: '#modules', text: "See what's inside" }}
			/>
			<section className="wrap grid gap-8 py-14 md:grid-cols-[1.6fr_1fr] md:gap-x-12 lg:grid-cols-[1.7fr_1fr] lg:gap-x-20 lg:gap-y-12 lg:py-24">
				<h2 className="editorial max-w-[16ch] self-end">
					Start with the <em className="text-action">place you run</em>
				</h2>
				<img src="/noddinggate-terrace.webp" alt="" width="940" height="1410" loading="lazy"
					className="hidden h-0 min-h-full w-full object-cover md:row-span-2 md:block" />
				<div className="grid gap-7 lg:grid-cols-[.9fr_1.1fr] lg:gap-10">
					<img src="/noddinggate-apartment.webp" alt="" width="1440" height="960" loading="lazy"
						className="aspect-[16/9] w-full object-cover md:hidden lg:block lg:h-0 lg:min-h-full" />
					<ul className="divide-y divide-ink/15 border-y border-ink/15 text-sm">
						{routerCards.map((card) => (
							<li key={card.audience}>
								<a className="group block py-4" href={card.href}>
									<h3 className="text-lg font-semibold tracking-tight">{card.audience}</h3>
									<p className="mt-1 mb-2 leading-relaxed text-ink-muted">{card.task}</p>
									<span className="font-medium text-action group-hover:underline">{card.linkLabel} <span aria-hidden="true">↗</span></span>
								</a>
							</li>
						))}
					</ul>
				</div>
			</section>
		</>
	);
}
