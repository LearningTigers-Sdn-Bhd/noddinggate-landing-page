import type { Product } from '../data/products';
import { Wordmark } from './Wordmark';
import { SiteHeader } from './SiteHeader';
import '../styles/page-hero.css';

export function Dashboard({ panel }: { panel: Product['panel'] }) {
	return (
		<figure className="page-dashboard" aria-label={panel.title}>
			<aside aria-hidden="true">
				<Wordmark />
				{['Overview', 'Calendar', 'Guests', 'Messages', 'Payments'].map(item => <span key={item}>{item}</span>)}
			</aside>
			<div className="min-w-0 flex-1 p-4 sm:p-8">
				<div className="flex items-center justify-between gap-2">
					<strong className="text-base tracking-tight sm:text-2xl">{panel.title}</strong>
					<span className="text-xs text-ink-muted">Illustrative view</span>
				</div>
				{panel.rows.map((row, i) => (
					<div className="mt-4 flex items-center gap-3 border-t border-ink/10 pt-4" key={row.primary}>
						<img src={'/homestay/' + ['terrace', 'pool', 'timber'][i % 3] + '.webp'} loading="lazy"
							width="64" height="48" alt="" className="h-10 w-12 rounded-lg object-cover sm:h-14 sm:w-20" />
						<div className="text-xs sm:text-sm"><strong>{row.primary}</strong><p className="text-ink-muted">{row.secondary}</p></div>
						<span className="ml-auto max-w-[42%] rounded-lg bg-lilac px-2 py-1 text-xs text-action sm:px-3 sm:py-2">{row.status}</span>
					</div>
				))}
				<p className="mt-4 pb-3 text-xs text-ink-muted">{panel.caption}</p>
			</div>
		</figure>
	);
}

type HeroProps = {
	title: string;
	subhead: string;
	label?: string;
	secondary?: { href: string; text: string };
	home?: boolean;
	demoHref?: string;
} & (
	| { design: 'product'; panel: Product['panel'] }
	| { design: 'swiss' | 'cinematic'; panel?: Product['panel'] }
);

export function PageHero(props: HeroProps) {
	const { design, title, subhead, label, home, secondary = { href: '/pricing', text: 'See pricing' } } = props;
	return (
		<section className={'page-hero ' + design + (home ? ' home-hero' : '')} aria-labelledby="page-title">
			{!home && <SiteHeader integrated demoHref={props.demoHref} />}
			<div className="page-body wrap">
				<div className="page-copy">
					{label && <p className="page-label">{label}</p>}
					<h1 id="page-title">{title}</h1>
					<p className="page-sub">{subhead}</p>
					<div className="page-actions">
						<a href="/demo" className="page-btn">Book a demo <span aria-hidden="true">↗</span></a>
						<a href={secondary.href}>{secondary.text}</a>
					</div>
				</div>
				{props.design === 'product' ? <Dashboard panel={props.panel} /> : (
					<img className="page-photo" src={design === 'swiss' ? '/noddinggate-terrace.webp' : '/noddinggate-courtyard.webp'}
						width={design === 'swiss' ? 940 : 1920} height={design === 'swiss' ? 1410 : 1280}
						alt="" fetchPriority="high" />
				)}
			</div>
		</section>
	);
}
