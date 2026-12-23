# NoddingGate landing page

![Astro 7](https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-20232A?logo=react)
![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-0F766E?logo=tailwindcss&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-F9F1E1?logo=bun&logoColor=111111)
![Static HTML](https://img.shields.io/badge/Output-static_HTML-2549D8)

NoddingGate’s public website helps homestay owners, Airbnb hosts and vacation rental teams explore property management software and request a walkthrough. This repository contains the marketing site. Its calendars, conversations and reports use sample data.

[Quick start](#quick-start) · [Site map](#site-map) · [Demo enquiries](#demo-enquiries) · [Development](#development) · [Deployment](#deployment)

## Quick start

Install [Node.js](https://nodejs.org/) **22.23.4 or newer** and [Bun](https://bun.sh/). The Node requirement is declared in [package.json](package.json).

```sh
git clone <repository-url> noddinggate-landing-page
cd noddinggate-landing-page
bun install --frozen-lockfile
bun run dev --background
```

Open [localhost:4321](http://localhost:4321/) or the URL Astro prints. The site runs locally without credentials. Demo links require the public contact settings below.

## Site map

Astro generates **24 static pages** from three standalone routes and 21 product records.

| Audience or purpose | Entry route | Pages |
| --- | --- | ---: |
| Homepage | `/` | 1 |
| Homestay owners | `/homestay-management-system` | 7 |
| Airbnb hosts | `/airbnb-management-software` | 7 |
| Vacation rental teams | `/vacation-rental-software` | 7 |
| Pricing and enquiries | `/pricing`, `/demo` | 2 |

Each audience has pages for management software, channel management, direct bookings, self check-in, smart locks, messaging and property management teams. The [product records](src/data/products.ts) define the exact URLs, copy, related links and FAQs.

The homepage includes an interactive booking calendar, a directory filtered by audience, a four-step walkthrough and three example hosting scenarios. Visitors can also reach the three main product pages through the Property menu.

## Demo enquiries

Set these variables in a local `.env.development` file (read only by the dev server, so a local address never reaches a production build) or the hosting provider’s **build environment**. Replace the example values before deploying.

```dotenv
PUBLIC_ENQUIRY_URL=http://localhost:8000/api/noddinggate/enquiries
PUBLIC_DEMO_WHATSAPP=12025550123
PUBLIC_DEMO_EMAIL=demo@example.com
```

| Variable | Format | Result |
| --- | --- | --- |
| `PUBLIC_ENQUIRY_URL` | Estatell enquiry endpoint. Production is `https://estatell.com/api/noddinggate/enquiries` | Shows the enquiry form on `/demo` and links to it from every contact panel |
| `PUBLIC_DEMO_WHATSAPP` | International number with country code, digits only | Opens WhatsApp with a draft message |
| `PUBLIC_DEMO_EMAIL` | Public enquiry inbox | Opens the visitor’s email client with a draft subject and message |

[DemoContact](src/components/DemoContact.tsx) displays the configured channels. When none is valid, enquiries are marked unavailable. For WhatsApp and email, the visitor sends the message from their chosen app.

[EnquiryForm](src/components/EnquiryForm.tsx) posts to Estatell, which saves the enquiry with the source label NoddingGate and emails the sales inbox. Admins read it at `/admin/enquiries` in Estatell. The option values in [enquiry.ts](src/data/enquiry.ts) must match Estatell’s `ContactEnquiry*` enums. Deploy the Estatell change before setting the production URL. Use a local Estatell for test submissions.

These values appear in the generated HTML. Use business contact details only. Never put secrets in `PUBLIC_` variables. Restart the development server or rebuild after changing them.

## Development

| Command | Purpose |
| --- | --- |
| `bun run dev --background` | Start the local Astro server |
| `bun run dev status` | Check the running server and URL |
| `bun run dev logs` | Inspect development logs |
| `bun run dev stop` | Stop the background server |
| `bun run build` | Generate the static site in `dist/` |
| `bun run preview` | Serve the latest build locally |

### Architecture

- **Astro** handles routes, layouts and static HTML. [Layout.astro](src/layouts/Layout.astro) sets canonical URLs, Open Graph metadata and structured data.
- **React and TypeScript** define reusable sections in [src/components](src/components/). The booking calendar hydrates on the client. Native controls handle the walkthrough and audience selectors.
- **Tailwind CSS** runs through Vite. [global.css](src/styles/global.css) defines typography and brand tokens. [page-hero.css](src/styles/page-hero.css) defines the hero variants.
- **Assets** live in [public](public/). Geist is served locally with its [font license](public/fonts/OFL.txt). The marina artwork is tinted in [SiteFooter.tsx](src/components/SiteFooter.tsx).

### Common changes

| Task | Start here |
| --- | --- |
| Reorder homepage sections | [src/pages/index.astro](src/pages/index.astro) |
| Update product content or FAQs | [src/data/products.ts](src/data/products.ts) |
| Change product page structure | [ProductTemplate.astro](src/templates/ProductTemplate.astro) and [ProductContent.tsx](src/components/ProductContent.tsx) |
| Adjust the property directory | [ModulesSection.tsx](src/components/ModulesSection.tsx) |
| Edit the navigation | [SiteHeader.tsx](src/components/SiteHeader.tsx) and [property-menu.ts](src/scripts/property-menu.ts) |
| Change pricing or demo content | [PricingContent.tsx](src/components/PricingContent.tsx) and [DemoPageIntro.tsx](src/components/DemoPageIntro.tsx) |

The dynamic route in `src/pages/[slug].astro` builds a page for every record in `productList`. Adding a record publishes a route on the next build. Keep drafts separate. When changing dependencies, use Bun and commit the updated `bun.lock`.

## Deployment

### Cloudflare Workers

Deploy the static Astro output using [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/). [wrangler.jsonc](wrangler.jsonc) publishes only `dist/`. Astro generates directory indexes, so `/pricing` redirects to `/pricing/`. Unknown URLs return HTTP 404.

Run `bun install --frozen-lockfile` from the repository root. The following scripts rebuild before invoking the locally installed Wrangler CLI.

| Command | Purpose |
| --- | --- |
| `bun run worker:preview` | Preview the production build locally through Wrangler. |
| `bun run worker:check` | Validate the build and run a deploy dry run without uploading. |
| `bun run deploy` | Publish to Cloudflare using the authenticated account. Run `bunx wrangler login` first for interactive authentication. |

For Git deployments, connect the repository in Workers Builds and use these settings.

| Setting | Value |
| --- | --- |
| Worker name | `noddinggate-landing-page` (must match `wrangler.jsonc`) |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | `bun run build` |
| Deploy command | `bunx wrangler deploy` |

Add `PUBLIC_ENQUIRY_URL`, `PUBLIC_DEMO_WHATSAPP` or `PUBLIC_DEMO_EMAIL` to the **build variables** when available. Rebuild and deploy after changes. Runtime variables cannot change the generated contact links. See [Demo enquiries](#demo-enquiries).

Check the Worker preview URL before attaching `noddinggate.com` as a custom domain in Cloudflare. The repository does not change DNS or bind production routes.

### Other static hosts

Use the repository root as the working directory.

| Setting | Value |
| --- | --- |
| Install | `bun install --frozen-lockfile` |
| Build | `bun run build` |
| Publish directory | `dist/` |
| Canonical origin | `https://noddinggate.com` in [astro.config.mjs](astro.config.mjs) |

Before publishing, run a production build and preview it locally. Check the following items.

- Open the homepage, pricing, demo and one page per audience on desktop and mobile.
- Use the keyboard to navigate the Solutions menu, booking calendar, walkthrough, FAQs and contact dialog.
- Verify internal links, page titles, canonical URLs and FAQ structured data against the visible content.
- Confirm the public enquiry destinations and review the generated message drafts.
- Confirm product availability, pricing language and business contact details before launch.

![NoddingGate waterfront illustration](public/noddinggate-marina.webp)
