// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
	site: 'https://roommah.com',
	// Flat URLs per SEO.md: /pricing, not /pricing/.
	trailingSlash: 'never',
	build: { format: 'file' },
	integrations: [react()],
	vite: {
		plugins: [tailwindcss()],
	},
});
