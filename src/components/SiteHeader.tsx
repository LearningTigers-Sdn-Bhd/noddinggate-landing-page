import { productList } from '../data/products';
import { Wordmark } from './Wordmark';

const properties = productList.filter(product => product.family === 'System');

const navLink =
	'inline-flex min-h-11 items-center text-sm font-medium underline-offset-4 hover:underline';

export function SiteHeader({ home = false, integrated = false, demoHref = '#demo' }: { home?: boolean; integrated?: boolean; demoHref?: string }) {
	const base = home ? '' : '/';
	const links = (
		<>
			<a href={`${base}#modules`} className={navLink}>What's inside</a>
			<a href={`${base}#how-it-works`} className={navLink}>How it works</a>
			<a href="/pricing" className={navLink}>Pricing</a>
		</>
	);
	return (
		<header className={home ? "home-nav fixed inset-x-0 top-0 z-30" : integrated ? undefined : "border-b border-ink/10"}>
			<div className={`wrap flex min-h-17 items-center justify-between gap-2 md:min-h-21 ${home || integrated ? '' : 'border-b border-current/25'}`}>
				<a href="/" aria-label="Roommah home" className="inline-flex min-h-11 items-center rounded-lg max-[390px]:[&>span]:w-24">
					<Wordmark />
				</a>
				<nav aria-label="Page sections" className="order-last flex items-center gap-5 md:order-none lg:gap-7">
					<details className="group relative" data-property-menu>
						<summary className="flex min-h-11 min-w-11 list-none items-center justify-center gap-1 text-sm font-medium [&::-webkit-details-marker]:hidden">
							<span className="hidden md:inline">Property</span>
							<svg aria-hidden="true" className="hidden size-4 group-open:rotate-180 md:block" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
								<path d="m5 8 5 5 5-5" />
							</svg>
							<span className="sr-only md:hidden">Menu</span>
							<svg aria-hidden="true" className="size-6 md:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
								<path d="M3 6h18M3 12h18M3 18h18" />
							</svg>
						</summary>
						<div className="absolute right-0 top-full z-40 w-56 pt-1 md:left-1/2 md:-translate-x-1/2">
							<div className="grid max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-xl border border-ink/10 bg-white p-2 text-sm font-medium text-ink shadow-lg">
								<span className="px-3 py-2 text-xs text-ink-muted md:hidden">Property</span>
								{properties.map(({ audience, path }) => (
									<a key={path} href={path} className="inline-flex min-h-11 items-center rounded-lg px-3 hover:bg-lilac focus-visible:bg-lilac">
										{audience}
									</a>
								))}
								<div className="mt-1 grid border-t border-ink/10 px-3 pt-1 md:hidden">{links}</div>
							</div>
						</div>
					</details>
					<div className="hidden items-center gap-5 md:flex lg:gap-7">{links}</div>
				</nav>
				<a
					href={demoHref}
					className={integrated ? "page-btn max-md:ml-auto" : "max-md:ml-auto inline-flex min-h-11 items-center rounded-full bg-action px-3 text-sm font-medium sm:px-5 transition-colors hover:bg-action-deep"}
				>
					Book a demo
				</a>
			</div>
		</header>
	);
}
