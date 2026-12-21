import type { ProductSlug } from './products';

export type RentalSlug = Extract<ProductSlug, `vacation-rental-${string}`>;

type RentalGuide = {
	id: 'portfolio' | 'channels' | 'website' | 'checkin' | 'locks' | 'messaging' | 'operations';
	label: string;
	focus: string;
	setup: string;
	intro: string;
	title: string;
	chapters: [string, number[]][];
};

export const rentalGuides = {
	'vacation-rental-software': {
		id: 'portfolio',
		focus: '69% 52%',
		label: 'For property managers',
		setup: 'Setting up your team',
		intro: 'Start with one property. Connect its booking channels, decide who handles guest requests and choose which owner receives the monthly report.',
		title: 'From reservation to report',
		chapters: [['Reservations', [0, 1]], ['Guest stays', [2, 3]], ['Owner reporting', [4, 5]]],
	},
	'vacation-rental-channel-manager': {
		id: 'channels',
		focus: '75% center',
		label: 'Distribution',
		setup: 'Connect your listings',
		intro: 'A villa can have a different name on each site. Match those listings to one property before setting the rate and stay rules for each channel.',
		title: 'One property across several channels',
		chapters: [['Availability', [0, 1]], ['Rates and rules', [2, 4]], ['Bulk changes', [3]]],
	},
	'vacation-rental-website-builder': {
		id: 'website',
		focus: '67% center',
		label: 'Direct bookings',
		setup: 'Build your own site',
		intro: 'Give returning guests a familiar place to find your properties, compare dates and book directly with your team.',
		title: 'From first look to confirmed stay',
		chapters: [['Your brand', [0, 3]], ['Property search', [2, 4]], ['Reservations', [1]]],
	},
	'vacation-rental-self-check-in': {
		id: 'checkin',
		focus: '91% center',
		label: 'Guest arrivals',
		setup: 'Prepare for arrival',
		intro: 'The parking space, building entrance and key pickup can change from one unit to the next. Put the right directions in each guest’s hands before they travel.',
		title: 'A guide for every front door',
		chapters: [['Before the trip', [0, 3]], ['At the door', [1, 2]], ['Guest support', [4]]],
	},
	'vacation-rental-smart-lock': {
		id: 'locks',
		focus: '81% center',
		label: 'Property access',
		setup: 'Plan who gets in',
		intro: 'Start with the lock on each door. Confirm which models support scheduled access and event history before building the team’s routine around them.',
		title: 'From installation to daily access',
		chapters: [['Compatibility', [0, 4]], ['Entry rules', [1, 3]], ['Staff access', [2]]],
	},
	'vacation-rental-guest-messaging': {
		id: 'messaging',
		focus: '79% center',
		label: 'Guest communication',
		setup: 'Set up the shared inbox',
		intro: 'A guest might message in the morning and reply after the next shift starts. Give both teams the booking details and the conversation so the guest only has to ask once.',
		title: 'Every conversation has a next step',
		chapters: [['Team handover', [0, 3]], ['Personal replies', [1, 4]], ['Guest languages', [2]]],
	},
	'vacation-rental-property-management-software': {
		id: 'operations',
		focus: '76% center',
		label: 'Portfolio operations',
		setup: 'Organise your portfolio',
		intro: 'Map each property to its owner and the team looking after it. The same booking records that guide the morning shift can then inform the monthly report.',
		title: 'Property operations in practice',
		chapters: [['Owner reporting', [0, 2]], ['Daily operations', [1, 3]], ['Guest requests', [4]]],
	},
} satisfies Record<RentalSlug, RentalGuide>;

export type RentalView = RentalGuide['id'];

export const channelUnits = [
	{ name: 'Cliff Villa', unit: 7, calendar: 'AA..BBD', rate: '+15% on channel A', minimum: 2 },
	{ name: 'Garden House', unit: 9, calendar: '.DDD.CC', rate: 'Base rate', minimum: 2 },
	{ name: 'Seaside Loft', unit: 14, calendar: 'CC.AAA.', rate: '+10% on channel B', minimum: 3 },
	{ name: 'Hilltop Suite', unit: 22, calendar: '..BBBB.', rate: 'Base rate', minimum: 2 },
];

export const siteViews = [
	{ name: 'Home page', label: 'Discover', title: 'Stay by the sea', detail: 'Explore 25 holiday homes, from beachfront suites to hilltop villas.', note: 'Bay House Collection' },
	{ name: 'Search results', label: 'Compare', title: 'Two homes available', detail: 'Bay House · 2 bedrooms · Pool', note: 'Ocean Suite · 1 bedroom · Sea view' },
	{ name: 'Bay House', label: 'Choose', title: 'Bay House', detail: 'Two bedrooms, a private pool and a short walk to the beach.', note: '2 guests · 3 nights' },
	{ name: 'Confirmation', label: 'Book', title: 'Your stay is confirmed', detail: 'Bay House · 12–15 June · 2 guests', note: 'These nights are now held on the shared calendar.' },
];

export const arrivals = [
	{ name: 'Garden Suites', unit: 12, time: '2 pm', guide: 'Opened', entry: 'Enter through the garden gate. The lift is beside reception.', next: 'Check-in confirmed' },
	{ name: 'Harbour Lofts', unit: 18, time: '4 pm', guide: 'Sent', entry: 'Park in bay 18 and use the lobby entrance facing the marina.', next: 'Awaiting arrival' },
	{ name: 'Bay Villas', unit: 21, time: '5 pm', guide: 'Opened', entry: 'Follow the lanterns to the second villa on the right.', next: 'Cleaning complete' },
	{ name: 'Harbour Lofts', unit: 18, time: 'After midnight', guide: 'Night entry sent', entry: 'After reception closes, use the night entrance beside the main lobby.', next: 'Morning team to follow up' },
];

export const access = [
	{ name: 'Cleaning starts', time: '9 am', unit: 7, start: 9, end: 11, event: 'Cleaner access', note: 'The cleaner’s own access window opens after checkout.' },
	{ name: 'Battery alert', time: '10 am', unit: 12, start: 10, end: 11, event: 'Maintenance visit', note: 'Replace the batteries before the afternoon arrival.' },
	{ name: 'Next changeover', time: 'Noon', unit: 18, start: 12, end: 14, event: 'Cleaner access', note: 'A separate staff window opens for this building.' },
	{ name: 'Guest check-in', time: '3 pm', unit: 18, start: 15, end: 18, event: 'Guest access', note: 'The staff window has ended. Guest access continues until checkout.' },
];

export const messages = [
	{ name: 'Parking question', time: '8:15 am', unit: 12, guest: 'Is there a space for our car?', response: 'Yes, bay 12 is yours. Take the first left after the gate.', by: 'Morning team' },
	{ name: 'Entry directions', time: '9:05 am', unit: 18, guest: 'Could you resend the door instructions?', response: 'The guest entrance faces the marina. I’ve sent your guide again.', by: 'Saved reply' },
	{ name: 'Noise complaint', time: '10:05 am', unit: 21, guest: 'The work upstairs is still going on. Can someone help?', response: 'Please call the guest and check with the building manager before replying.', by: 'Internal note · Manager assigned' },
	{ name: 'Manager follow-up', time: '10:20 am', unit: 21, guest: 'Can you let us know when the work will stop?', response: 'I spoke with the building manager. The crew will finish at 11. I’ll call you then to check in.', by: 'Manager reply' },
];

export const report = [
	{ name: 'Marina Loft', unit: 11, stays: 8, nights: 23, income: 3680, note: 'All payments recorded' },
	{ name: 'Garden Suite', unit: 12, stays: 7, nights: 21, income: 3150, note: 'Guest follow-up complete' },
	{ name: 'Harbour View', unit: 13, stays: 6, nights: 18, income: 3240, note: 'Departure checks complete' },
	{ name: 'Courtyard Flat', unit: 14, stays: 5, nights: 16, income: 2400, note: 'Maintenance visit scheduled' },
];
