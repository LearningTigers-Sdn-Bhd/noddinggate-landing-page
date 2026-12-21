# Roommah design direction

A host between arrivals should be able to recognise their situation, see the relevant screen and find the demo button with one thumb. Write to “you” about “your place”. Lead with a task, such as “Who’s arriving tonight?” Explain industry terms on first use.

The Solutions menu lists published pages in three columns for Homestay, Airbnb and Vacation rental. On smaller screens these groups expand inside the main menu.

## Identity

Follow roommah-go’s public Welcome page. Use its wordmark, cinematic courtyard hero, and apartment and terrace photography. Pair self-hosted Geist with Iowan Old Style or Georgia for editorial headings. Use cream #FAF6EE, navy #101B31, cobalt #2549D8 and pale blue #EAF0FF. Use a 1216px home content width and 12px cards.

All 24 routes from `SEO.md` are built: home, `/pricing`, `/demo` and 21 product pages across Waves 1 to 3, linked from the home module list and reciprocal Also see links. Product pages use an illustrative "Today" style panel marked as an illustrative view in place of screenshots. Wave 3 capability wording stays provisional until confirmed against `DECISIONS.md`.

## Layout and interactions

On the first homepage visit per tab and on homepage reloads, the house mark’s cobalt door swings open onto the courtyard. Pair the mark with a randomly chosen short greeting, avoiding consecutive repeats. Skip the entrance for section links, reduced motion and user input. Keep the page accessible without scripts or storage.

Motion follows the reading order. Airbnb photos enter from the right and pricing from the left. Hero photos settle within 850 ms and stay still. Reveal content on viewport entry using opacity and transforms, staggering groups by up to 195 ms. In-page links jump directly to their targets. The footer sketch rises each time it re-enters the viewport. Section headings and booking rows replay on downward entry, and changing a walkthrough or stay animates its new content. The demo banner responds to mouse movement. Keep content visible without scripts and skip these effects when reduced motion is requested.

All seven links in each group use the same styling and cobalt line icons. Highlight a row only on hover or keyboard focus. Open it on hover or by keyboard. On mobile, the menu button also exposes the section links and pricing.

- **Home** opens with a short promise and three visible choices ordered Homestay owner, Airbnb host, Property manager. Each link describes a different task. Group the interactive booking calendar and property directory on one full-width pale blue background. Follow with a four-step walkthrough showing the same suite in a unit profile, monthly calendar, guest thread and owner report, three selectable host scenarios with photography and a cobalt enquiry banner. Use native radio groups for both selectors and keep example data clearly labelled. Until international pages launch, offer a clearly labelled demo link for that audience.
- **Homestay** pages use a unique panoramic photograph for each workflow below the headline and actions. **Airbnb** pages use a full-height Swiss split hero with individual photos flush to the right edge, header and bottom. Each walkthrough illustrates one hosting workflow across four views. Use property details, hospitality tasks and guest experiences instead of repeated phone portraits. Feature previews, selectable guest conversations and a side-by-side comparison precede the shared closing sections. Each links to the six other Airbnb tools. Pricing retains its Swiss layout with terrace photography. All seven homestay pages pair four steps with interactive phone previews tailored to the product, followed by features, a host scenario and a comparison table. Use dedicated WebP assets from `public/homestay/` for each feature, walkthrough and unit thumbnail. Use the shared FAQ and related links sections. Link “More tools for homestay hosts” to the other six homestay pages only, with the shared demo banner below.
- **Vacation rental pages** use a full-height hero with cinematic photography. A panoramic photo sits above a cream panel with a navy headline and blue demo button. The setup section uses a full-width soft blue background. Each page includes an introduction, a four-step setup guide and three editorial photographs. Each page has a selectable example specific to the workflow, followed by comparison, FAQ, links to the other six vacation rental pages and demo contact options. Demo pairs its contact options with a walkthrough and a desktop dashboard preview. Heroes target one dynamic viewport including navigation and expand as needed for readable content.
- Follow the [product sequence](SEO.md). Use a chat example for a guest question, a calendar for channel conflicts and an owner report for portfolio work. Remove guest identifiers and access codes. Mark illustrative scenarios clearly.
- **Pricing** pairs a full-height photograph on the left with quote-based pricing copy on the right. The shared demo banner offers WhatsApp and email enquiries after the pricing steps.
- **Conversion** uses “Book a demo” as the filled action and “See pricing” as the outline. Standalone headers stay sticky without separators. The homepage keeps its height when the colour changes on scroll. The header scrolls to #demo, using /demo#demo from pricing. Other demo links open a contact dialog with page-specific WhatsApp and email drafts. Keep /demo as the standalone fallback.
- **Responsive** starts with one column and 20px gutters. Try two columns at 768px and three at 1024px when content fits. Keep reading order intact. Avoid swipe-only cards and horizontal overflow.

The shared footer groups Property and Explore links above a full-width ink-blue waterfront engraving of contemporary villas and apartments in `public/roommah-marina.webp`. The original coastal SVG and footer are archived in `drafts/footer-coastal/`.

## Review

Check 320px, 390px, tablet and desktop widths. Provide visible focus, 44px touch targets, text alternatives, semantic headings and keyboard-operable FAQ disclosures. Use white text on cobalt. Check contrast and zoom, respect reduced motion and reserve image dimensions. Optimise the first screenshot for immediate loading and lazy-load distant images.
