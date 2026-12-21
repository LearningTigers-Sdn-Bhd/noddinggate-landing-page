import { products, type Product, type ProductSlug } from '../data/products';

const audiences: Product['audience'][] = ['Homestay', 'Airbnb', 'Vacation rental'];

const modules = [
	{
		icon: 'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16 M8 15h3',
		title: 'Bookings and calendar',
		description: 'Every stay on one calendar, with guest details and payment status next to it.',
		links: [
			{ slug: 'homestay-management-system', label: 'Homestay management system' },
			{ slug: 'airbnb-management-software', label: 'Airbnb management software' },
			{ slug: 'vacation-rental-software', label: 'Vacation rental software' },
		],
	},
	{
		icon: 'M4 10a8 8 0 0 1 14-3l2 3m0-6v6h-6 M20 14a8 8 0 0 1-14 3l-2-3m0 6v-6h6',
		title: 'Channel sync',
		description: 'Keep availability and rates aligned across the places you list.',
		links: [
			{ slug: 'homestay-channel-manager', label: 'Homestay channel manager' },
			{ slug: 'airbnb-channel-manager', label: 'Airbnb channel manager' },
			{ slug: 'vacation-rental-channel-manager', label: 'Vacation rental channel manager' },
		],
	},
	{
		icon: 'M20 15a3 3 0 0 1-3 3H9l-5 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3z M8 9h8 M8 13h5',
		title: 'Guest messages',
		description: 'Reply to questions and send arrival details from one inbox.',
		links: [
			{ slug: 'homestay-management-system', label: 'Guest conversations in the homestay system' },
			{ slug: 'airbnb-management-software', label: 'Shared inbox for Airbnb hosts' },
			{ slug: 'homestay-whatsapp-booking', label: 'WhatsApp booking for homestays' },
			{ slug: 'airbnb-automated-messages', label: 'Airbnb automated messages' },
			{ slug: 'vacation-rental-guest-messaging', label: 'Guest messaging for vacation rental teams' },
		],
	},
	{
		icon: 'M10 4h10v16H10 M3 12h12m-4-4 4 4-4 4',
		title: 'Self check-in',
		description: 'Share arrival steps and access details before the guest reaches the door.',
		links: [
			{ slug: 'homestay-self-check-in', label: 'Self check-in for homestays' },
			{ slug: 'airbnb-self-check-in', label: 'Airbnb self check-in' },
			{ slug: 'vacation-rental-self-check-in', label: 'Self check-in for vacation rental portfolios' },
		],
	},
	{
		icon: 'M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3',
		title: 'Smart locks',
		description: 'Give each stay its own entry window, with separate access for cleaners and co-hosts.',
		links: [
			{ slug: 'homestay-smart-lock', label: 'Homestay smart lock' },
			{ slug: 'smart-lock-for-airbnb', label: 'Smart lock for Airbnb' },
			{ slug: 'vacation-rental-smart-lock', label: 'Smart lock for vacation rentals' },
		],
	},
	{
		icon: 'M3 4h18v16H3z M3 9h18 M6 6.5h.2 M9 6.5h.2 M8 13h8 M8 16h5',
		title: 'Direct bookings and websites',
		description: 'Take bookings on your own site, through WhatsApp or on your own domain.',
		links: [
			{ slug: 'homestay-booking-engine', label: 'Homestay booking engine' },
			{ slug: 'airbnb-direct-booking-website', label: 'Direct booking website for Airbnb hosts' },
			{ slug: 'vacation-rental-website-builder', label: 'Vacation rental website builder' },
		],
	},
	{
		icon: 'M3 5h18v14H3z M3 10h18 M7 15h3',
		title: 'Payments and receipts',
		description: 'Track deposits, balances and receipts against each booking.',
		links: [{ slug: 'homestay-management-system', label: 'Payments in the homestay system' }],
	},
	{
		icon: 'M4 3v17h17 M9 16v-4 M14 16V6 M19 16V9',
		title: 'Owner reports and teams',
		description: 'Give owners a clear view of bookings and income, and give your team the right access.',
		links: [
			{ slug: 'vacation-rental-software', label: 'Owner reporting in vacation rental software' },
			{ slug: 'homestay-management-company-software', label: 'Homestay management company software' },
			{ slug: 'airbnb-co-host-software', label: 'Airbnb co-host software' },
			{ slug: 'vacation-rental-property-management-software', label: 'Property management software for vacation rentals' },
		],
	},
] satisfies { icon: string; title: string; description: string; links: { slug: ProductSlug; label: string }[] }[];

export function ModulesSection() {
	return (
		<section id="property-tools" aria-labelledby="tools-title" className="wrap border-b border-ink/15 py-14 lg:py-20">
			<div className="grid grid-cols-[auto_auto_auto] items-end gap-x-3 sm:gap-x-8 lg:grid-cols-[1fr_auto_auto_auto]">
				<h2 id="tools-title" className="col-span-full mb-5 text-3xl font-medium tracking-tight lg:col-span-1 lg:mb-4 lg:text-4xl">
					Explore by property
				</h2>
				{audiences.map((audience, index) => (
					<div className="group contents" key={audience}>
						<label className="flex min-h-14 cursor-pointer items-center justify-center border-b-2 border-transparent text-sm font-medium text-ink-muted hover:text-ink has-checked:border-action has-checked:text-action has-focus-visible:outline-2 has-focus-visible:outline-action sm:text-base">
							<input type="radio" name="property-type" value={audience} defaultChecked={index === 0}
								aria-controls={'tools-' + index} className="sr-only" />
							{audience}
						</label>
						<ul id={'tools-' + index} className="col-span-full row-start-3 hidden border-t border-ink/20 group-has-checked:grid md:grid-cols-2 md:gap-x-12 lg:row-start-2 lg:gap-x-20">
							{modules.map(item => {
								const links = item.links.filter(link => products[link.slug].audience === audience);
								if (!links.length) return null;
								const [main, ...related] = links.sort((a, b) =>
									Number(products[a.slug].family === 'System') - Number(products[b.slug].family === 'System')
								);
								return (
									<li key={item.title} className="border-b border-ink/15 py-6 lg:py-8">
										<a href={products[main.slug].path} className="group/link grid grid-cols-[auto_1fr_auto] gap-x-4 gap-y-2 hover:text-action">
											<svg className="mt-1 size-6 text-action" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
												<path d={item.icon} />
											</svg>
											<h3 className="text-xl font-medium tracking-tight lg:text-2xl">{item.title}</h3>
											<span aria-hidden="true" className="text-xl text-ink-muted group-hover/link:text-action">↗</span>
											<p className="col-start-2 max-w-[44ch] text-[15px] leading-relaxed text-ink-muted">{item.description}</p>
											<span className="sr-only">{main.label}</span>
										</a>
										{related.map(link => (
											<a key={link.slug} href={products[link.slug].path} className="ml-10 inline-flex min-h-11 items-center gap-2 text-sm text-action hover:underline">
												{link.label} <span aria-hidden="true">↗</span>
											</a>
										))}
									</li>
								);
							})}
						</ul>
					</div>
				))}
			</div>
			<div className="mt-8 flex flex-wrap items-center justify-between gap-5">
				<p className="text-ink-muted">Pick the module that matches the next problem you want to fix.</p>
				<a href="/demo" className="inline-flex min-h-11 items-center gap-3 rounded-full bg-action px-5 text-sm font-medium hover:bg-action-deep">
					Book a demo <span aria-hidden="true">↗</span>
				</a>
			</div>
		</section>
	);
}
