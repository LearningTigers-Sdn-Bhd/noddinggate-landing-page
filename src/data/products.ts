export type ProductSlug =
	| 'homestay-management-system'
	| 'airbnb-management-software'
	| 'homestay-channel-manager'
	| 'airbnb-channel-manager'
	| 'homestay-booking-engine'
	| 'airbnb-direct-booking-website'
	| 'vacation-rental-software'
	| 'vacation-rental-channel-manager'
	| 'vacation-rental-website-builder'
	| 'homestay-self-check-in'
	| 'airbnb-self-check-in'
	| 'vacation-rental-self-check-in'
	| 'homestay-smart-lock'
	| 'smart-lock-for-airbnb'
	| 'vacation-rental-smart-lock'
	| 'homestay-whatsapp-booking'
	| 'airbnb-automated-messages'
	| 'vacation-rental-guest-messaging'
	| 'homestay-management-company-software'
	| 'airbnb-co-host-software'
	| 'vacation-rental-property-management-software';

export type Faq = { question: string; answer: string };
export type ProductLink = { slug: ProductSlug; label: string };
export type PanelRow = { primary: string; secondary: string; status: string; highlight?: boolean };

export type Product = {
	slug: ProductSlug;
	path: `/${ProductSlug}`;
	audience: 'Homestay' | 'Airbnb' | 'Vacation rental';
	family: 'System' | 'Channel manager' | 'Booking' | 'Self check-in' | 'Smart lock' | 'Messaging' | 'Property manager';
	seoTitle: string;
	metaDescription: string;
	h1: string;
	subhead: string;
	heroPhoto?: string;
	panel: {
		title: string;
		rows: PanelRow[];
		caption: string;
	};
	problems: string[];
	steps: { title: string; body: string }[];
	features: { title: string; body: string }[];
	scenario: { label: string; heading: string; paragraphs: string[] };
	comparison: { heading: string; intro: string; rows: { topic: string; without: string; withRoommah: string }[] };
	faqs: Faq[];
	alsoSee: ProductLink[];
};

export const products: Record<ProductSlug, Product> = {
	'homestay-management-system': {
		slug: 'homestay-management-system',
		path: '/homestay-management-system',
		heroPhoto: '/roommah-courtyard.webp',
		audience: 'Homestay',
		family: 'System',
		seoTitle: 'Homestay Management System | Roommah',
		metaDescription:
			'Manage bookings, guests, check-in and payments for your homestay in one system. Book a demo.',
		h1: 'The homestay management system you can run from your phone',
		subhead:
			'Keep bookings, guest records, arrival details and payments in one place, so you can answer a question at the door without opening five apps.',
		panel: {
			title: "Today's arrivals",
			rows: [
				{ primary: 'Unit 1', secondary: 'Check-in today', status: 'Guest details saved', highlight: true },
				{ primary: 'Unit 2', secondary: 'Balance due', status: 'Deposit received' },
				{ primary: 'Unit 3', secondary: 'Guest question', status: 'Answered in thread' },
			],
			caption: 'Illustrative view. Replace these rows with your own units.',
		},
		problems: [
			'When a guest asks about their stay, skip the search through chats and notebooks.',
			'Open their booking to check the dates, deposit and arrival instructions.',
		],
		steps: [
			{
				title: 'Add your units',
				body: 'Name each unit and add the arrival details guests ask for most.',
			},
			{
				title: 'Record each booking',
				body: 'Keep dates, guest details and payment status together on one calendar.',
			},
			{
				title: 'Prepare each arrival',
				body: 'Send check-in steps and collect guest registration details before the guest reaches the door.',
			},
			{
				title: 'Track payments and receipts',
				body: 'See what has been paid, what is still due and which booking each payment belongs to.',
			},
		],
		features: [
			{
				title: 'Calendar and reservations',
				body: 'See every stay on one timeline, with guest details and payment status next to it.',
			},
			{
				title: 'Guest records and registration',
				body: 'Keep names, contact details and registration information attached to the booking rather than in old chats.',
			},
			{
				title: 'Payments and receipts',
				body: 'Record deposits, balances and receipts against each stay so month end is clear.',
			},
			{
				title: 'Guest conversations',
				body: 'Keep questions and arrival updates in the booking thread, so anyone helping out can see the answer.',
			},
			{
				title: 'Arrival instructions',
				body: 'Prepare check-in steps once and reuse them for each guest who books the same unit.',
			},
		],
		scenario: {
			label: 'Example setup: homestay owner with five units',
			heading: 'A Saturday with three check-ins',
			paragraphs: [
				'The morning starts with two deposits to match and one guest asking what time they can arrive. Each answer sits next to its booking, so there is no scrolling back through old chats to check what was promised.',
				'By afternoon the calendar shows who has arrived, who is still due and which unit needs cleaning before the next check-in. Receipts go out from the same system once payment is confirmed.',
			],
		},
		comparison: {
			heading: 'What changes for a homestay owner',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Calendar',
					without: 'Dates spread across chats, a notebook and memory.',
					withRoommah: 'One calendar shows every stay and the next arrival.',
				},
				{
					topic: 'Guest details',
					without: 'Names and registration notes in old messages.',
					withRoommah: 'Guest records stay attached to the booking.',
				},
				{
					topic: 'Payments',
					without: 'Reminders sent by hand with no shared status.',
					withRoommah: 'Deposits and balances sit on the booking.',
				},
			],
		},
		faqs: [
			{
				question: 'Do I need a system for three units?',
				answer:
					'If three units already fill your chat threads and notebook, a system saves you from checking separate places. Start with bookings and arrivals, then add modules as you need them.',
			},
			{
				question: 'Is short stay software the same as homestay software?',
				answer:
					'Both cover reservations and guests, but homestay workflows often include guest registration and arrival steps. Ask what your local rules require and confirm the setup in your demo.',
			},
			{
				question: 'Can guests book through WhatsApp?',
				answer:
					'WhatsApp booking is part of the planned workflow, and availability is confirmed during your demo. You can always reply to guest questions in one thread while bookings stay on one calendar.',
			},
			{
				question: 'Does it issue e-invoices?',
				answer:
					'E-invoicing depends on your market and is confirmed during the demo. Only rely on it once the team confirms it is live for your account.',
			},
		],
		alsoSee: [
			{ slug: 'homestay-channel-manager', label: 'Homestay channel manager for your listings' },
			{ slug: 'homestay-booking-engine', label: 'Homestay booking engine for your site and WhatsApp' },
			{ slug: 'homestay-self-check-in', label: 'Self check-in for homestays' },
			{ slug: 'homestay-whatsapp-booking', label: 'WhatsApp booking for homestays' },
			{ slug: 'airbnb-management-software', label: 'Airbnb management software for multi-listing hosts' },
			{ slug: 'vacation-rental-software', label: 'Vacation rental software for larger portfolios' },
		],
	},
	'airbnb-management-software': {
		slug: 'airbnb-management-software',
		path: '/airbnb-management-software',
		audience: 'Airbnb',
		family: 'System',
		seoTitle: 'Airbnb Management Software for Hosts | Roommah',
		metaDescription:
			'Keep Airbnb listings, guest messages and payouts in one dashboard instead of separate apps. Book a demo.',
		h1: 'Airbnb management software that keeps every listing, message and payout in one place',
		subhead:
			'Run several listings without jumping between apps: one calendar, one inbox and one view of income.',
		panel: {
			title: 'This week',
			rows: [
				{ primary: 'Listing 1', secondary: 'Next stay Friday', status: 'Calendar clear', highlight: true },
				{ primary: 'Listing 2', secondary: 'Guest message', status: 'Late checkout asked' },
				{ primary: 'Listing 3', secondary: 'Payout', status: 'Logged for month end' },
			],
			caption: 'Illustrative view. Replace these rows with your own listings.',
		},
		problems: [
			'Juggling several listings in an app built for one at a time.',
			'Typing the same answers to every guest.',
			'No single view of income across listings.',
		],
		steps: [
			{
				title: 'Add your listings',
				body: 'Put every listing and its unit details in one place.',
			},
			{
				title: 'Bring messages together',
				body: 'Read and answer guest messages from every listing in one inbox.',
			},
			{
				title: 'Save your common replies',
				body: 'Keep templates for the questions you answer every week and send them from the same inbox.',
			},
			{
				title: 'Review income',
				body: 'See what each listing earned and what has been paid out.',
			},
		],
		features: [
			{
				title: 'Unified calendar',
				body: 'See stays across every listing on one calendar instead of switching between listing screens.',
			},
			{
				title: 'Shared inbox and saved replies',
				body: 'Answer guest questions from one inbox and reuse replies you have already written.',
			},
			{
				title: 'Payout and income view',
				body: 'Track income per listing and match payouts to the bookings they belong to.',
			},
			{
				title: 'Multi-listing dashboard',
				body: 'Start the day with one summary of arrivals, messages waiting and payments due.',
			},
			{
				title: 'One login for every listing',
				body: 'Give yourself or a co-host one place to check the work across all listings.',
			},
		],
		scenario: {
			label: 'Example setup: Airbnb host with three listings',
			heading: 'Sunday evening inbox catch-up',
			paragraphs: [
				'Three listings have produced five questions since Friday, two of them asking about early arrival. From one inbox the host sends the saved reply, checks the calendar for the listing, and confirms whether a late checkout fits before the next guest.',
				'At month end the income view lists each listing without digging through separate payout emails. Any questions about a specific booking are answered from the same thread.',
			],
		},
		comparison: {
			heading: 'What changes for a multi-listing host',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Messages',
					without: 'A separate thread per listing and repeated typing.',
					withRoommah: 'One inbox with saved replies for repeat questions.',
				},
				{
					topic: 'Calendar',
					without: 'Switching screens to check each listing.',
					withRoommah: 'Every listing on one calendar.',
				},
				{
					topic: 'Income',
					without: 'Payout emails pieced together at month end.',
					withRoommah: 'Income for each listing in one view.',
				},
			],
		},
		faqs: [
			{
				question: 'Do I need software if I only use Airbnb?',
				answer:
					'Software helps once you have several listings or repeat questions that eat your evenings. If one listing is easy to handle alone, start with a demo and see whether the calendar and inbox save you time.',
			},
			{
				question: 'Can I manage several Airbnb accounts?',
				answer:
					'Bring the listings and accounts you work with into one dashboard, and confirm account permissions during setup. The team will walk through what can be connected for your situation.',
			},
			{
				question: 'Is connecting software safe for my account?',
				answer:
					'Keep your login credentials private and use only the access the platform allows. Ask during your demo which permissions Roommah needs and how to remove access later.',
			},
			{
				question: "How is this different from Airbnb's own tools?",
				answer:
					"Airbnb's own tools cover your Airbnb activity, while Roommah is meant to bring multiple listings and booking sources into one view. Confirm the channels and features you need during the demo.",
			},
		],
		alsoSee: [
			{ slug: 'airbnb-channel-manager', label: 'Airbnb channel manager for other channels' },
			{ slug: 'airbnb-direct-booking-website', label: 'Direct booking website for Airbnb hosts' },
			{ slug: 'airbnb-self-check-in', label: 'Airbnb self check-in for arrival steps' },
			{ slug: 'airbnb-automated-messages', label: 'Airbnb automated messages for guests' },
			{ slug: 'homestay-management-system', label: 'Homestay management system for single owners' },
			{ slug: 'vacation-rental-software', label: 'Vacation rental software for growing portfolios' },
		],
	},
	'homestay-channel-manager': {
		slug: 'homestay-channel-manager',
		path: '/homestay-channel-manager',
		audience: 'Homestay',
		family: 'Channel manager',
		seoTitle: 'Homestay Channel Manager | Roommah',
		metaDescription:
			'Keep availability and rates on one calendar across the channels you connect. Book a demo.',
		h1: 'Homestay channel manager: one calendar for every place you list',
		subhead:
			'Update availability and rates once, and see every reservation on one calendar so two guests do not book the same night.',
		panel: {
			title: 'Calendar',
			rows: [
				{ primary: 'Unit 1', secondary: '18 to 20 Dec', status: 'Booked on channel A', highlight: true },
				{ primary: 'Unit 1', secondary: '20 to 22 Dec', status: 'Available' },
				{ primary: 'Unit 2', secondary: '19 Dec', status: 'Blocked by host' },
			],
			caption: 'Illustrative view. Dates and channel names are placeholders.',
		},
		problems: [
			'A booking on one platform, a vacancy on another.',
			'Updating the same rates three times.',
			'Finding out about a double booking from the guest at the door.',
		],
		steps: [
			{
				title: 'Connect the channels you use',
				body: 'Link the platforms you list on and confirm which connections are live for your account.',
			},
			{
				title: 'Map each listing to a unit',
				body: 'Match every platform listing to the right homestay unit so dates line up.',
			},
			{
				title: 'Set rates and minimum stays',
				body: 'Keep your pricing and stay rules in one place before they go to each channel.',
			},
			{
				title: 'Check one calendar',
				body: 'Review bookings and blocks in Roommah, and confirm update timing for each connected channel.',
			},
		],
		features: [
			{
				title: 'Two-way calendar sync',
				body: 'Availability changes in Roommah go to connected channels, and bookings from those channels land back on the Roommah calendar.',
			},
			{
				title: 'Rates and minimum-stay rules',
				body: 'Set nightly rates and minimum stays once instead of repeating the edit on every platform.',
			},
			{
				title: 'Overlap checks',
				body: 'When two bookings land on the same nights, the calendar shows the overlap beside the bookings so you can resolve it.',
			},
			{
				title: 'Channel list confirmed in setup',
				body: 'Connection options depend on your region and listings, so the team confirms the live list before your account is connected.',
			},
			{
				title: 'One calendar your team can read',
				body: 'Anyone helping with the homestay can see arrivals, departures and blocked dates in one view.',
			},
		],
		scenario: {
			label: 'Example setup: five-unit homestay on two channels',
			heading: 'The same weekend, seen once',
			paragraphs: [
				'A guest books two nights on one platform while the owner is out. The dates show as held on the Roommah calendar, so the same unit does not also take a direct request for that weekend.',
				'When a rate changes for the long weekend, the owner edits it once in Roommah and checks the connected channels after the update. The calendar stays the place where every booking is confirmed.',
			],
		},
		comparison: {
			heading: 'What changes for a homestay owner',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Availability',
					without: 'Edited by hand on each platform.',
					withRoommah: 'One calendar feeds the channels you connect.',
				},
				{
					topic: 'Rates',
					without: 'Repeated on every platform and easy to miss one.',
					withRoommah: 'Rate and stay rules set in one place.',
				},
				{
					topic: 'Double bookings',
					without: 'Spotted only when a guest messages.',
					withRoommah: 'Overlapping dates show on the same calendar.',
				},
			],
		},
		faqs: [
			{
				question: 'How fast does availability update?',
				answer:
					'Timing depends on the channel and your connection, so confirm the expected delay for each platform during your demo. Check the sync status before accepting a tight same-day booking.',
			},
			{
				question: 'Which platforms connect?',
				answer:
					'Connection options depend on your listings and region, and the team confirms the live list during your demo. Only channels confirmed for your account are set up.',
			},
			{
				question: 'Can I keep my existing listings?',
				answer:
					'You keep your listings on the platforms you already use and connect them to Roommah. Setup maps each listing to the right unit so the calendar stays accurate.',
			},
			{
				question: 'What if I only list on two platforms?',
				answer:
					'A channel manager still helps with two platforms if you take bookings on both, and the setup is simpler. Ask during the demo whether the channels you use are supported.',
			},
		],
		alsoSee: [
			{ slug: 'airbnb-channel-manager', label: 'Airbnb channel manager for Airbnb hosts' },
			{ slug: 'vacation-rental-channel-manager', label: 'Vacation rental channel manager for many properties' },
			{ slug: 'homestay-management-system', label: 'Homestay management system for bookings and guests' },
			{ slug: 'homestay-booking-engine', label: 'Homestay booking engine for direct bookings' },
			{ slug: 'homestay-management-company-software', label: 'Software for homestay management companies' },
			{ slug: 'homestay-self-check-in', label: 'Self check-in for homestays' },
		],
	},
	'airbnb-channel-manager': {
		slug: 'airbnb-channel-manager',
		path: '/airbnb-channel-manager',
		audience: 'Airbnb',
		family: 'Channel manager',
		seoTitle: 'Airbnb Channel Manager | Roommah',
		metaDescription:
			'Connect your Airbnb listings with the other channels you use and keep calendars aligned. Book a demo.',
		h1: 'Airbnb channel manager: keep every calendar in step',
		subhead:
			'Connect the channels you use so bookings land on one calendar and rates stay aligned.',
		panel: {
			title: 'Calendar',
			rows: [
				{ primary: 'Listing 1', secondary: '20 to 22 Dec', status: 'Airbnb booking', highlight: true },
				{ primary: 'Direct site', secondary: '22 to 24 Dec', status: 'Direct booking' },
				{ primary: 'Listing 2', secondary: '21 Dec', status: 'Closed to arrivals' },
			],
			caption: 'Illustrative view. Listing names and dates are placeholders.',
		},
		problems: [
			'Different calendars showing different answers.',
			'Retyping rates and rules on each platform.',
			'Cancellation policies that do not match across channels.',
		],
		steps: [
			{
				title: 'Connect your Airbnb calendar',
				body: 'Link your Airbnb listing to Roommah and confirm the access needed for your account.',
			},
			{
				title: 'Connect other channels',
				body: 'Add the other platforms you use, and check that each connection is live for your market.',
			},
			{
				title: 'Map rates and rules',
				body: 'Set rates, minimum stays and booking rules in one place.',
			},
			{
				title: 'Review bookings together',
				body: 'Use one calendar for stays from every connected channel and keep policies visible beside each booking.',
			},
		],
		features: [
			{
				title: 'Calendar sync across channels',
				body: 'Keep availability aligned between Airbnb and the other channels you connect, instead of copying blocks by hand.',
			},
			{
				title: 'Rate and rule alignment',
				body: 'Change rates and minimum stays in one place before they flow to connected listings.',
			},
			{
				title: 'Policies next to the booking',
				body: 'Keep each channel cancellation terms visible on the booking so your team applies the right rule.',
			},
			{
				title: 'Repeatable setup for more listings',
				body: 'Adding another listing follows the same mapping steps as the first, so growth does not mean a new process.',
			},
			{
				title: 'Works alongside Airbnb',
				body: 'Roommah sits beside your Airbnb account; you do not have to move your listing off Airbnb to use it.',
			},
		],
		scenario: {
			label: 'Example setup: Airbnb host with one listing and a direct site',
			heading: 'One guest, two calendars, one answer',
			paragraphs: [
				'A guest asks for the weekend on the host direct page at the same hour an Airbnb enquiry arrives. The host opens one calendar, sees the Airbnb dates already held, and offers the direct guest the following week instead.',
				'When a booking cancels on one channel, the host updates availability once and checks that every connected listing shows the nights again. Policies stay beside the booking so the right cancellation terms apply.',
			],
		},
		comparison: {
			heading: 'What changes for an Airbnb host',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Calendar',
					without: 'Airbnb and other channels checked in separate tabs.',
					withRoommah: 'Bookings from connected channels on one calendar.',
				},
				{
					topic: 'Rates',
					without: 'Edited platform by platform.',
					withRoommah: 'Rates and minimum stays set in one place.',
				},
				{
					topic: 'Policies',
					without: 'Remembered from the booking source.',
					withRoommah: 'Channel terms shown beside the booking.',
				},
			],
		},
		faqs: [
			{
				question: 'Does a channel manager change my Airbnb listing?',
				answer:
					'Your Airbnb listing stays on Airbnb; Roommah connects to its calendar and booking details. Confirm the exact access needed during setup.',
			},
			{
				question: 'Can I keep Airbnb as my main channel?',
				answer:
					'Yes. Roommah works alongside Airbnb rather than replacing it, so Airbnb can stay your primary source of bookings.',
			},
			{
				question: 'What gets synced and what stays manual?',
				answer:
					'Availability and rates can follow the connections you set up, while policies and guest messages stay under your control. The team confirms which fields sync for each channel during onboarding.',
			},
			{
				question: 'How do I disconnect?',
				answer:
					'Disconnection is handled in your Roommah setup, and Airbnb access can be revoked from your Airbnb account as well. Ask the team to show the steps for your account during the demo.',
			},
		],
		alsoSee: [
			{ slug: 'homestay-channel-manager', label: 'Homestay channel manager for local listings' },
			{ slug: 'vacation-rental-channel-manager', label: 'Vacation rental channel manager for portfolios' },
			{ slug: 'airbnb-management-software', label: 'Airbnb management software for listings and messages' },
			{ slug: 'airbnb-direct-booking-website', label: 'Direct booking website for Airbnb hosts' },
			{ slug: 'airbnb-co-host-software', label: 'Airbnb co-host software for shared portfolios' },
			{ slug: 'airbnb-self-check-in', label: 'Airbnb self check-in for arrival steps' },
		],
	},
	'homestay-booking-engine': {
		slug: 'homestay-booking-engine',
		path: '/homestay-booking-engine',
		audience: 'Homestay',
		family: 'Booking',
		seoTitle: 'Homestay Booking Engine | Roommah',
		metaDescription:
			'Take bookings on your own website and through WhatsApp with one live calendar. Book a demo.',
		h1: 'Homestay booking engine for your own website and WhatsApp',
		subhead:
			'Add a booking widget to the site you have, or start with a simple page Roommah prepares, and keep every booking on the same calendar.',
		panel: {
			title: 'Booking request',
			rows: [
				{ primary: 'Unit 1', secondary: '24 to 26 Dec', status: 'Dates available', highlight: true },
				{ primary: 'Guest', secondary: '2 adults', status: 'Details captured' },
				{ primary: 'Deposit', secondary: 'Payment step', status: 'Awaiting payment' },
			],
			caption: 'Illustrative view. Payment options are confirmed during your demo.',
		},
		problems: [
			'Guests message at midnight and wait for a reply.',
			'A booking on your site does not block the same dates elsewhere.',
			'Chasing deposits by hand.',
		],
		steps: [
			{
				title: 'Pick where guests book',
				body: 'Add the booking widget to an existing page or start from a ready homestay page.',
			},
			{
				title: 'Connect your calendar',
				body: 'Link the booking flow to your live calendar so new reservations hold the dates.',
			},
			{
				title: 'Set the booking rules',
				body: 'Choose the stay details and deposit step you want guests to see.',
			},
			{
				title: 'Share the link or chat',
				body: 'Send guests to your booking page, or collect the same request in WhatsApp and log it on the calendar.',
			},
		],
		features: [
			{
				title: 'Booking widget for an existing site',
				body: 'Put dates, guest details and the booking request into a page you already run.',
			},
			{
				title: 'A ready homestay page',
				body: 'If you do not have a website, start with a simple page for your units and booking form.',
			},
			{
				title: 'WhatsApp booking flow',
				body: 'Keep booking requests in the chat you already use, and confirm the WhatsApp setup during your demo.',
			},
			{
				title: 'Online payments',
				body: 'Collect a deposit or full payment through the gateways available for your account; live options are confirmed during your demo.',
			},
			{
				title: 'Automatic calendar update',
				body: 'Once a booking is confirmed, its dates are held on your live calendar alongside other channels.',
			},
		],
		scenario: {
			label: 'Example setup: homestay owner taking direct bookings',
			heading: 'A late message that becomes a held booking',
			paragraphs: [
				'A guest finds the homestay page at night, picks two nights and sends a booking request. The dates are held while the guest completes the deposit step, so the calendar does not offer the same nights to another guest.',
				'The next morning the owner sees the booking and the guest details beside each other, and sends arrival instructions from the same booking thread.',
			],
		},
		comparison: {
			heading: 'What changes for direct bookings',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Requests',
					without: 'Messages at all hours with dates retyped by hand.',
					withRoommah: 'One booking form or chat flow with details captured.',
				},
				{
					topic: 'Calendar',
					without: 'Direct bookings added manually and easy to forget.',
					withRoommah: 'Confirmed dates sit on the live calendar.',
				},
				{
					topic: 'Deposits',
					without: 'Payment links sent by hand and checked later.',
					withRoommah: 'Payment status shown against the booking.',
				},
			],
		},
		faqs: [
			{
				question: 'Do I need a website?',
				answer:
					'You can add a booking widget to a site you already have, or use a ready homestay site prepared in Roommah. If you only take bookings in chat, ask about the WhatsApp flow during your demo.',
			},
			{
				question: 'Can guests pay a deposit?',
				answer:
					'Deposits can be collected through the payment gateway confirmed for your account during setup. Ask the team which deposit rules fit your payment provider.',
			},
			{
				question: 'Can I take bookings in WhatsApp only?',
				answer:
					'WhatsApp booking is part of the flow and its availability is confirmed during your demo. You can still use the booking page, and you can offer the chat route to guests who prefer it.',
			},
			{
				question: 'Will it show up on Google?',
				answer:
					'Google decides what it indexes, so no booking tool can promise rankings. A clear page with your unit details gives search engines something to read; ask what is included in the ready site during your demo.',
			},
		],
		alsoSee: [
			{ slug: 'homestay-management-system', label: 'Homestay management system for bookings and guests' },
			{ slug: 'homestay-channel-manager', label: 'Homestay channel manager for other listings' },
			{ slug: 'homestay-whatsapp-booking', label: 'WhatsApp booking for homestays' },
			{ slug: 'homestay-self-check-in', label: 'Self check-in for homestays' },
			{ slug: 'airbnb-direct-booking-website', label: 'Direct booking website for Airbnb hosts' },
			{ slug: 'vacation-rental-website-builder', label: 'Vacation rental website builder for portfolios' },
		],
	},
	'airbnb-direct-booking-website': {
		slug: 'airbnb-direct-booking-website',
		path: '/airbnb-direct-booking-website',
		audience: 'Airbnb',
		family: 'Booking',
		seoTitle: 'Direct Booking Website for Airbnb Hosts | Roommah',
		metaDescription:
			'Add a direct booking page for your own audience while keeping Airbnb and direct stays on one calendar. Book a demo.',
		h1: 'Direct booking website for Airbnb hosts',
		subhead:
			'Give your own audience a place to book you directly, with one calendar shared with Airbnb so dates never clash.',
		panel: {
			title: 'Direct and Airbnb',
			rows: [
				{ primary: 'Listing 1', secondary: 'Direct request', status: 'Dates held', highlight: true },
				{ primary: 'Airbnb', secondary: 'Same dates', status: 'Blocked' },
				{ primary: 'Guest list', secondary: 'Repeat guest', status: 'Saved for next time' },
			],
			caption: 'Illustrative view. Listing names and dates are placeholders.',
		},
		problems: [
			'Every booking lives on a platform you do not run.',
			'Repeating the same platform questions every season.',
			'No simple way for your own audience to book you directly.',
		],
		steps: [
			{
				title: 'Set up your direct page',
				body: 'Add your listing details, photos and booking rules to a direct page.',
			},
			{
				title: 'Share dates with Airbnb',
				body: 'Connect the direct calendar to your Airbnb calendar so both show the same availability.',
			},
			{
				title: 'Invite your own audience',
				body: "Share your direct page with repeat guests and people who follow your place, within Airbnb's current policies.",
			},
			{
				title: 'Keep direct guests close',
				body: 'Keep contact details and past stays in one list for your next season.',
			},
		],
		features: [
			{
				title: 'Why add a direct channel',
				body: 'A direct page gives your own audience a clear place to book, alongside the platform where new guests find you.',
			},
			{
				title: 'One calendar for both',
				body: 'Airbnb stays and direct bookings appear on the same calendar, so dates do not get offered twice.',
			},
			{
				title: 'Your own guest list',
				body: 'Keep the contact details and stay history of guests who book directly with you.',
			},
			{
				title: 'Fee comparison, checked at source',
				body: "Airbnb sets its own host service fee and can change it; check Airbnb's current fee page for your market. A direct booking avoids that platform fee but still carries payment processing and your own marketing effort.",
			},
			{
				title: 'Fair play with Airbnb policies',
				body: 'Keep active Airbnb bookings and conversations on Airbnb. Share your direct page as marketing to past guests you may contact and to your own audience.',
			},
		],
		scenario: {
			label: 'Example setup: Airbnb host with repeat visitors',
			heading: 'A returning guest, booked direct',
			paragraphs: [
				'A guest who stayed last season asks through the hosts social page whether the place is free in June. The host sends the direct booking page. Once the direct booking is confirmed, the same dates appear blocked on Airbnb.',
				'The host keeps the guest details for future seasons and does not message guests with active Airbnb stays about booking elsewhere. Airbnb handles its own bookings, and the direct page handles the audience the host already has.',
			],
		},
		comparison: {
			heading: 'What changes when you add a direct channel',
			intro: 'A workflow comparison, not a fee or savings claim.',
			rows: [
				{
					topic: 'Bookings',
					without: 'All reservations depend on platform search and fees.',
					withRoommah: 'A direct page sits beside Airbnb for your own audience.',
				},
				{
					topic: 'Availability',
					without: 'Direct stays tracked separately and easy to double book.',
					withRoommah: 'Both calendars share the same dates.',
				},
				{
					topic: 'Repeat guests',
					without: 'Past guests hard to reach again.',
					withRoommah: 'Direct guest details kept in one list.',
				},
			],
		},
		faqs: [
			{
				question: 'Do I have to leave Airbnb?',
				answer:
					'No. Many hosts add a direct page alongside Airbnb, and their Airbnb listings stay live. Roommah is meant to keep both calendars aligned.',
			},
			{
				question: 'How do guests find my site?',
				answer:
					'You share your direct page with your own audience, such as repeat guests and people who follow your place. It is your marketing channel, not a replacement for Airbnb search.',
			},
			{
				question: 'Can I use my own domain?',
				answer:
					'Domain setup depends on the website tools you choose, so ask the team what is supported during your demo. You can start with a Roommah page or connect it to your own site.',
			},
			{
				question: 'How are payments handled?',
				answer:
					'Payment options depend on the gateway available for your account, and the team confirms them during setup. Ask which deposit or full-payment flow fits your bookings.',
			},
			{
				question: 'Can I message past Airbnb guests about my site?',
				answer:
					"Airbnb restricts steering active bookings away from the platform and limits how you contact guests. Only reach out where Airbnb's current policies allow, and keep active Airbnb conversations on Airbnb.",
			},
		],
		alsoSee: [
			{ slug: 'airbnb-management-software', label: 'Airbnb management software for listings and messages' },
			{ slug: 'airbnb-channel-manager', label: 'Airbnb channel manager for other channels' },
			{ slug: 'airbnb-automated-messages', label: 'Airbnb automated messages for guests' },
			{ slug: 'airbnb-self-check-in', label: 'Airbnb self check-in for arrival steps' },
			{ slug: 'homestay-booking-engine', label: 'Homestay booking engine for your website and WhatsApp' },
			{ slug: 'vacation-rental-website-builder', label: 'Vacation rental website builder for multiple properties' },
		],
	},
	'vacation-rental-software': {
		slug: 'vacation-rental-software',
		path: '/vacation-rental-software',
		audience: 'Vacation rental',
		family: 'System',
		seoTitle: 'Vacation Rental Software for Property Managers | Roommah',
		metaDescription:
			'Reservations, channels, guest messaging and owner reporting for vacation rental operators. Book a demo.',
		h1: 'Vacation rental software built for growing portfolios',
		subhead:
			'Manage reservations, channels, guest messages and owner reporting across every property, without stitching spreadsheets together.',
		panel: {
			title: 'Portfolio today',
			rows: [
				{ primary: 'Unit 12', secondary: 'Check-in today', status: 'Team assigned', highlight: true },
				{ primary: 'Unit 18', secondary: 'Cleaning due', status: 'Task open' },
				{ primary: 'Owner A', secondary: 'Monthly report', status: 'Ready to review' },
			],
			caption: 'Illustrative view. Units, owners and tasks are placeholders.',
		},
		problems: [
			'Scaling past a spreadsheet.',
			'Inconsistent guest communication across units.',
			'Slow owner reporting at month end.',
		],
		steps: [
			{
				title: 'Add your properties',
				body: 'Set up each unit and the details your team needs before an arrival.',
			},
			{
				title: 'Connect the channels you use',
				body: 'Bring listings from the supported channels onto one portfolio calendar.',
			},
			{
				title: 'Assign team roles',
				body: 'Give staff the tasks and access they need for arrivals, cleaning and guest replies.',
			},
			{
				title: 'Share owner reports',
				body: 'Review bookings and income by property and share a clear monthly report per owner.',
			},
		],
		features: [
			{
				title: 'Multi-property calendar',
				body: 'See arrivals, departures, blocks and tasks across every unit in one place.',
			},
			{
				title: 'Channel distribution',
				body: 'Keep availability and rates for supported channels aligned without editing each listing by hand.',
			},
			{
				title: 'Team roles and tasks',
				body: 'Assign arrivals, cleaning and guest follow-ups so each person knows what is next.',
			},
			{
				title: 'Guest communication',
				body: 'Keep guest questions attached to their booking, even when different team members reply.',
			},
			{
				title: 'Reporting by property and owner',
				body: 'Pull bookings and income for each unit and each owner without rebuilding a spreadsheet.',
			},
			{
				title: 'One view for growing teams',
				body: 'Move beyond the point where one person can hold the whole portfolio in their head.',
			},
		],
		scenario: {
			label: 'Example setup: 25-unit operator with several owners',
			heading: 'Month end without the spreadsheet scramble',
			paragraphs: [
				'Three team members handle arrivals across 25 units for four owners. The portfolio calendar shows which units need cleaning, which guests have asked a question and which booking still needs a payment checked.',
				'At month end each owner report is filtered by property, so the team reviews numbers in one place instead of copying rows between spreadsheets. Guest conversations remain linked to their bookings for next month.',
			],
		},
		comparison: {
			heading: 'What changes for a property manager',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Reservations',
					without: 'Spreadsheet updates across separate calendars.',
					withRoommah: 'One portfolio calendar across every unit.',
				},
				{
					topic: 'Guest messages',
					without: 'Replies handled unit by unit by whoever has the phone.',
					withRoommah: 'Conversations attached to each booking for the team.',
				},
				{
					topic: 'Owner reports',
					without: 'Numbers copied by hand at month end.',
					withRoommah: 'Reports filtered by property and owner.',
				},
			],
		},
		faqs: [
			{
				question: 'What is the difference between a PMS and a channel manager?',
				answer:
					'A property management system runs the day to day: reservations, guests, tasks and reports. A channel manager connects listings to booking channels; Roommah brings both together, and the demo shows which parts fit your portfolio.',
			},
			{
				question: 'How many properties can I add?',
				answer:
					'The limit depends on your plan and setup, so confirm the right range for your portfolio during the demo. Start by listing the properties you need on day one.',
			},
			{
				question: 'Can my team have separate logins?',
				answer:
					'Team roles and logins are part of the portfolio workflow, and the team confirms what is available during your demo. Ask how tasks and permissions would map to your staff.',
			},
			{
				question: 'Which booking channels connect?',
				answer:
					'Connection options depend on your markets and listings, and the live list is confirmed during your demo. Only channels verified for your account are set up.',
			},
		],
		alsoSee: [
			{ slug: 'vacation-rental-channel-manager', label: 'Vacation rental channel manager for distribution' },
			{ slug: 'vacation-rental-website-builder', label: 'Vacation rental website builder for direct bookings' },
			{ slug: 'vacation-rental-property-management-software', label: 'Property management software for vacation rental companies' },
			{ slug: 'vacation-rental-guest-messaging', label: 'Guest messaging software for vacation rental teams' },
			{ slug: 'homestay-management-system', label: 'Homestay management system for single owners' },
			{ slug: 'airbnb-management-software', label: 'Airbnb management software for multi-listing hosts' },
		],
	},
	'vacation-rental-channel-manager': {
		slug: 'vacation-rental-channel-manager',
		path: '/vacation-rental-channel-manager',
		audience: 'Vacation rental',
		family: 'Channel manager',
		seoTitle: 'Vacation Rental Channel Manager | Roommah',
		metaDescription:
			'Keep availability, rates and content aligned across the channels you connect for every property. Book a demo.',
		h1: 'Vacation rental channel manager for every property you distribute',
		subhead:
			'Share one calendar across the channels you connect, apply rates per channel and update many properties in one pass.',
		panel: {
			title: 'Channel rates',
			rows: [
				{ primary: 'Unit 7', secondary: 'Weekend rate', status: 'Channel A plus 15 percent', highlight: true },
				{ primary: 'Unit 9', secondary: 'Minimum stay 2 nights', status: 'All channels' },
				{ primary: 'Unit 14', secondary: 'Content update', status: 'Queued' },
			],
			caption: 'Illustrative view. Units, rates and channel names are placeholders.',
		},
		problems: [
			'One calendar per property per channel does not scale.',
			'Different rates set by hand and forgotten.',
			'Cancellations handled differently on each platform.',
		],
		steps: [
			{
				title: 'Connect your channels',
				body: 'Confirm which channels are available for your markets and link them to Roommah.',
			},
			{
				title: 'Map every property',
				body: 'Match each listing on each channel to the right property and unit.',
			},
			{
				title: 'Set per-channel rates',
				body: 'Apply rate markups or rules for each channel from one master calendar.',
			},
			{
				title: 'Update in bulk',
				body: 'Change availability, rates or content across many properties in one pass.',
			},
		],
		features: [
			{
				title: 'Channel list confirmed in setup',
				body: 'Supported channels depend on your regions and listings, and the live list is confirmed during your demo.',
			},
			{
				title: 'Two-way calendar sync',
				body: 'Keep availability aligned between Roommah and each connected channel so bookings flow back to one calendar.',
			},
			{
				title: 'Per-channel rate markups',
				body: 'Set different prices for each platform while keeping one master rate for the property.',
			},
			{
				title: 'Bulk updates across properties',
				body: 'Change rates, restrictions or listing content for a group of properties instead of editing them one by one.',
			},
			{
				title: 'Cancellation terms visible per booking',
				body: 'Each channel can have its own cancellation policy; keep the terms beside the booking so your team applies the right one.',
			},
		],
		scenario: {
			label: 'Example setup: operator with 25 properties across three channels',
			heading: 'A peak weekend change, applied once',
			paragraphs: [
				'A long weekend approaches and the operator wants higher rates on twelve units. The rate rule is set once on the master calendar, with a different markup for the channels that take more commission, then checked per channel before publishing.',
				'When a guest cancels on one platform, availability opens on that channel and the operator checks the same nights on the others. Each booking keeps its own cancellation terms beside it, so the team knows what applies.',
			],
		},
		comparison: {
			heading: 'What changes for a distributed portfolio',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Rates',
					without: 'Set one property at a time on each channel.',
					withRoommah: 'Master rates with per-channel markups.',
				},
				{
					topic: 'Calendar',
					without: 'Separate calendar screens per platform.',
					withRoommah: 'One property calendar across connected channels.',
				},
				{
					topic: 'Bulk changes',
					without: 'Repeated edits across every listing.',
					withRoommah: 'Updates applied across a group of properties.',
				},
			],
		},
		faqs: [
			{
				question: 'How many channels can I connect?',
				answer:
					'The supported channels depend on your regions and listings, and the team confirms the list during your demo. The right number is the set you actually use.',
			},
			{
				question: 'Can I set different rates per channel?',
				answer:
					'Per-channel rates and markups let you adjust prices for each platform while keeping one master calendar. Confirm the rate rules available during your demo.',
			},
			{
				question: 'How are cancellations kept consistent?',
				answer:
					'Each channel can have its own cancellation policy, and Roommah keeps the policy next to the booking so your team applies the right one. Ask how automated updates are handled for each connection.',
			},
			{
				question: 'Can I migrate from another channel manager?',
				answer:
					'You can rebuild your property and channel setup in Roommah, and the team can walk through the steps during your demo. Plan the switch for a quiet period so calendars are checked before peak dates.',
			},
		],
		alsoSee: [
			{ slug: 'vacation-rental-software', label: 'Vacation rental software for the whole portfolio' },
			{ slug: 'vacation-rental-website-builder', label: 'Vacation rental website builder for direct bookings' },
			{ slug: 'vacation-rental-property-management-software', label: 'Property management software for vacation rental companies' },
			{ slug: 'vacation-rental-self-check-in', label: 'Self check-in software for vacation rental portfolios' },
			{ slug: 'homestay-channel-manager', label: 'Homestay channel manager for single owners' },
			{ slug: 'airbnb-channel-manager', label: 'Airbnb channel manager for Airbnb hosts' },
		],
	},
	'vacation-rental-website-builder': {
		slug: 'vacation-rental-website-builder',
		path: '/vacation-rental-website-builder',
		audience: 'Vacation rental',
		family: 'Booking',
		seoTitle: 'Vacation Rental Website Builder | Roommah',
		metaDescription:
			'Launch a branded direct booking website with a booking engine linked to your live calendar. Book a demo.',
		h1: 'Vacation rental website builder for direct bookings',
		subhead:
			'Get a branded site with a booking engine and payments, linked to the same calendar your listings use.',
		panel: {
			title: 'Website preview',
			rows: [
				{ primary: 'Home page', secondary: 'Property search', status: 'Published', highlight: true },
				{ primary: 'Unit 7', secondary: 'Booking engine', status: 'Calendar linked' },
				{ primary: 'Custom domain', secondary: 'yourplace.example', status: 'Placeholder' },
			],
			caption: 'Illustrative view. Domain names and page names are placeholders.',
		},
		problems: [
			'Direct bookings need a page you control.',
			'A site builder and a booking tool that do not talk.',
			'Guests searching several properties on a generic page.',
		],
		steps: [
			{
				title: 'Choose a template',
				body: 'Start from a layout built for multiple properties and add your brand.',
			},
			{
				title: 'Add properties and photos',
				body: 'Give each unit a page with the details guests compare before booking.',
			},
			{
				title: 'Connect calendar and payments',
				body: 'Link the booking engine to your live calendar and the payment gateway confirmed for your account.',
			},
			{
				title: 'Publish on your domain',
				body: 'Share the site on a Roommah address or connect your own domain.',
			},
		],
		features: [
			{
				title: 'Templates and branding',
				body: 'Use a property-ready layout with your colors, logo and photos instead of starting from a blank page.',
			},
			{
				title: 'Booking engine and payments',
				body: 'Let guests pick dates and pay through the gateways available for your account.',
			},
			{
				title: 'Multi-property search and filters',
				body: 'Help guests compare your units by date, size or features on one site.',
			},
			{
				title: 'Your own domain',
				body: 'Connect the site to your own domain so your brand stays on every guest visit.',
			},
			{
				title: 'Readable pages for search',
				body: 'Each property gets a clear page search engines can read; rankings are decided by Google, not guaranteed.',
			},
		],
		scenario: {
			label: 'Example setup: 25-unit operator launching direct bookings',
			heading: 'A direct site that shares the same calendar',
			paragraphs: [
				'The operator already distributes 25 units through channels and wants a home for repeat guests. The property pages are built from one template, with filters so a guest can compare units by dates and size.',
				'When a guest books on the new site, the dates are held on the same calendar the team uses for other channels. No one has to remember to block the unit somewhere else.',
			],
		},
		comparison: {
			heading: 'What changes when you launch a direct site',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Site build',
					without: 'A generic builder disconnected from your calendar.',
					withRoommah: 'Templates, property pages and booking engine in one setup.',
				},
				{
					topic: 'Bookings',
					without: 'Direct requests typed into the portfolio by hand.',
					withRoommah: 'Direct bookings appear on the live calendar.',
				},
				{
					topic: 'Guest search',
					without: 'One long page for every property.',
					withRoommah: 'Filters and a page per property.',
				},
			],
		},
		faqs: [
			{
				question: 'Can I use my own domain?',
				answer:
					'Custom domains are part of the setup and the team confirms the DNS steps during your demo. You can begin building before the domain is connected.',
			},
			{
				question: 'Does it handle taxes and fees at checkout?',
				answer:
					'Checkout rules depend on your market and the payment gateway confirmed for your account, so ask which taxes and fees can be shown during your demo. Do not rely on automated tax handling until it is confirmed for your region.',
			},
			{
				question: 'Can I show reviews?',
				answer:
					'Ask whether review display is available for your site during the demo. Only show reviews you can verify from real guests.',
			},
			{
				question: 'How long does setup take?',
				answer:
					'Setup time depends on how many properties and photos you are adding, so the team can outline it during your demo. Gather your copy, images and rates first to keep it short.',
			},
		],
		alsoSee: [
			{ slug: 'vacation-rental-software', label: 'Vacation rental software for the whole portfolio' },
			{ slug: 'vacation-rental-channel-manager', label: 'Vacation rental channel manager for distribution' },
			{ slug: 'vacation-rental-guest-messaging', label: 'Guest messaging software for vacation rental teams' },
			{ slug: 'vacation-rental-self-check-in', label: 'Self check-in software for vacation rental portfolios' },
			{ slug: 'homestay-booking-engine', label: 'Homestay booking engine for single owners' },
			{ slug: 'airbnb-direct-booking-website', label: 'Direct booking website for Airbnb hosts' },
		],
	},
	'homestay-self-check-in': {
		slug: 'homestay-self-check-in',
		path: '/homestay-self-check-in',
		audience: 'Homestay',
		family: 'Self check-in',
		seoTitle: 'Homestay Self Check-In | Roommah',
		metaDescription:
			'Share arrival steps, collect guest registration and send access details before the guest reaches the door. Book a demo.',
		h1: 'Self check-in for homestays, without waiting at the door',
		subhead:
			'Send arrival instructions and collect guest registration before the guest arrives, so nobody has to wait up at the gate.',
		panel: {
			title: 'Arrivals today',
			rows: [
				{ primary: 'Unit 1', secondary: 'Guest registration', status: 'Complete', highlight: true },
				{ primary: 'Unit 2', secondary: 'Arrival steps', status: 'Sent' },
				{ primary: 'Unit 3', secondary: 'Late arrival', status: 'Details confirmed' },
			],
			caption: 'Illustrative view. Replace these rows with your own units.',
		},
		problems: [
			'Waiting up for a guest who lands after midnight.',
			'Registration details written on paper at the door.',
			'Condo and strata access rules retyped for every guest.',
		],
		steps: [
			{ title: 'Add your arrival steps', body: 'Write directions, parking, entry and house rules once for each unit.' },
			{
				title: 'Collect registration details',
				body: 'Ask for the details your local rules require, including ID where it applies.',
			},
			{
				title: 'Send arrival instructions',
				body: 'Share the steps through the booking thread or WhatsApp before the guest travels.',
			},
			{
				title: 'Confirm each arrival',
				body: 'Check who has arrived and who is still due from one list.',
			},
		],
		features: [
			{
				title: 'Guest registration and ID capture',
				body: 'Collect the registration fields your local rules require, including ID where needed; confirm the requirements for your area before launch.',
			},
			{
				title: 'Arrival instructions by WhatsApp',
				body: 'Keep directions, parking and entry steps in one message; confirm the WhatsApp setup during your demo.',
			},
			{
				title: 'Condo and strata access rules',
				body: 'Keep gate, lift and visitor rules ready to share with each guest so nobody has to guess at the lobby.',
			},
			{
				title: 'Late arrival handling',
				body: 'Send steps ahead of time so a guest can arrive after you have gone to bed.',
			},
			{
				title: 'One thread per arrival',
				body: 'Questions and updates stay attached to the booking instead of scattered in personal chats.',
			},
		],
		scenario: {
			label: 'Example setup: homestay owner with five units',
			heading: 'A midnight landing, handled before bed',
			paragraphs: [
				'The guest lands after midnight and has never been to the building. The arrival steps and lift instructions are already in the booking thread, and the registration details were collected before the flight.',
				'In the morning the owner sees the arrival marked as complete and no messages waiting. A guest in another unit asks for a late checkout, and the answer stays in that booking thread.',
			],
		},
		comparison: {
			heading: 'What changes for a homestay owner',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Arrival steps',
					without: 'Typed out again for every guest.',
					withRoommah: 'Saved per unit and sent from the booking thread.',
				},
				{
					topic: 'Registration',
					without: 'Completed on paper at the door.',
					withRoommah: 'Collected before the guest arrives.',
				},
				{
					topic: 'Access rules',
					without: 'Explained again in chat or at the gate.',
					withRoommah: 'Condo and strata notes live with the arrival steps.',
				},
			],
		},
		faqs: [
			{
				question: 'Is ID capture required?',
				answer:
					'Whether you need to collect ID depends on your local rules and guest registration process, so check those requirements first. Roommah can collect the details you choose during setup, and the team confirms how during your demo.',
			},
			{
				question: 'Can guests arrive late?',
				answer:
					'Yes, arrival steps can be shared ahead of time so a late arrival does not need someone waiting at the door. Confirm the access method for your unit during setup.',
			},
			{
				question: 'What if the code fails?',
				answer:
					'Have a backup plan for entry, such as a spare key or a call to your team, and check the steps guests receive. Smart lock and access integrations depend on your setup and are confirmed during your demo.',
			},
			{
				question: 'Do I need a smart lock for self check-in?',
				answer:
					'No, self check-in can start with instructions and a key handover plan. A smart lock can remove the handover later if a supported model is confirmed for your unit.',
			},
		],
		alsoSee: [
			{ slug: 'homestay-smart-lock', label: 'Homestay smart lock for booking-based entry' },
			{ slug: 'homestay-whatsapp-booking', label: 'WhatsApp booking for homestays' },
			{ slug: 'homestay-management-system', label: 'Homestay management system for bookings and guests' },
			{ slug: 'homestay-channel-manager', label: 'Homestay channel manager for your listings' },
		],
	},
	'airbnb-self-check-in': {
		slug: 'airbnb-self-check-in',
		path: '/airbnb-self-check-in',
		audience: 'Airbnb',
		family: 'Self check-in',
		seoTitle: 'Airbnb Self Check-In | Roommah',
		metaDescription:
			'Set up self check-in for your Airbnb guests with arrival steps, entry method checks and backup plans. Book a demo.',
		h1: 'Set up Airbnb self check-in that works every time',
		subhead:
			'Choose how guests enter, send the steps before arrival and keep a backup ready for the night something goes wrong.',
		panel: {
			title: 'Check-in',
			rows: [
				{ primary: 'Listing 1', secondary: 'Keypad code', status: 'Ready for Friday', highlight: true },
				{ primary: 'Listing 2', secondary: 'Lockbox steps', status: 'Sent to guest' },
				{ primary: 'Listing 3', secondary: 'Backup key', status: 'With co-host' },
			],
			caption: 'Illustrative view. Listing names and dates are placeholders.',
		},
		problems: [
			'Guests arriving when nobody is home.',
			'The entry method explained over and over in messages.',
			'No plan for a flat battery or forgotten code.',
		],
		steps: [
			{ title: 'Choose your entry method', body: 'Pick keypad, smart lock or lockbox for each listing and confirm what your setup supports.' },
			{
				title: 'Prepare access for the stay',
				body: 'Set the code or keybox steps and the time they apply, where your setup supports timed access.',
			},
			{ title: 'Send arrival instructions', body: 'Share address, parking, entry and house rules in one message before arrival.' },
			{ title: 'Keep a backup method', body: 'Have a second route ready and tell the guest who to call if the first fails.' },
		],
		features: [
			{
				title: 'Choosing keypad, smart lock or lockbox',
				body: 'Compare the options for your unit, then confirm which locks connect during your demo.',
			},
			{
				title: 'A code for each booking',
				body: 'Where supported, issue a new code for each stay instead of sharing one number all year.',
			},
			{
				title: 'Steps delivered before arrival',
				body: 'Send the address, parking, entry and house rules together so the guest has one message to follow.',
			},
			{
				title: 'Backup entry method',
				body: 'Give guests a second route, such as a keybox or a call to your co-host, if the first fails.',
			},
			{
				title: 'Timing around early arrivals',
				body: 'Write down how early guests may enter and protect the cleaning window between stays.',
			},
		],
		scenario: {
			label: 'Example setup: Airbnb host with three listings',
			heading: 'Back-to-back changeover on a Friday',
			paragraphs: [
				'The cleaner leaves the first listing at two and the next guest lands at four. The arrival keeps the code inactive until cleaning is marked done, where timed access is supported, and the message with entry steps is already sent.',
				'By evening a second guest messages that the keypad is not lighting up. The host sends the lockbox location from the saved backup plan, and the stay continues without a locksmith call.',
			],
		},
		comparison: {
			heading: 'What changes for an Airbnb host',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Entry instructions',
					without: 'Written again for each guest.',
					withRoommah: 'Saved per listing and sent before arrival.',
				},
				{
					topic: 'Door codes',
					without: 'One number shared all season.',
					withRoommah: 'A code per booking where your lock supports it.',
				},
				{
					topic: 'When something fails',
					without: 'Improvised on the phone at night.',
					withRoommah: 'Backup route written down before the stay.',
				},
			],
		},
		faqs: [
			{
				question: 'Which method do guests prefer?',
				answer:
					'Many guests like a keypad or smart lock, while some prefer a lockbox with clear steps. Ask guests what they are comfortable with, and confirm which entry methods your setup supports during your demo.',
			},
			{
				question: 'How do codes reach guests?',
				answer:
					'Send entry steps through the booking thread before arrival, and confirm the delivery details during setup. Never post access codes on public listing pages.',
			},
			{
				question: 'What about early arrivals?',
				answer:
					'Decide the earliest entry time you can support between stays and put it in the arrival message. If a guest asks for earlier access, answer in the thread once cleaning is confirmed.',
			},
			{
				question: 'What if the lock fails?',
				answer:
					'Keep a backup entry method with a co-host or neighbour and add a support number to the arrival message. Confirm how your chosen lock handles low battery or offline states before you rely on it.',
			},
		],
		alsoSee: [
			{ slug: 'smart-lock-for-airbnb', label: 'Smart lock for Airbnb bookings' },
			{ slug: 'airbnb-automated-messages', label: 'Airbnb automated messages for arrival details' },
			{ slug: 'airbnb-management-software', label: 'Airbnb management software for listings and guests' },
			{ slug: 'airbnb-channel-manager', label: 'Airbnb channel manager for your calendar' },
		],
	},
	'vacation-rental-self-check-in': {
		slug: 'vacation-rental-self-check-in',
		path: '/vacation-rental-self-check-in',
		audience: 'Vacation rental',
		family: 'Self check-in',
		seoTitle: 'Vacation Rental Self Check-In Software | Roommah',
		metaDescription:
			'Manage self check-in across every property with guest guides, arrival status and team alerts. Book a demo.',
		h1: 'Self check-in software for vacation rental portfolios',
		subhead:
			'Give every property a digital guest guide and one place to see who has arrived, who is due and which unit needs attention.',
		panel: {
			title: 'Arrivals',
			rows: [
				{ primary: 'Unit 12', secondary: 'Digital guide', status: 'Opened', highlight: true },
				{ primary: 'Unit 18', secondary: 'Arrival due 4 pm', status: 'Steps sent' },
				{ primary: 'Unit 21', secondary: 'Team alert', status: 'Cleaning done' },
			],
			caption: 'Illustrative view. Units and statuses are placeholders.',
		},
		problems: [
			'Guests asking the same arrival questions about different units.',
			'Staff checking arrival status unit by unit.',
			'Instructions scattered across listings and old messages.',
		],
		steps: [
			{ title: 'Add a guide for each property', body: 'Keep directions, entry steps, wifi and house rules in one guide per unit.' },
			{ title: 'Prepare arrival steps', body: 'Decide which access details each guest receives and when.' },
			{ title: 'Share the guide before arrival', body: 'Send the guide with the booking thread so guests can read it before they travel.' },
			{ title: 'Watch arrivals and alerts', body: 'Use one arrival list to see who is due and which team member has been notified.' },
		],
		features: [
			{
				title: 'Digital guest guide',
				body: 'Directions, entry steps, wifi and house rules live in one guide for each property.',
			},
			{
				title: 'Check-in status across properties',
				body: 'See which guests have opened their guide and who is due, across the portfolio.',
			},
			{
				title: 'Team alerts on arrival',
				body: 'Notify the cleaner or manager when a guest is due or has checked in, where alerts are configured.',
			},
			{
				title: 'Unit-specific access rules',
				body: 'Keep each building entry, parking and lift rules with the property they belong to.',
			},
			{
				title: 'One arrival thread per booking',
				body: 'Guests ask questions in the booking thread so the next team member sees the answer.',
			},
		],
		scenario: {
			label: 'Example setup: 25-unit operator with a small team',
			heading: 'Three arrivals and one late flight',
			paragraphs: [
				'The morning shows three arrivals across three buildings. Two guests have opened their property guides, and the cleaning alert for the third unit has already gone to the assigned cleaner.',
				'One flight is delayed and the guest asks about entry after midnight from the booking thread. The manager replies with the night entry steps from the same guide and marks the unit for a morning check.',
			],
		},
		comparison: {
			heading: 'What changes for a property team',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Guest guides',
					without: 'Instructions stored in listings and old messages.',
					withRoommah: 'One guide per property attached to each stay.',
				},
				{
					topic: 'Arrival status',
					without: 'Staff calling each other to check who arrived.',
					withRoommah: 'One arrival list across properties.',
				},
				{
					topic: 'Team alerts',
					without: 'Cleaners guessing when a unit is ready.',
					withRoommah: 'Alerts sent to the assigned team member where configured.',
				},
			],
		},
		faqs: [
			{
				question: 'How do I scale check-in past ten units?',
				answer:
					'Put arrival steps and rules into a guide for each property so the message does not change with every guest. Use one arrival view to spot late guests and units that need attention.',
			},
			{
				question: 'Can I verify guest identity remotely?',
				answer:
					'Collect the registration details and ID your local rules require during the booking flow, where your setup enables it. Confirm the requirements for each market before relying on remote verification.',
			},
			{
				question: 'What if a guest cannot find the unit?',
				answer:
					'Include clear directions, parking notes and a contact number in the guide. Ask guests to message through the booking thread so the conversation stays with their stay.',
			},
			{
				question: 'Do team members see every property?',
				answer:
					'Access can be scoped by role, and the team confirms the roles available during your demo. Decide who needs arrival alerts and who only needs the cleaning list.',
			},
		],
		alsoSee: [
			{ slug: 'vacation-rental-software', label: 'Vacation rental software for the whole portfolio' },
			{ slug: 'vacation-rental-smart-lock', label: 'Vacation rental smart lock for portfolio access' },
			{ slug: 'vacation-rental-property-management-software', label: 'Property management software for vacation rental companies' },
			{ slug: 'vacation-rental-guest-messaging', label: 'Guest messaging software for vacation rental teams' },
		],
	},
	'homestay-smart-lock': {
		slug: 'homestay-smart-lock',
		path: '/homestay-smart-lock',
		audience: 'Homestay',
		family: 'Smart lock',
		seoTitle: 'Homestay Smart Lock | Roommah',
		metaDescription:
			'Connect supported smart locks to your homestay setup for booking codes and cleaner access. Book a demo.',
		h1: 'Homestay smart lock setup that works with your system',
		subhead:
			'Connect a supported lock to your homestay system so entry codes and access windows follow each booking.',
		panel: {
			title: 'Locks',
			rows: [
				{ primary: 'Unit 1', secondary: 'Front door', status: 'Code ready for Friday', highlight: true },
				{ primary: 'Unit 2', secondary: 'Cleaner access', status: 'Window set' },
				{ primary: 'Unit 3', secondary: 'Battery check', status: 'Due soon' },
			],
			caption: 'Illustrative view. Lock models and dates are placeholders.',
		},
		problems: [
			'One code shared with every guest.',
			'Changing codes by hand at each changeover.',
			'Not knowing who used a code and when.',
		],
		steps: [
			{ title: 'Check lock compatibility', body: 'Confirm your lock brand and model are supported before you buy or install.' },
			{ title: 'Connect the lock', body: 'Link each lock to the unit it opens during setup.' },
			{ title: 'Map codes to bookings', body: 'Set when a code becomes active and expires, where your lock supports scheduling.' },
			{ title: 'Give cleaners their own access', body: 'Create separate codes or windows for staff instead of sharing the guest code.' },
		],
		features: [
			{
				title: 'Supported lock brands',
				body: 'Brands vary by market and model, so the team confirms the live list during your demo.',
			},
			{
				title: 'Booking-based codes',
				body: 'Where supported, generate a new code for each reservation instead of reusing one.',
			},
			{
				title: 'Cleaner and co-host access',
				body: 'Create separate windows or codes for staff so you can tell guest access from cleaning access.',
			},
			{
				title: 'Offline and battery behaviour',
				body: 'Ask how your lock behaves without wifi and how low battery is reported before relying on it.',
			},
			{
				title: 'Install and setup guidance',
				body: 'Confirm who installs the lock and what you need on site during your demo.',
			},
		],
		scenario: {
			label: 'Example setup: homestay owner with three units',
			heading: 'The cleaner and the guest never share a code',
			paragraphs: [
				'A guest checks in on Friday at three. The code for the front door becomes active at the check-in time, where timed access is supported, and the cleaner has a separate window that ends at two.',
				'When a code is not needed for a gap in bookings, the lock stays closed to old guests. The owner checks the access history and battery status where the lock brand reports them.',
			],
		},
		comparison: {
			heading: 'What changes with a connected lock',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Guest codes',
					without: 'One code shared with everyone.',
					withRoommah: 'A code per booking where your lock supports it.',
				},
				{
					topic: 'Staff access',
					without: 'A spare key passed around or the guest code reused.',
					withRoommah: 'Separate windows or codes for cleaners.',
				},
				{
					topic: 'Lock checks',
					without: 'Finding a flat battery at the door.',
					withRoommah: 'Battery and connectivity status where the brand reports it.',
				},
			],
		},
		faqs: [
			{
				question: 'Which locks are supported?',
				answer:
					'Supported brands depend on your market and lock model, and the team confirms the live list during your demo. Do not buy a lock expecting a connection until it is confirmed for your setup.',
			},
			{
				question: 'Does it work without internet?',
				answer:
					'Offline behaviour depends on the lock model and how codes are stored or synced. Ask about offline entry and battery alerts for your chosen lock during the demo.',
			},
			{
				question: 'Who installs it?',
				answer:
					'Installation depends on the lock and your unit; some locks are a straightforward retrofit and others need a handyperson. Confirm the install steps for your model during your demo.',
			},
			{
				question: 'Can I keep a key as backup?',
				answer:
					'Yes, keep a physical backup route for staff and a plan for guests if a lock fails. Record who holds the spare and how guests reach help after hours.',
			},
		],
		alsoSee: [
			{ slug: 'homestay-self-check-in', label: 'Self check-in for homestays' },
			{ slug: 'homestay-management-system', label: 'Homestay management system for bookings and guests' },
			{ slug: 'homestay-whatsapp-booking', label: 'WhatsApp booking for homestays' },
			{ slug: 'smart-lock-for-airbnb', label: 'Smart lock for Airbnb bookings' },
		],
	},
	'smart-lock-for-airbnb': {
		slug: 'smart-lock-for-airbnb',
		path: '/smart-lock-for-airbnb',
		audience: 'Airbnb',
		family: 'Smart lock',
		seoTitle: 'Smart Lock for Airbnb | Roommah',
		metaDescription:
			'Give each Airbnb booking its own door code, with separate access for cleaners and co-hosts. Book a demo.',
		h1: 'Smart lock for Airbnb: a new door code for every booking',
		subhead:
			'Where your lock is supported, issue a code for each stay and set when it starts and ends around check-in and check-out.',
		panel: {
			title: 'Codes',
			rows: [
				{ primary: 'Listing 1', secondary: 'Check-in 3 pm', status: 'Code active', highlight: true },
				{ primary: 'Listing 2', secondary: 'Cleaner 12 pm', status: 'Staff code' },
				{ primary: 'Listing 3', secondary: 'Early arrival', status: 'Request pending' },
			],
			caption: 'Illustrative view. Listing names and times are placeholders.',
		},
		problems: [
			'A single door code that everyone knows.',
			'Arranging cleaner access with spare keys.',
			'A guest locked out because a code expired too soon.',
		],
		steps: [
			{ title: 'Confirm lock support', body: 'Check your lock model and connection before promising timed codes.' },
			{ title: 'Connect the lock to the listing', body: 'Map the lock to the unit so the right stay gets the right access.' },
			{ title: 'Set code timing', body: 'Choose when the code starts and ends around check-in and check-out.' },
			{ title: 'Add staff and backup access', body: 'Create cleaner or co-host access and decide how a backup code is issued.' },
		],
		features: [
			{
				title: 'A code per reservation',
				body: 'Where the lock connection supports it, generate a new code for each booking.',
			},
			{
				title: 'Separate cleaner and co-host access',
				body: 'Issue a separate code or window for staff so they can enter before or after a stay.',
			},
			{
				title: 'Code timing',
				body: 'Set when a code starts and ends around check-in and check-out, with room for late arrivals.',
			},
			{
				title: 'Backup code',
				body: 'Where supported, issue a temporary backup code if the first one fails.',
			},
			{
				title: 'Extended stays',
				body: 'Extend the code window when a booking is extended, where the lock supports updates.',
			},
		],
		scenario: {
			label: 'Example setup: Airbnb host with three listings',
			heading: 'A late flight and a code that still works',
			paragraphs: [
				'The guest booked until Sunday but the flight moves to Monday. The host extends the stay and updates the code window, then checks the change reached the lock before the original end time.',
				'At changeover the cleaner uses a separate code window that opens after the guest code expires at checkout. No one shares a permanent number, and the host knows which code belongs to which stay.',
			],
		},
		comparison: {
			heading: 'What changes with a connected lock',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Door codes',
					without: 'One permanent code reused for every stay.',
					withRoommah: 'A new code per booking where supported.',
				},
				{
					topic: 'Timing',
					without: 'Codes working before cleaning is finished or after checkout.',
					withRoommah: 'Access windows set around check-in and check-out.',
				},
				{
					topic: 'Backup access',
					without: 'Improvised on the phone.',
					withRoommah: 'A backup code or route planned before arrival.',
				},
			],
		},
		faqs: [
			{
				question: 'When does a code activate?',
				answer:
					'Code timing follows the check-in window you set for the booking, where the lock connection supports scheduled access. Confirm the timing behaviour for your lock during the demo.',
			},
			{
				question: 'Can I issue a backup code?',
				answer:
					'A temporary backup code may be available depending on your lock and setup. Ask the team to confirm how backup access works for your model.',
			},
			{
				question: 'How do I handle extended stays?',
				answer:
					'Update the booking dates and extend the code window where the connection allows it. Confirm the change reached the lock before the original end time.',
			},
			{
				question: 'Do guests need an app?',
				answer:
					'Guests should not need a separate app to enter with a keypad code, where the lock supports keypad entry. Confirm guest entry steps for your chosen lock during the demo.',
			},
		],
		alsoSee: [
			{ slug: 'airbnb-self-check-in', label: 'Airbnb self check-in for arrival steps' },
			{ slug: 'airbnb-management-software', label: 'Airbnb management software for listings and guests' },
			{ slug: 'airbnb-channel-manager', label: 'Airbnb channel manager for your calendar' },
			{ slug: 'homestay-smart-lock', label: 'Homestay smart lock for single owners' },
		],
	},
	'vacation-rental-smart-lock': {
		slug: 'vacation-rental-smart-lock',
		path: '/vacation-rental-smart-lock',
		audience: 'Vacation rental',
		family: 'Smart lock',
		seoTitle: 'Vacation Rental Smart Lock | Roommah',
		metaDescription:
			'Manage smart lock access across vacation rental properties with booking-based codes and audit trails. Book a demo.',
		h1: 'Vacation rental smart lock integration for your portfolio',
		subhead:
			'Connect supported locks across your properties so each booking gets the right access window and your team can see who entered what.',
		panel: {
			title: 'Portfolio locks',
			rows: [
				{ primary: 'Unit 7', secondary: 'Lock online', status: 'Ready', highlight: true },
				{ primary: 'Unit 12', secondary: 'Battery low', status: 'Team alerted' },
				{ primary: 'Unit 18', secondary: 'Cleaner window', status: '12 to 2 pm' },
			],
			caption: 'Illustrative view. Units and lock states are placeholders.',
		},
		problems: [
			'Different lock brands across properties.',
			'Cleaners and contractors needing access across many units.',
			'No record of who opened which door.',
		],
		steps: [
			{ title: 'Check supported brands', body: 'Confirm the lock models in each market before planning a rollout.' },
			{ title: 'Connect locks per property', body: 'Map each lock to its unit and confirm the connection is live.' },
			{ title: 'Set access rules and staff windows', body: 'Decide how guest access and staff access differ for each property.' },
			{ title: 'Review access history', body: 'Check access events where the lock brand provides an audit trail.' },
		],
		features: [
			{
				title: 'International lock brands',
				body: 'Support depends on your markets and models; the team confirms the live list during your demo.',
			},
			{
				title: 'Property-level access rules',
				body: 'Set different entry windows and rules for each property in the portfolio.',
			},
			{
				title: 'Staff access windows',
				body: 'Give cleaners and contractors access only when they need it.',
			},
			{
				title: 'Audit trail',
				body: 'See access events for each lock where the brand integration provides them.',
			},
			{
				title: 'Battery and connectivity checks',
				body: 'Check how battery and connectivity issues are surfaced for each lock model before relying on alerts.',
			},
		],
		scenario: {
			label: 'Example setup: operator with 25 units across two markets',
			heading: 'One cleaner, three buildings, one morning',
			paragraphs: [
				'A cleaner starts at Unit 7 at nine and moves to Unit 18 after checkout. Each staff window opens when it should, without sharing the guest codes from either stay.',
				'Mid-morning the portfolio list flags low battery on Unit 12. The team replaces the batteries before the next arrival, and the owner checks the access history for a disputed late checkout where the lock brand reports events.',
			],
		},
		comparison: {
			heading: 'What changes for a locked portfolio',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Access across properties',
					without: 'Separate lock apps and shared codes.',
					withRoommah: 'Supported locks organised by property in one setup.',
				},
				{
					topic: 'Staff entry',
					without: 'Keys passed between cleaners and contractors.',
					withRoommah: 'Time-limited staff windows where supported.',
				},
				{
					topic: 'Disputes',
					without: 'No record of who entered or when.',
					withRoommah: 'Access events where the lock brand reports them.',
				},
			],
		},
		faqs: [
			{
				question: 'Which brands connect?',
				answer:
					'Supported brands depend on your markets and properties, and the team confirms the live list during your demo. Only plan around brands that are verified for your account.',
			},
			{
				question: 'Can I manage locks across many properties?',
				answer:
					'Locks can be organised by property, and access windows can follow each booking where supported. Confirm portfolio-level management and staff roles during your demo.',
			},
			{
				question: 'What happens if a lock goes offline?',
				answer:
					'Offline behaviour depends on the lock brand and model. Ask how codes are handled without connectivity and keep a backup entry route for staff.',
			},
			{
				question: 'Is there an audit trail?',
				answer:
					'Some lock integrations report access events, but the detail depends on the brand. Confirm what history your chosen locks provide before you rely on it for disputes.',
			},
		],
		alsoSee: [
			{ slug: 'vacation-rental-software', label: 'Vacation rental software for the whole portfolio' },
			{ slug: 'vacation-rental-self-check-in', label: 'Self check-in software for vacation rental portfolios' },
			{ slug: 'vacation-rental-property-management-software', label: 'Property management software for vacation rental companies' },
			{ slug: 'vacation-rental-channel-manager', label: 'Vacation rental channel manager for distribution' },
		],
	},
	'homestay-whatsapp-booking': {
		slug: 'homestay-whatsapp-booking',
		path: '/homestay-whatsapp-booking',
		audience: 'Homestay',
		family: 'Messaging',
		seoTitle: 'WhatsApp for Homestay | Roommah',
		metaDescription:
			'Take booking requests and answer guest questions in WhatsApp, then keep each stay on one calendar. Book a demo.',
		h1: 'WhatsApp booking for homestays, answered in one chat',
		subhead:
			'Take booking requests in the chat guests already use, and keep confirmed stays on the same calendar as your other channels.',
		panel: {
			title: 'Chat and booking',
			rows: [
				{ primary: 'Guest message', secondary: 'Dates for 12 to 14', status: 'Request logged', highlight: true },
				{ primary: 'Calendar', secondary: 'Unit 2', status: 'Held' },
				{ primary: 'Reply', secondary: 'Check-in time', status: 'Sent' },
			],
			caption: 'Illustrative view. Guest names and dates are placeholders.',
		},
		problems: [
			'Booking requests and questions mixed in one chat list.',
			'Dates agreed in chat but not on the calendar.',
			'Answers waiting until someone checks the phone.',
		],
		steps: [
			{ title: 'Connect WhatsApp', body: 'Link the WhatsApp business number used for guest enquiries, where available for your account.' },
			{ title: 'Turn requests into bookings', body: 'Capture dates, unit and guest details and hold the stay on the calendar.' },
			{ title: 'Save common replies', body: 'Keep answers for check-in, directions and deposits ready to send.' },
			{ title: 'Hand over when needed', body: 'Pass a conversation to the owner when a question needs a decision.' },
		],
		features: [
			{
				title: 'Booking in chat',
				body: 'Turn a booking request in WhatsApp into a hold on the calendar, where the feature is enabled for your account.',
			},
			{
				title: 'AI replies to common questions',
				body: 'AI replies can answer common guest questions where enabled; confirm behaviour and limits during your demo.',
			},
			{
				title: 'Handover to the owner',
				body: 'Hand a conversation to a person when a question needs your call.',
			},
			{
				title: 'Saved replies',
				body: 'Keep answers for check-in, directions and deposits ready to send.',
			},
			{
				title: 'One calendar',
				body: 'Confirmed stays appear beside bookings from other channels.',
			},
		],
		scenario: {
			label: 'Example setup: homestay owner at work',
			heading: 'A message between meetings',
			paragraphs: [
				'A guest messages the homestay number asking for two nights next weekend. The owner sends the saved reply, captures the dates, and sees the unit held on the calendar before the guest pays.',
				'An hour later the guest asks whether a late checkout is possible. The owner picks that conversation up from the same thread and confirms the answer, without searching personal chats.',
			],
		},
		comparison: {
			heading: 'What changes for a homestay owner',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Requests',
					without: 'Dates in chat and a booking written down later.',
					withRoommah: 'Request details captured and dates held on one calendar.',
				},
				{
					topic: 'Replies',
					without: 'Typed from scratch for every guest.',
					withRoommah: 'Saved replies for common questions.',
				},
				{
					topic: 'Handover',
					without: 'The owner is the only one who can answer.',
					withRoommah: 'Conversations passed to the person who needs to decide.',
				},
			],
		},
		faqs: [
			{
				question: 'Can the AI take a booking?',
				answer:
					'AI replies can help with common questions where the feature is enabled, and booking steps depend on your setup. Confirm exactly what the assistant can do during your demo before relying on it.',
			},
			{
				question: 'What languages?',
				answer:
					'Languages depend on the chat tools and AI settings available for your account, so confirm the list during your demo. Check the replies you get in your main guest languages before launch.',
			},
			{
				question: 'What if it cannot answer?',
				answer:
					"The conversation should hand over to a person when a question is outside the assistant's scope. Decide who receives the handover and how quickly your team replies.",
			},
			{
				question: 'Do guests need a different number?',
				answer:
					'Guests message the WhatsApp number you connect to Roommah, where WhatsApp booking is available for your account. Confirm the number and setup during your demo.',
			},
		],
		alsoSee: [
			{ slug: 'homestay-management-system', label: 'Homestay management system for bookings and guests' },
			{ slug: 'homestay-self-check-in', label: 'Self check-in for homestays' },
			{ slug: 'homestay-booking-engine', label: 'Homestay booking engine for your website' },
			{ slug: 'airbnb-automated-messages', label: 'Airbnb automated messages for hosts' },
		],
	},
	'airbnb-automated-messages': {
		slug: 'airbnb-automated-messages',
		path: '/airbnb-automated-messages',
		audience: 'Airbnb',
		family: 'Messaging',
		seoTitle: 'Airbnb Automated Messages | Roommah',
		metaDescription:
			'Save replies for booking, check-in and checkout questions and send them from one Airbnb message inbox. Book a demo.',
		h1: 'Airbnb automated messages that sound like you',
		subhead:
			'Prepare answers for the questions every guest asks, so check-in details and review requests go out without retyping them.',
		panel: {
			title: 'Message plan',
			rows: [
				{ primary: 'After booking', secondary: 'Welcome note', status: 'Template ready' },
				{ primary: 'Before check-in', secondary: 'Arrival steps', status: 'Scheduled', highlight: true },
				{ primary: 'After checkout', secondary: 'Review request', status: 'Template ready' },
			],
			caption: 'Illustrative view. Triggers and timing are confirmed during your demo.',
		},
		problems: [
			'Writing the same welcome note every booking.',
			'Sending check-in steps late after a busy day.',
			'Forgetting the review request after checkout.',
		],
		steps: [
			{ title: 'Write your message templates', body: 'Draft the welcome, directions, house rules and follow-up messages once.' },
			{ title: 'Choose a trigger for each template', body: 'Tie each message to booking, check-in or checkout, where automated sending is enabled.' },
			{ title: 'Read the message as a guest', body: 'Check the wording and timing before switching a template on.' },
			{ title: 'Edit or pause any message', body: 'Turn a template off when your process changes and update it before turning it back on.' },
		],
		features: [
			{
				title: 'Triggers tied to booking, check-in and checkout',
				body: 'Choose when a message belongs in the stay, such as after booking, before arrival or after checkout.',
			},
			{
				title: 'Template library',
				body: 'Keep your welcome, directions, house rules and follow-up messages in one place.',
			},
			{
				title: 'Personalise the message',
				body: 'Add the guest name and unit details from the booking, where those fields are available in your setup.',
			},
			{
				title: 'Review requests',
				body: 'Prepare a review request for after checkout so the ask does not get forgotten.',
			},
			{
				title: 'Pause a message',
				body: 'Turn off or edit a template without starting over.',
			},
		],
		scenario: {
			label: 'Example setup: Airbnb host with three listings',
			heading: 'Arrival steps sent while the host is at work',
			paragraphs: [
				'On the day a guest arrives, the saved arrival message carries the address, parking and entry steps from the listing. The host edits one line when the gate code changes and pauses that template until the new code is active.',
				'After checkout, the review request template goes out at the time the host chose. The host does not type the same three messages for every booking.',
			],
		},
		comparison: {
			heading: 'What changes for an Airbnb host',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Arrival messages',
					without: 'Written and sent by hand each day.',
					withRoommah: 'Templates ready for booking, check-in and checkout where enabled.',
				},
				{
					topic: 'Consistency',
					without: 'Steps forgotten on busy days.',
					withRoommah: 'The same checked message goes to every guest.',
				},
				{
					topic: 'Reviews',
					without: 'Request remembered late or not at all.',
					withRoommah: 'A review request prepared for after checkout.',
				},
			],
		},
		faqs: [
			{
				question: 'Do automated messages break Airbnb rules?',
				answer:
					'Airbnb communication rules can change, so check its current policy before setting automated messages. Keep messages relevant to the stay and avoid steering active guests to other platforms.',
			},
			{
				question: 'Can I personalise them?',
				answer:
					'Templates can include details from the booking, where those fields are available in your setup. Read each message once to confirm the merged details look right.',
			},
			{
				question: 'How do I pause one?',
				answer:
					'Each template can be turned off or edited in your Roommah setup. Pause a template before changing your check-in process or house rules.',
			},
			{
				question: 'When do messages send?',
				answer:
					'Timing follows the triggers and delays you choose for each template, where automated sending is enabled for your account. Confirm the available triggers during your demo.',
			},
		],
		alsoSee: [
			{ slug: 'airbnb-management-software', label: 'Airbnb management software for listings and messages' },
			{ slug: 'airbnb-self-check-in', label: 'Airbnb self check-in for arrival steps' },
			{ slug: 'airbnb-direct-booking-website', label: 'Direct booking website for Airbnb hosts' },
			{ slug: 'airbnb-channel-manager', label: 'Airbnb channel manager for your calendar' },
		],
	},
	'vacation-rental-guest-messaging': {
		slug: 'vacation-rental-guest-messaging',
		path: '/vacation-rental-guest-messaging',
		audience: 'Vacation rental',
		family: 'Messaging',
		seoTitle: 'Vacation Rental Guest Messaging Software | Roommah',
		metaDescription:
			'Bring guest messages from your channels into one shared inbox with saved replies and team access. Book a demo.',
		h1: 'Vacation rental guest messaging software for busy teams',
		subhead: 'Read every guest conversation in one shared inbox, with saved replies and AI drafts where enabled.',
		panel: {
			title: 'Shared inbox',
			rows: [
				{ primary: 'Unit 12', secondary: 'Question', status: 'Assigned to staff', highlight: true },
				{ primary: 'Unit 18', secondary: 'Check-in details', status: 'Template sent' },
				{ primary: 'Unit 21', secondary: 'Complaint', status: 'Needs manager' },
			],
			caption: 'Illustrative view. Units and assignments are placeholders.',
		},
		problems: [
			'Messages split across channels and staff phones.',
			'Different team members giving different answers.',
			'Guests repeating details on every channel.',
		],
		steps: [
			{ title: 'Connect the channels you use', body: 'Bring conversations from supported channels into one inbox, with the live options confirmed in your demo.' },
			{ title: 'Route conversations to the team', body: 'Assign threads and leave notes so the next shift knows what happened.' },
			{ title: 'Use saved replies and AI drafts', body: 'Keep approved answers ready, and let AI draft common replies where enabled.' },
			{ title: 'Review before sending', body: 'A person checks the reply, especially for complaints or money questions.' },
		],
		features: [
			{
				title: 'Unified inbox across channels',
				body: 'Conversations from supported channels land in one inbox, with channel options confirmed during your demo.',
			},
			{
				title: 'AI drafts and replies',
				body: 'AI can draft answers to common questions where enabled; staff review before sending.',
			},
			{
				title: 'Multilingual support',
				body: 'Ask about the languages available for AI replies and templates during your demo.',
			},
			{
				title: 'Shared conversations',
				body: 'Assign a thread or leave notes for the next team member so context is not lost.',
			},
			{
				title: 'Saved replies',
				body: 'Keep approved answers for check-in, arrival and house rules ready to send.',
			},
		],
		scenario: {
			label: 'Example setup: 25-unit operator with shift coverage',
			heading: 'Shift change without losing the thread',
			paragraphs: [
				'A guest in Unit 12 asks about parking while a second guest in Unit 18 needs the door instructions again. Both conversations wait in one inbox, with the first assigned to the morning staff member and the second answered from a saved reply.',
				'An hour later a complaint arrives for Unit 21. The AI draft is ignored and the thread is escalated to the manager with a note, so the guest gets a considered reply from a person.',
			],
		},
		comparison: {
			heading: 'What changes for a property team',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Inbox',
					without: 'Messages on several platforms and personal phones.',
					withRoommah: 'Supported channels feed one shared inbox.',
				},
				{
					topic: 'Handovers',
					without: 'The next shift asks what was promised.',
					withRoommah: 'Threads and notes stay with the guest record.',
				},
				{
					topic: 'Replies',
					without: 'Each person wording answers differently.',
					withRoommah: 'Saved answers and reviewed AI drafts.',
				},
			],
		},
		faqs: [
			{
				question: 'How many channels feed the inbox?',
				answer:
					'The channels that can feed the inbox depend on your listings and markets, and the live list is confirmed during your demo. Start with the channels you use most.',
			},
			{
				question: 'Can staff share conversations?',
				answer:
					'Team members can work from the same conversation so a shift change does not lose context, where shared inbox roles are enabled. Set who can assign, reply and close threads during setup.',
			},
			{
				question: 'Are replies automatic?',
				answer:
					"AI can help draft replies where the feature is enabled, and staff decide what gets sent. Review the assistant's tone and limits before turning it on for guests.",
			},
			{
				question: 'Is there a message history?',
				answer:
					'Conversations stay attached to the booking and guest record so your team can look back at what was promised. Confirm retention and export options during your demo.',
			},
		],
		alsoSee: [
			{ slug: 'vacation-rental-software', label: 'Vacation rental software for the whole portfolio' },
			{ slug: 'vacation-rental-property-management-software', label: 'Property management software for vacation rental companies' },
			{ slug: 'vacation-rental-self-check-in', label: 'Self check-in software for vacation rental portfolios' },
			{ slug: 'homestay-whatsapp-booking', label: 'WhatsApp booking for homestays' },
		],
	},
	'homestay-management-company-software': {
		slug: 'homestay-management-company-software',
		path: '/homestay-management-company-software',
		audience: 'Homestay',
		family: 'Property manager',
		seoTitle: 'Homestay Management Company Software | Roommah',
		metaDescription:
			'Software for homestay management companies with revenue splits, owner statements and per-owner calendars. Book a demo.',
		h1: 'Homestay management company software for shared portfolios',
		subhead:
			'Run units for several owners with clear revenue splits, monthly owner statements and a calendar view each owner can follow.',
		panel: {
			title: 'Owner view',
			rows: [
				{ primary: 'Owner A', secondary: 'Statement', status: 'Ready to review', highlight: true },
				{ primary: 'Unit 8', secondary: 'Payout share', status: 'Calculated' },
				{ primary: 'Owner B', secondary: 'Question', status: 'Open' },
			],
			caption: 'Illustrative view. Owners, units and amounts are placeholders.',
		},
		problems: [
			'Profit sharing calculated by hand each month.',
			'Owners asking for updates you have to assemble.',
			'Expenses and revenue spread across spreadsheets.',
		],
		steps: [
			{ title: 'Add owners and units', body: 'Record which units belong to which owner and how the management company is involved.' },
			{ title: 'Set revenue split rules', body: 'Enter the share arrangement agreed with each owner, where split rules are configured for your setup.' },
			{ title: 'Record income and expenses', body: 'Keep booking income and agreed costs attached to the right unit or owner.' },
			{ title: 'Share monthly statements', body: 'Prepare an owner statement for review before it goes out.' },
		],
		features: [
			{
				title: 'Revenue split with unit owners',
				body: 'Apply the share rules you agree with each owner, where split rules are configured for your setup.',
			},
			{
				title: 'Monthly owner statements',
				body: 'Prepare a statement by owner with bookings, income and agreed costs.',
			},
			{
				title: 'Per-owner calendars',
				body: 'Give each owner a view of the units they own, where owner access is enabled.',
			},
			{
				title: 'Expense allocation',
				body: 'Record agreed costs against the right unit or owner before statements go out.',
			},
			{
				title: 'Owner questions in one place',
				body: 'Keep owner queries attached to the statement or unit they ask about.',
			},
		],
		scenario: {
			label: 'Example setup: management company with 18 units and five owners',
			heading: 'Month end with five different split rules',
			paragraphs: [
				'The management company runs 18 homestay units for five owners, each with a different share arrangement. Income and agreed costs are recorded against each unit during the month, so month end starts with statements ready to check rather than a blank sheet.',
				'One owner asks why a repair appears on the statement. The team opens the statement and the expense attached to the unit, answers the question, and keeps the note with the record for next month.',
			],
		},
		comparison: {
			heading: 'What changes for a management company',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Revenue splits',
					without: 'Calculated by hand in a separate sheet.',
					withRoommah: 'Share rules attached to each owner and unit, where configured.',
				},
				{
					topic: 'Owner updates',
					without: 'Assembled from several sources when asked.',
					withRoommah: 'Monthly statements and per-owner calendars in one place.',
				},
				{
					topic: 'Expenses',
					without: 'Mixed costs with no clear owner.',
					withRoommah: 'Costs allocated before statements go out.',
				},
			],
		},
		faqs: [
			{
				question: 'How is profit sharing calculated?',
				answer:
					'The split follows the rules you agree with each owner and enter in your setup, and the team confirms the available models during your demo. Check one statement by hand before you send the first batch.',
			},
			{
				question: 'Can owners log in?',
				answer:
					'Owner access depends on the roles enabled for your account, so confirm what owners can see during your demo. You can start by sharing statements and per-owner calendars.',
			},
			{
				question: 'How are expenses allocated?',
				answer:
					'Expenses can be recorded against the unit or owner they belong to, where that allocation is configured. Agree the cost categories with owners before month end.',
			},
			{
				question: 'What if an owner has several units?',
				answer:
					'Each unit can belong to its owner while the statement rolls up everything that owner holds. Review one owner with multiple units during setup to confirm the totals.',
			},
		],
		alsoSee: [
			{ slug: 'homestay-management-system', label: 'Homestay management system for bookings and guests' },
			{ slug: 'homestay-channel-manager', label: 'Homestay channel manager for your listings' },
			{ slug: 'airbnb-co-host-software', label: 'Airbnb co-host software for managing listings' },
			{ slug: 'vacation-rental-property-management-software', label: 'Property management software for vacation rental companies' },
		],
	},
	'airbnb-co-host-software': {
		slug: 'airbnb-co-host-software',
		path: '/airbnb-co-host-software',
		audience: 'Airbnb',
		family: 'Property manager',
		seoTitle: 'Airbnb Co-Host Software | Roommah',
		metaDescription:
			"Software for co-hosts managing other owners' Airbnb listings with roles, calendars and payout records. Book a demo.",
		h1: "Airbnb co-host software for managing other owners' listings",
		subhead:
			'Keep the listings you manage for different owners in one dashboard, with clear roles and a record of what each owner is owed.',
		panel: {
			title: 'Managed listings',
			rows: [
				{ primary: 'Owner A', secondary: 'Listing 1', status: 'You manage', highlight: true },
				{ primary: 'Owner B', secondary: 'Listing 2', status: 'Cleaner assigned' },
				{ primary: 'Payout summary', secondary: 'This month', status: 'Ready' },
			],
			caption: 'Illustrative view. Owners, listings and amounts are placeholders.',
		},
		problems: [
			'Logging into different owners accounts all day.',
			'Cleaning and guest messages mixed across owners.',
			'Payouts and fees tracked in notes.',
		],
		steps: [
			{ title: 'Add owners and listings', body: 'Record which owner each listing belongs to and what you manage for them.' },
			{ title: 'Set your permissions', body: 'Confirm what the co-host role can see and change during setup.' },
			{ title: 'Organise tasks and messages', body: 'Keep cleaning, arrivals and guest conversations tied to the right listing.' },
			{ title: 'Record payouts and fees', body: 'Keep a record of the agreed payout or management fee for each owner.' },
		],
		features: [
			{
				title: 'Co-host permissions and access',
				body: 'Set what a co-host can see and change, where role permissions are configured.',
			},
			{
				title: 'One dashboard across owners',
				body: 'See arrivals, messages and tasks for every listing you manage.',
			},
			{
				title: 'Handling payouts',
				body: 'Keep a record of the payout or fee arrangement for each owner, where that field is configured.',
			},
			{
				title: 'Shared guest messages',
				body: 'Answer guests from the listing they booked, with the conversation attached to that booking.',
			},
			{
				title: 'Task coordination',
				body: 'Assign cleaning and arrival tasks to the people helping you run each listing.',
			},
		],
		scenario: {
			label: 'Example setup: co-host managing eight listings for three owners',
			heading: 'Three owners, one morning check',
			paragraphs: [
				'A co-host opens one dashboard and sees two arrivals, one cleaner waiting for a checkout time and a guest question for a listing owned by someone else. Each item stays attached to its listing and owner, so nothing crosses over.',
				'At month end the co-host checks the payout record for each owner against the agreed arrangement before sending statements. No one has to log into three different accounts to piece the month together.',
			],
		},
		comparison: {
			heading: 'What changes for a co-host',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Listings',
					without: 'A separate account and login per owner.',
					withRoommah: 'Managed listings grouped by owner in one dashboard.',
				},
				{
					topic: 'Tasks and messages',
					without: 'Spread across personal chats for each owner.',
					withRoommah: 'Attached to the listing and booking they belong to.',
				},
				{
					topic: 'Payouts',
					without: 'Remembered from notes and messages.',
					withRoommah: 'A record per owner where configured.',
				},
			],
		},
		faqs: [
			{
				question: "Can I manage listings on owners' accounts?",
				answer:
					'Roommah is designed to organise the listings you are authorised to manage, and the team confirms the access model during your demo. Agree permissions with each owner before connecting their listings.',
			},
			{
				question: 'How do payouts reach me?',
				answer:
					'Payouts and fees are arranged between you and each owner; Roommah can keep a record of the agreed amount, where that field is configured. Confirm what payout records your setup needs during your demo.',
			},
			{
				question: 'Who owns the guest list?',
				answer:
					'Agree with each owner who can export or keep guest details before you start. Keep owner data separate and only share what your arrangement allows.',
			},
			{
				question: 'Can owners see their listing?',
				answer:
					'Owner access depends on the roles available for your account, and the team can show the options during your demo. Some co-hosts start with shared reports and add logins later.',
			},
		],
		alsoSee: [
			{ slug: 'airbnb-management-software', label: 'Airbnb management software for listings and guests' },
			{ slug: 'homestay-management-company-software', label: 'Homestay management company software' },
			{ slug: 'airbnb-channel-manager', label: 'Airbnb channel manager for your calendar' },
			{ slug: 'airbnb-automated-messages', label: 'Airbnb automated messages for hosts' },
		],
	},
	'vacation-rental-property-management-software': {
		slug: 'vacation-rental-property-management-software',
		path: '/vacation-rental-property-management-software',
		audience: 'Vacation rental',
		family: 'Property manager',
		seoTitle: 'Vacation Rental Property Management Software | Roommah',
		metaDescription:
			'Property management software for vacation rental companies with owner portals, team roles and portfolio reporting. Book a demo.',
		h1: 'Vacation rental property management software for growing teams',
		subhead:
			'Run a portfolio for multiple owners with clear team roles, live booking views and owner reporting that does not need a spreadsheet.',
		panel: {
			title: 'Portfolio',
			rows: [
				{ primary: 'Owner portal', secondary: 'Owner A', status: 'Report shared', highlight: true },
				{ primary: 'Team roles', secondary: 'Arrivals desk', status: '3 active' },
				{ primary: 'Unit 14', secondary: 'Maintenance', status: 'Open task' },
			],
			caption: 'Illustrative view. Owners, units and tasks are placeholders.',
		},
		problems: [
			'Owners waiting for month-end updates.',
			'Team responsibilities tracked in chat.',
			'Portfolio performance hard to see by property.',
		],
		steps: [
			{ title: 'Set up properties and owners', body: 'Record which units belong to which owner and what your company manages.' },
			{ title: 'Assign team roles', body: 'Give each person the access they need for arrivals, cleaning or management.' },
			{ title: 'Connect bookings and operations', body: 'Keep reservations, guest conversations and tasks attached to each unit.' },
			{ title: 'Open owner portal and reports', body: 'Share the reporting view each owner needs, where portal access is enabled.' },
		],
		features: [
			{
				title: 'Owner portal and reporting',
				body: 'Give owners a view of bookings and reports for the units they own, where portal access is enabled.',
			},
			{
				title: 'Team roles',
				body: 'Give each person the access they need for arrivals, cleaning or management.',
			},
			{
				title: 'Portfolio performance view',
				body: 'See bookings and income by property in one report.',
			},
			{
				title: 'Task tracking',
				body: 'Keep maintenance and cleaning tasks attached to the unit.',
			},
			{
				title: 'Shared guest conversations',
				body: 'Keep guest questions attached to the booking so any team member can pick them up.',
			},
		],
		scenario: {
			label: 'Example setup: property management company with 40 units and six owners',
			heading: 'One owner question, answered without a spreadsheet',
			paragraphs: [
				'An owner asks how their four units performed this month. The team opens the owner view, checks bookings and income by property, and shares the report from the same system the operations team uses every day.',
				'A maintenance task on one of the units is already attached to the property and visible to the team. The guest conversation about the repair stays in the booking thread, so the next shift knows it was handled.',
			],
		},
		comparison: {
			heading: 'What changes for a property management company',
			intro: 'A workflow comparison, not a time or savings claim.',
			rows: [
				{
					topic: 'Owner reporting',
					without: 'Updates assembled by hand when an owner asks.',
					withRoommah: 'Reports by property and owner in one view.',
				},
				{
					topic: 'Team roles',
					without: 'Every person sees everything or shares a login.',
					withRoommah: 'Roles limit access to what each person needs.',
				},
				{
					topic: 'Operations',
					without: 'Tasks and guest notes in separate chats.',
					withRoommah: 'Tasks and conversations attached to the property.',
				},
			],
		},
		faqs: [
			{
				question: 'Can owners see live bookings?',
				answer:
					'Owner portal access depends on the roles configured for your account, so the team will confirm the view during your demo. You can choose what each owner sees before sharing a login.',
			},
			{
				question: 'How do I report by property?',
				answer:
					'Reports can be filtered by property and owner so each statement shows the units it covers. Check the report layout with one owner during setup.',
			},
			{
				question: 'Can staff have different access?',
				answer:
					'Team roles let you limit who can see owner reports, guest details or operations tasks, where role settings are available. Map your team jobs before inviting them.',
			},
			{
				question: 'Do you migrate our existing portfolio?',
				answer:
					'You can set up properties, owners and channel mappings in Roommah, and the team can outline the process during your demo. Plan the move for a quieter period so calendars are checked first.',
			},
		],
		alsoSee: [
			{ slug: 'vacation-rental-software', label: 'Vacation rental software for the whole portfolio' },
			{ slug: 'vacation-rental-channel-manager', label: 'Vacation rental channel manager for distribution' },
			{ slug: 'vacation-rental-guest-messaging', label: 'Guest messaging software for vacation rental teams' },
			{ slug: 'homestay-management-company-software', label: 'Homestay management company software' },
		],
	},
};

export const productList = Object.values(products);

export function faqPageJsonLd(faqs: Faq[]) {
	return {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map((faq) => ({
			'@type': 'Question',
			name: faq.question,
			acceptedAnswer: {
				'@type': 'Answer',
				text: faq.answer,
			},
		})),
	};
}
