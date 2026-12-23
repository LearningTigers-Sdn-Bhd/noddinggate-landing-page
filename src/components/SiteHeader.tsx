import { productList } from '../data/products';
import { Wordmark } from './Wordmark';

const audiences = [...new Set(productList.map(product => product.audience))];
const panel = 'grid max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-2xl border border-ink/10 bg-white p-2 text-sm font-semibold text-ink shadow-xl shadow-ink/15';

const icons = {
	System: 'M3 10 12 3l9 7v10H3z M9 20v-7h6v7',
	'Channel manager': 'M4 8h16l-4-4M20 16H4l4 4',
	Booking: 'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16m-11 5 2 2 4-4',
	'Self check-in': 'M13 4h7v16h-7M3 12h12m-5-5 5 5-5 5',
	'Smart lock': 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2',
	Messaging: 'M4 4h16v13H9l-5 4zM8 9h8m-8 4h5',
	'Property manager': 'M3 21h18M5 21V3h10v18m0-12h4v12M9 7h2m-2 4h2m-2 4h2',
};

const pageLabels: Partial<Record<(typeof productList)[number]['slug'], string>> = {
	'homestay-booking-engine': 'Booking engine',
	'airbnb-direct-booking-website': 'Direct booking website',
	'vacation-rental-website-builder': 'Website builder',
	'homestay-whatsapp-booking': 'WhatsApp bookings',
	'airbnb-automated-messages': 'Automated messages',
	'vacation-rental-guest-messaging': 'Guest messaging',
	'homestay-management-company-software': 'Management companies',
	'airbnb-co-host-software': 'Co-host software',
	'vacation-rental-property-management-software': 'Property management',
};

function MenuTrigger({ children }: { children: string }) {
	return (
		<summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-1 px-3 text-sm font-medium lg:px-0 [&::-webkit-details-marker]:hidden">
			{children}
			<svg aria-hidden="true" className="size-4 motion-safe:transition-transform group-open:rotate-180" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
				<path d="m5 8 5 5 5-5" />
			</svg>
		</summary>
	);
}

function AudienceLinks({ audience }: { audience: (typeof audiences)[number] }) {
	return (
		<div className="grid">
			{productList.filter(product => product.audience === audience).map(({ path, family, slug }) => (
				<a
					key={path}
					href={path}
					className="group/link flex min-h-11 items-center gap-3 rounded-xl px-3 transition-colors hover:bg-lilac/60 hover:text-action focus-visible:bg-lilac focus-visible:text-action lg:min-h-12"
				>
					<svg aria-hidden="true" className="size-5 shrink-0 text-action" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
						<path d={icons[family]} />
					</svg>
					{family === 'System' ? 'Management software' : pageLabels[slug] ?? family}
					<svg aria-hidden="true" className="ml-auto size-4 shrink-0 opacity-0 group-hover/link:opacity-100 group-focus-visible/link:opacity-100 motion-safe:transition-opacity" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
						<path d="M3 10h13m-5-5 5 5-5 5" />
					</svg>
				</a>
			))}
		</div>
	);
}

function SolutionsMenu() {
	return (
		<details className="group" data-property-menu="desktop">
			<MenuTrigger>Solutions</MenuTrigger>
			<div className="absolute left-1/2 top-[calc(50%+1.375rem)] z-40 w-[min(58rem,calc(100vw-3rem))] -translate-x-1/2 pt-2">
				<div className={`${panel} grid-cols-3 divide-x divide-ink/10 py-4`}>
					{audiences.map(audience => (
						<div key={audience} className="px-2">
							<p className="px-3 pb-2 pt-1 text-base font-bold">{audience}</p>
							<AudienceLinks audience={audience} />
						</div>
					))}
				</div>
			</div>
		</details>
	);
}

const navLink =
	'inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline';

export function SiteHeader({ home = false, overlay = home, integrated = false }: { home?: boolean; overlay?: boolean; integrated?: boolean }) {
	const base = home ? '' : '/';
	const links = (
		<>
			<a href={`${base}#modules`} className={navLink}>What's inside</a>
			<a href={`${base}#how-it-works`} className={navLink}>How it works</a>
			<a href="/pricing" className={navLink}>Pricing</a>
		</>
	);
	return (
		<header className={overlay ? "home-nav fixed inset-x-0 top-0 z-30" : integrated ? undefined : "sticky top-0 z-30 bg-paper"}>
			<div className="wrap relative flex min-h-17 items-center justify-between gap-2 md:min-h-21">
				<a href="/" aria-label="NoddingGate home" className="inline-flex min-h-11 items-center rounded-lg max-[390px]:[&>span]:w-26">
					<Wordmark />
				</a>
				<nav aria-label="Main" className="order-last flex items-center gap-4 lg:order-none xl:gap-7">
					<div className="hidden items-center gap-4 lg:flex xl:gap-7">
						<SolutionsMenu />
						{links}
					</div>
					<details className="group/mobile relative lg:hidden" data-property-menu>
						<summary className="flex size-11 list-none rounded-full items-center justify-center [&::-webkit-details-marker]:hidden">
							<span className="sr-only">Menu</span>
							<svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
								<path className="group-open/mobile:hidden" d="M3 6h18M3 12h18M3 18h18" />
								<path className="hidden group-open/mobile:block" d="m5 5 14 14M19 5 5 19" />
							</svg>
						</summary>
						<div className="absolute right-0 top-full z-40 w-[min(19rem,calc(100vw-2.5rem))] pt-1">
							<div className={panel}>
								{audiences.map(audience => (
									<details key={audience} name="mobile-audience" className="group open:border-b open:border-ink/10 open:pb-2">
										<MenuTrigger>{audience}</MenuTrigger>
										<AudienceLinks audience={audience} />
									</details>
								))}
								<div className="mt-1 grid border-t border-ink/10 px-3 pt-1">{links}</div>
							</div>
						</div>
					</details>
				</nav>
				<a
					href="/demo"
					className={integrated ? "page-btn max-lg:ml-auto" : "max-lg:ml-auto relative inline-flex min-h-10 items-center rounded-full bg-action px-3.5 text-[.8125rem] font-medium max-sm:before:absolute max-sm:before:inset-x-0 max-sm:before:-inset-y-0.5 sm:min-h-11 sm:px-5 sm:text-sm transition-colors hover:bg-action-deep"}
				>
					Book a demo
				</a>
			</div>
		</header>
	);
}
