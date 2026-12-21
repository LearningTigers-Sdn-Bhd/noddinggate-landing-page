import type { ProductSlug } from './products';

export type HomestaySlug = Extract<ProductSlug, `homestay-${string}`>;

export type Example = {
	label: string;
	icon: 'unit' | 'calendar' | 'chat' | 'card' | 'link' | 'list' | 'lock' | 'person' | 'share';
	title: string;
	visual: 'reply' | `/homestay/${string}.webp` | 'message' | 'split' | 'lock' | 'channels' | { month: 'September' | 'December'; start: number };
	rows: [string, string][];
	note: string;
};

type Guide = {
	title: string;
	intro?: string;
	features: string;
	photo: string;
	unitPhotos: (string | null)[];
	screens?: [Example, Example, Example, Example];
};

export const guides: Record<HomestaySlug, Guide> = {
	'homestay-management-system': {
		title: 'Follow a stay from your phone',
		features: 'Inside a booking',
		photo: '/homestay/system-feature.webp',
		unitPhotos: ['/homestay/terrace.webp', '/homestay/pool.webp', '/homestay/timber.webp'],
	},
	'homestay-channel-manager': {
		title: 'One weekend, two listings',
		intro: 'A guest books your terrace suite on one site. Follow the same dates across both listings and check which nights are still open.',
		features: 'Across your channels',
		photo: '/homestay/channel-feature.webp',
		unitPhotos: ['/homestay/listing.webp', '/homestay/deck.webp', '/homestay/guest-room.webp'],
		screens: [
			{ label: 'Channels', icon: 'link', title: 'Listing connections', visual: 'channels',
				rows: [['Channel A', 'Connected'], ['Channel B', 'In review'], ['Property', 'Terrace suite']], note: 'Confirm supported channels and update timing during setup.' },
			{ label: 'Units', icon: 'unit', title: 'Terrace suite', visual: '/homestay/studio.webp',
				rows: [['Roommah', 'Unit 1'], ['Channel A', 'Terrace suite'], ['Channel B', 'Garden terrace']], note: 'Both listing names refer to the same unit.' },
			{ label: 'Rates', icon: 'card', title: 'Weekend rates', visual: { month: 'December', start: 18 },
				rows: [['Nightly rate', 'RM 320'], ['Minimum stay', '2 nights'], ['Applies to', 'Unit 1']], note: 'Review the rate and stay rules for each channel.' },
			{ label: 'Calendar', icon: 'calendar', title: 'Unit 1 · December', visual: { month: 'December', start: 18 },
				rows: [['18–20 Dec', 'Channel A'], ['20–22 Dec', 'Available'], ['Next arrival', 'Fri, 18 Dec']], note: 'Check the booking source before accepting another request.' },
		],
	},
	'homestay-booking-engine': {
		title: 'From enquiry to reservation',
		intro: 'A guest finds your homestay after midnight. See how they can check dates, enter their details and review the deposit before you wake up.',
		features: 'Your direct booking page',
		photo: '/homestay/booking-feature.webp',
		unitPhotos: ['/homestay/beach-entry.webp'],
		screens: [
			{ label: 'Page', icon: 'unit', title: 'Terrace suite', visual: '/homestay/beach-suite.webp',
				rows: [['Sleeps', '2 guests'], ['Bedrooms', '1'], ['Check-in', '3 pm']], note: 'Show guests the essentials on your booking page.' },
			{ label: 'Dates', icon: 'calendar', title: 'Choose a stay', visual: { month: 'December', start: 24 },
				rows: [['Check-in', '24 Dec'], ['Check-out', '26 Dec'], ['Terrace suite', 'Available']], note: 'Two nights for two guests.' },
			{ label: 'Deposit', icon: 'card', title: 'Review your stay', visual: '/homestay/balcony.webp',
				rows: [['2 nights', 'RM 640'], ['Deposit', 'RM 200'], ['Balance', 'RM 440']], note: 'Payment options depend on your setup.' },
			{ label: 'Share', icon: 'share', title: 'Booking enquiry', visual: 'reply',
				rows: [['Guest', 'Maya Tan'], ['Dates', '24–26 Dec'], ['Deposit', 'Pending']], note: 'Hi Maya, here’s the booking page for your two nights at the terrace suite.' },
		],
	},
	'homestay-self-check-in': {
		title: 'Ready for a late arrival',
		intro: 'Maya lands at midnight. Prepare her registration, parking directions and entry instructions while she’s still on the way.',
		features: 'Before guests arrive',
		photo: '/homestay/arrival-feature.webp',
		unitPhotos: ['/homestay/night-door.webp', '/homestay/lounge.webp', '/homestay/city-bedroom.webp'],
		screens: [
			{ label: 'Guide', icon: 'unit', title: 'Arrival guide', visual: '/homestay/gate.webp',
				rows: [['Parking', 'Bay 12'], ['Entrance', 'Courtyard gate'], ['Unit', 'Terrace suite']], note: 'Keep the gate directions with the unit.' },
			{ label: 'Guests', icon: 'person', title: 'Guest registration', visual: '/homestay/lamp.webp',
				rows: [['Lead guest', 'Maya Tan'], ['Party size', '2 adults'], ['Details', 'Received']], note: 'Check the registration requirements for your property.' },
			{ label: 'Inbox', icon: 'chat', title: 'Getting here', visual: 'reply',
				rows: [['Guest', 'Maya Tan'], ['Arrival', 'After midnight'], ['Instructions', 'Sent']], note: 'Hi Maya, park in bay 12 and follow the path to the courtyard gate. Your suite is on the left.' },
			{ label: 'Arrivals', icon: 'list', title: 'Tonight’s arrivals', visual: '/homestay/lobby.webp',
				rows: [['Unit 1', 'Checked in'], ['Unit 2', 'Due at 9 pm'], ['Terrace suite', 'After midnight']], note: 'Maya has the directions for her late arrival.' },
		],
	},
	'homestay-smart-lock': {
		title: 'A code for each stay',
		intro: 'Give a guest access for the weekend and a cleaner access on Monday. Start by checking which schedules your lock supports.',
		features: 'Access at changeover',
		photo: '/homestay/lock-feature.webp',
		unitPhotos: ['/homestay/walnut.webp', '/homestay/hallway.webp', '/homestay/front.webp'],
		screens: [
			{ label: 'Setup', icon: 'list', title: 'Compatibility', visual: 'lock',
				rows: [['Door', 'Main entrance'], ['Lock model', 'To confirm'], ['Scheduling', 'To confirm']], note: 'Check model support before purchasing a lock.' },
			{ label: 'Doors', icon: 'unit', title: 'Main entrance', visual: '/homestay/garden.webp',
				rows: [['Property', 'Terrace suite'], ['Unit', '01'], ['Door', 'Front door']], note: 'Match each supported lock to the right unit.' },
			{ label: 'Guests', icon: 'lock', title: 'Guest access', visual: 'lock',
				rows: [['Guest', 'Maya Tan'], ['Starts', 'Fri · 3 pm'], ['Ends', 'Mon · 11 am']], note: 'Example schedule for a compatible lock.' },
			{ label: 'Team', icon: 'person', title: 'Cleaner access', visual: 'lock',
				rows: [['Role', 'Housekeeping'], ['Starts', 'Mon · 11 am'], ['Ends', 'Mon · 2 pm']], note: 'A separate window for the changeover.' },
		],
	},
	'homestay-whatsapp-booking': {
		title: 'From chat to calendar',
		intro: 'A guest asks for two nights while you’re in a meeting. Follow the request from the first message to a calendar hold. Confirm availability for your account in a demo.',
		features: 'Inside the conversation',
		photo: '/homestay/chat-feature.webp',
		unitPhotos: [],
		screens: [
			{ label: 'Inbox', icon: 'chat', title: 'New enquiry', visual: 'message',
				rows: [['Guest', 'Maya Tan'], ['Channel', 'WhatsApp'], ['Status', 'New request']], note: 'Hi, is the terrace suite free for two people from 12 to 14 September?' },
			{ label: 'Dates', icon: 'calendar', title: 'Booking request', visual: { month: 'September', start: 12 },
				rows: [['Terrace suite', 'Unit 2'], ['Guests', '2 adults'], ['12–14 Sep', 'Held']], note: 'The dates are held while Maya confirms her stay.' },
			{ label: 'Replies', icon: 'list', title: 'Saved reply', visual: 'reply',
				rows: [['Topic', 'Check-in'], ['Unit', 'Terrace suite'], ['Reply', 'Ready to send']], note: 'Check-in starts at 3 pm. Use the courtyard gate and follow the path to your left.' },
			{ label: 'Owner', icon: 'person', title: 'Owner review', visual: 'message',
				rows: [['Guest', 'Maya Tan'], ['Topic', 'Early arrival'], ['Assigned to', 'Owner']], note: 'Our train arrives at noon. Could we check in a little earlier?' },
		],
	},
	'homestay-management-company-software': {
		title: 'One unit at month end',
		intro: 'Trace one unit’s income from the booking record to the owner’s statement. See how a cleaning expense and the agreed split affect the final amount.',
		features: 'Working with owners',
		photo: '/homestay/owners-feature.webp',
		unitPhotos: [null, '/homestay/city.webp'],
		screens: [
			{ label: 'Owners', icon: 'person', title: 'Owner portfolio', visual: '/homestay/portfolio.webp',
				rows: [['Owner', 'Owner A'], ['Unit 8', 'City apartment'], ['Period', 'September']], note: 'Keep each unit with its owner’s records.' },
			{ label: 'Split', icon: 'card', title: 'Unit 8 · Agreement', visual: 'split',
				rows: [['Owner A', '80%'], ['Management', '20%'], ['Basis', 'Net income']], note: 'Example agreement after cleaning expenses.' },
			{ label: 'Ledger', icon: 'list', title: 'September ledger', visual: '/homestay/ledger.webp',
				rows: [['Stay income', 'RM 3,200'], ['Cleaning', '− RM 200'], ['Net income', 'RM 3,000']], note: 'Unit 8 · September expenses included.' },
			{ label: 'Report', icon: 'share', title: 'Owner statement', visual: 'split',
				rows: [['Net income', 'RM 3,000'], ['Management', 'RM 600'], ['Owner A', 'RM 2,400']], note: 'September · Ready for owner review.' },
		],
	},
};
