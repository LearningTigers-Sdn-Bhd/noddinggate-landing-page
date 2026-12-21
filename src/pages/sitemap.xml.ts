import type { APIRoute } from 'astro';
import { productList } from '../data/products';

export const GET: APIRoute = ({ site }) => {
	const paths = ['/', '/pricing', '/demo', ...productList.map((product) => `/${product.slug}`)];
	const urls = paths.map((path) => `<url><loc>${new URL(path, site).href}</loc></url>`).join('');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
		{ headers: { 'Content-Type': 'application/xml' } },
	);
};
