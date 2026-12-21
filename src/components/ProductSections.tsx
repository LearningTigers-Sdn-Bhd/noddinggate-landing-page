import type { ReactNode } from 'react';
import type { Product } from '../data/products';

const standardHeading = "font-display text-[clamp(1.8rem,3.2vw,2.4rem)] font-extrabold leading-tight tracking-[-0.02em]";

export function Disclosure({ title, body, expanded = false, editorial = true }: {
	title: string;
	body: string;
	expanded?: boolean;
	editorial?: boolean;
}) {
	return (
		<details open={expanded} className={editorial ? "group border-b border-ink/15" : "group border-b border-ink/10"}>
			<summary className={editorial
				? "flex list-none items-center justify-between gap-5 py-4 text-base font-medium md:py-5 md:text-lg tracking-tight hover:text-action group-open:text-action lg:text-xl [&::-webkit-details-marker]:hidden"
				: "flex min-h-11 list-none items-center justify-between gap-4 py-3 text-lg font-bold [&::-webkit-details-marker]:hidden"}>
				{title}
				{editorial ? (
					<svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 shrink-0" stroke="currentColor" strokeWidth="1.5">
						<path d="M2 10h16" /><path d="M10 2v16" className="group-open:hidden" />
					</svg>
				) : (
					<span aria-hidden="true" className="shrink-0 text-2xl font-normal leading-none text-ink-muted transition-transform group-open:rotate-45">+</span>
				)}
			</summary>
			<p className={editorial ? "max-w-xl pr-5 pb-6 leading-relaxed text-ink-muted" : "pb-4 leading-[1.65] text-ink-muted"}>{body}</p>
		</details>
	);
}

export function ProductFaq({ faqs, editorial = false }: Pick<Product, 'faqs'> & { editorial?: boolean }) {
	return (
		<section aria-labelledby="faq-title" className={editorial ? "bg-white" : undefined}>
			<div className={editorial ? "wrap grid gap-8 py-12 md:py-16 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-24" : "mx-auto max-w-[1160px] px-5 py-14 sm:px-8 lg:py-16"}>
				<h2 id="faq-title" className={editorial ? "editorial" : standardHeading}>
					{editorial ? 'Questions from hosts' : 'Questions hosts ask'}
				</h2>
				<div className={editorial ? "border-t border-ink/15" : "mt-6 max-w-[72ch] border-t border-ink/10"}>
					{faqs.map(({ question, answer }) => (
						<Disclosure key={question} title={question} body={answer} editorial={editorial} />
					))}
				</div>
			</div>
		</section>
	);
}

export function RelatedPages({ alsoSee, heading = 'Also see', editorial = false, children }: Pick<Product, 'alsoSee'> & {
	heading?: string;
	editorial?: boolean;
	children?: ReactNode;
}) {
	const id = editorial ? 'related-title' : 'also-see-title';
	return (
		<nav aria-labelledby={id} className={editorial ? undefined : "border-t border-ink/10 bg-white"}>
			<div className={editorial ? "wrap py-12 md:py-16 lg:py-24" : "mx-auto max-w-[1160px] px-5 py-14 sm:px-8 lg:py-16"}>
				<h2 id={id} className={editorial ? "editorial mb-7 md:mb-10" : standardHeading}>
					{heading}
				</h2>
				<ul className={editorial ? "grid gap-x-16 md:grid-cols-2" : "mt-5 grid gap-x-10 border-t border-ink/10 md:grid-cols-2"}>
					{alsoSee.map(link => (
						<li key={link.slug} className={editorial ? "border-t border-ink/15" : "border-b border-ink/10"}>
							<a href={`/${link.slug}`} className={editorial
								? "flex items-center justify-between gap-4 py-5 tracking-tight hover:text-action lg:text-lg"
								: "inline-flex min-h-11 items-center py-2 text-base font-bold underline underline-offset-4"}>
								{link.label}
								{editorial && <span aria-hidden="true" className="text-xl text-action">↗</span>}
							</a>
						</li>
					))}
				</ul>
				{children}
			</div>
		</nav>
	);
}
