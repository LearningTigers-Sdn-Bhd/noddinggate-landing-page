# Working on NoddingGate.com

This Astro site helps independent hosts and rental teams choose software and book a demo. Keep public copy, UI and infrastructure specific to NoddingGate. Use Bun and commit bun.lock with dependency changes. Keep the site static by default, with browser scripts only for interactions that need them.

## React landing pages

Build landing page UI in React with TypeScript (.tsx) under src/components/. Use Astro for routing, document layouts and SEO metadata. Render React content to HTML by default. Hydrate only interactive components using client directives. Keep headings, navigation and marketing copy accessible without JavaScript.

## Before changing a page

1. Find its path and search intent in [SEO.md](SEO.md). The final CSV supersedes earlier brainstorming, including /airbnb-pms and /direct-booking-website. No additional aliases are planned.
2. Read the matching [page brief](PAGES.md) and [design rules](DESIGN.md). Treat example copy as a draft. Check [open decisions](DECISIONS.md) before making public claims.
3. Use one shared Astro layout for metadata and one reusable product template. Keep each audience’s copy, screenshots, FAQs and links in its own typed record keyed by slug. Give home, pricing and demo separate layouts as needed.
4. Keep drafts out of production routes, navigation and the sitemap. Derive links from the published set. Add reciprocal links as siblings launch. Keep private planning documents outside public/ and out of rendered HTML.

## Before handing off

- Run `bun run build` at the project root. Inspect the generated HTML for changed routes against [SEO.md](SEO.md). Check internal links and the production canonical host.
- Check narrow and wide screens, keyboard access, image sizes and form states. Use test data and a test endpoint for submissions. Record checks skipped and outstanding launch blockers.
- Update the relevant document when a route, design decision or verified capability changes. Keep the original outline status separate from deployment status.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
