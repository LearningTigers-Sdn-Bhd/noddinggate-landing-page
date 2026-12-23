# Search strategy and route register

Source snapshot from Keyword map.csv and the NoddingGate outlines, 18 December 2026. The 24 routes comprise seven product families across three audiences, home and two shared conversion pages. Status describes editorial preparation only. Monthly searches are unknown for every row.

| Audience | Search language | Example to develop |
| --- | --- | --- |
| Owners of 1–10 units in Southeast Asia | Homestay, short stay, sistem pengurusan homestay | Five units, deposit questions in chat and regional booking channels |
| Platform-led hosts | Airbnb listings, fees and host tools | A host coordinating calendars across several listings |
| International managers | Vacation rental, short-term rental, STR | A 25-unit team distributing inventory and reporting to owners |

Home routes all three audiences. Keep international pages free of Malaysian tax and licensing detail. Give each variant a different opening, pain points, screenshots, scenario, relevant verified integrations and evidence. Use at least four questions unique to that variant.

## Product page sequence

1. Use one H1 with the primary phrase in the first six words and a subhead explaining the outcome.
2. Link “Book a demo” to /demo and “See pricing” to /pricing. Repeat both after steps 5 and 9.
3. Describe three frustrations in the host’s words.
4. Show three or four steps using real product screenshots.
5. Explain four to six features in short paragraphs.
6. Tell one audience-specific host story.
7. Compare cost, fees or time. Source and date every figure. Use a qualitative workflow comparison when figures are unavailable.
8. Answer four to six questions in two sentences each. Generate FAQPage data from the visible questions and answers.
9. Add “Also see” with descriptive links to both live siblings and adjacent products in the same audience.
10. End with the direct enquiry links in [DESIGN.md](DESIGN.md).

## Publication checks

- Use the exact flat paths below. Product titles start with the primary phrase and stay under 60 characters. Keep descriptions under 155 characters with one benefit and one action. Home uses a brand-led title. Revise draft headings and descriptions that miss these rules.
- Give every live page its own absolute canonical on the confirmed NoddingGate domain. Use NoddingGate organisation details for SoftwareApplication markup. Validate rendered structured data against visible facts.
- Link every live wave from the home cards, module grid or conversion actions. Link guides and tools back to the relevant product using its primary phrase. Check for orphan pages and broken links.
- Publish one XML sitemap of indexable URLs in NoddingGate’s Search Console. Add reciprocal hreflang only for actual translations when /ms/ launches. Test mobile Core Web Vitals.
- `/llms.txt` is generated from the published product list and the home and pricing FAQs (`src/data/faqs.ts`).
- Wave 1 includes shared conversions. Wave 2 follows the corresponding live Wave 1 pages. Wave 3 requires expanded briefs and confirmed features. See [decisions](DECISIONS.md) for dependencies.

## Wave 1

| URL | Primary keyword | Secondary terms | Audience | Product | Source status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| / | homestay, Airbnb & vacation rental software | all-in-one software for hosts | Homepage | Core | Outline ready | Router to the three versions |
| /homestay-management-system | homestay management system | short stay management system, sistem pengurusan homestay | Homestay | System | Outline ready | Confirm e-invoicing and regional OTA support are live |
| /airbnb-management-software | Airbnb management software | Airbnb host software, Airbnb PMS | Airbnb | System | Outline ready | Fee figure must be sourced and dated |
| /homestay-channel-manager | homestay channel manager | sync Agoda Booking.com Airbnb, avoid double booking | Homestay | Channel manager | Outline ready | List live channels only |
| /airbnb-channel-manager | Airbnb channel manager | sync Airbnb and Booking.com, avoid double booking | Airbnb | Channel manager | Outline ready | — |
| /homestay-booking-engine | homestay booking engine | homestay booking website, WhatsApp booking | Homestay | Booking | Outline ready | List live payment gateways only |
| /airbnb-direct-booking-website | direct booking website for Airbnb hosts | book direct, Airbnb alternative | Airbnb | Booking | Outline ready | Check wording against Airbnb's off-platform policy |
| /pricing | pricing | — | Shared | Conversion | Not started | Style to be decided: quote on request or published tiers |
| /demo | book a demo | — | Shared | Conversion | Not started | — |

## Wave 2

| URL | Primary keyword | Secondary terms | Audience | Product | Source status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| /vacation-rental-software | vacation rental software | short-term rental software, STR PMS | Vacation rental | System | Outline ready | Market-neutral wording |
| /vacation-rental-channel-manager | vacation rental channel manager | Airbnb Vrbo Booking.com sync | Vacation rental | Channel manager | Outline ready | Name connected channels only |
| /vacation-rental-website-builder | vacation rental website builder | booking engine for vacation rentals | Vacation rental | Booking | Outline ready | — |

## Wave 3

| URL | Primary keyword | Secondary terms | Audience | Product | Source status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| /homestay-self-check-in | homestay self check-in | guest registration, ID check | Homestay | Self check-in | Outline ready | — |
| /airbnb-self-check-in | Airbnb self check-in | keyless entry for Airbnb | Airbnb | Self check-in | Outline ready | — |
| /vacation-rental-self-check-in | vacation rental self check-in software | remote check-in, digital guest guide | Vacation rental | Self check-in | Outline ready | — |
| /homestay-smart-lock | homestay smart lock | door lock PMS integration | Homestay | Smart lock | Outline ready | Name connected lock brands only |
| /smart-lock-for-airbnb | smart lock for Airbnb | Airbnb door code automation | Airbnb | Smart lock | Outline ready | — |
| /vacation-rental-smart-lock | smart lock for vacation rentals | keyless access integration | Vacation rental | Smart lock | Outline ready | Publish after international lock brands are confirmed |
| /homestay-whatsapp-booking | WhatsApp for homestay | AI concierge, WhatsApp booking | Homestay | Messaging | Outline ready | — |
| /airbnb-automated-messages | Airbnb automated messages | scheduled messages, auto reply | Airbnb | Messaging | Outline ready | — |
| /vacation-rental-guest-messaging | vacation rental guest messaging software | AI guest communication | Vacation rental | Messaging | Outline ready | — |
| /homestay-management-company-software | homestay management company software | profit sharing, owner statements | Homestay | Property manager | Outline ready | — |
| /airbnb-co-host-software | Airbnb co-host software | co-host tools, manage others' listings | Airbnb | Property manager | Outline ready | — |
| /vacation-rental-property-management-software | vacation rental property management software | owner portal, owner reporting | Vacation rental | Property manager | Outline ready | — |
