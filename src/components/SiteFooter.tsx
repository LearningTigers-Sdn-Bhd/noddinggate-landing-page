import { productList } from '../data/products';
import { Wordmark } from './Wordmark';

const footerLink = 'inline-flex min-h-11 items-center text-sm text-ink-muted hover:text-action hover:underline underline-offset-4';

export function SiteFooter({ home = false }: { home?: boolean }) {
	const base = home ? '' : '/';
	return (
		<footer className="border-t border-ink/10 bg-paper">
			<div className="wrap grid grid-cols-2 gap-x-5 gap-y-8 pt-12 sm:pt-16 md:grid-cols-[2fr_1fr_1fr]">
				<div className="col-span-full md:col-span-1">
					<a className="inline-flex min-h-11 items-center" href="/" aria-label="NoddingGate home">
						<Wordmark />
					</a>
					<p className="mt-2 max-w-[33ch] leading-relaxed text-ink-muted">
						One place to run your homestay, Airbnb or vacation rental.
					</p>
				</div>
				<nav aria-label="Property" className="flex flex-col items-start">
					<h2 className="mb-2 text-sm font-semibold">Property</h2>
					{productList.filter(item => item.family === 'System').map(item => (
						<a key={item.path} href={item.path} className={footerLink}>{item.audience}</a>
					))}
				</nav>
				<nav aria-label="Footer" className="flex flex-col items-start">
					<h2 className="mb-2 text-sm font-semibold">Explore</h2>
					<a href={`${base}#modules`} className={footerLink}>What's inside</a>
					<a href={`${base}#how-it-works`} className={footerLink}>How it works</a>
					<a href="/pricing" className={footerLink}>Pricing</a>
				</nav>
			</div>
			<div className="wrap pt-6">
				<p className="border-t border-ink/15 py-5 text-center text-sm text-ink-muted">
					© {new Date().getFullYear()} NoddingGate. All rights reserved.
				</p>
			</div>
			<div data-sketch className="overflow-clip">
				<div className="bg-[#143883] mix-blend-multiply [mask-image:linear-gradient(transparent,black_7%)]">
					<img src="/noddinggate-marina.webp" alt="" width="2172" height="724" loading="lazy"
						className="block h-auto min-h-40 w-full object-cover object-[30%_center] mix-blend-screen" />
				</div>
			</div>
		</footer>
	);
}
