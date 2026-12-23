import type { APIRoute } from 'astro';
import { homeFaqs, pricingFaqs } from '../data/faqs';
import { productList } from '../data/products';

export const GET: APIRoute = ({ site }) => {
	const link = (title: string, path: string, note: string) => `- [${title}](${new URL(path, site).href}): ${note}`;
	const text = [
		'# NoddingGate',
		`> ${homeFaqs[0].answer}`,
		'## Main pages',
		[
			link('Home', '/', homeFaqs[1].answer),
			link('Pricing', '/pricing', pricingFaqs[0].answer),
			link('Book a demo', '/demo', homeFaqs[4].answer),
		].join('\n'),
		'## Guides',
		productList.map((product) => link(product.h1, `/${product.slug}`, product.metaDescription)).join('\n'),
	].join('\n\n');
	return new Response(`${text}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
