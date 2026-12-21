import type { ProductSlug } from './products';

export type AirbnbTool = {
	id: 'channel' | 'direct' | 'arrival' | 'lock' | 'messages' | 'cohost';
	label: string;
	title: string;
	intro: string;
	name: string;
	stages: { tab: string; status: string; details: [string, string, string] }[];
	previews: [string, string][];
	threads: { guest: string; subject: string; message: string; reply: string }[];
};

export const airbnbTools: Partial<Record<ProductSlug, AirbnbTool>> = {
	'airbnb-channel-manager': {
		id: 'channel',
		label: "Channel manager",
		title: "Keep calendars in step",
		intro: "See how a weekend booked on Airbnb affects the same dates on your direct site. Check each connection and its update timing during setup.",
		name: "Skyline Studio",
		stages: [
			{ tab: 'Airbnb', status: "Airbnb · Calendar linked", details: ["Airbnb","Skyline Studio","Calendar linked"] },
			{ tab: 'Sites', status: "Direct page · Check availability", details: ["Direct page","Skyline Studio","Dates shared"] },
			{ tab: 'Rates', status: "Minimum stay · 2 nights", details: ["Nightly rate","RM 320","Two-night minimum"] },
			{ tab: 'Calendar', status: "20–22 Dec · Reserved", details: ["20–22 Dec","Airbnb","22–24 Dec · Direct"] },
		],
		previews: [
			["20–22 Dec","Airbnb booking"],
			["2 nights","Minimum stay"],
			["Flexible","Direct cancellation terms"],
			["3 listings","One calendar"],
		],
		threads: [
			{ guest: 'Ivy', subject: "Weekend request", message: "Are the 20th and 21st still free?", reply: "Those nights are taken. I can offer the same apartment from 27 December." },
			{ guest: 'Dan', subject: "Direct booking", message: "Can we stay from the 22nd to the 24th?", reply: "Yes, those two nights are available on the direct calendar." },
			{ guest: 'Mei', subject: "Cancellation", message: "Has the cancelled weekend opened up?", reply: "I’ll check both calendars before confirming." },
		],
	},
	'airbnb-direct-booking-website': {
		id: 'direct',
		label: "Direct bookings",
		title: "See the stay as a guest",
		intro: "Follow a returning guest from your own website to a confirmed June stay. See how the same dates appear on the shared calendar.",
		name: "Sea Glass Suite",
		stages: [
			{ tab: 'Page', status: "2 guests · 1 bedroom", details: ["Sea Glass Suite","Beachfront · 2 guests","RM 350 per night"] },
			{ tab: 'Dates', status: "12–15 June · 3 nights", details: ["12–15 June","3 nights · 2 guests","RM 1,050 stay total"] },
			{ tab: 'Share', status: "Direct page · Shared", details: ["Direct page","Your own audience","Booking link ready"] },
			{ tab: 'Guests', status: "Returning guest · June", details: ["Amira","June stay confirmed","Contact permission recorded"] },
		],
		previews: [
			["Sea Glass Suite","Your own booking page"],
			["12–15 Jun","Direct stay · Airbnb blocked"],
			["Amira","Returning guest"],
			["Stay total","Review applicable fees"],
		],
		threads: [
			{ guest: 'Amira', subject: "Returning guest", message: "We stayed last year. Is the suite free in June?", reply: "Yes, 12–15 June is open. Here’s the page for your stay." },
			{ guest: 'Ravi', subject: "Calendar check", message: "Do those nights still show as available?", reply: "The direct booking is confirmed. Those nights are blocked on our Airbnb calendar." },
			{ guest: 'Amira', subject: "Future visits", message: "Could you let me know when next season opens?", reply: "Of course. I’ll keep your request with your guest details." },
		],
	},
	'airbnb-self-check-in': {
		id: 'arrival',
		label: "Guest arrivals",
		title: "From the gate to the front door",
		intro: "Walk through a Friday changeover. Choose how guests get in, share the directions and keep a backup ready.",
		name: "Heritage House",
		stages: [
			{ tab: 'Entry', status: "Main door · Keypad", details: ["Entry method","Front door keypad","Backup lockbox"] },
			{ tab: 'Access', status: "Friday · 3 pm", details: ["Guest access","Friday · From 3 pm","After cleaning"] },
			{ tab: 'Guide', status: "Directions · Sent", details: ["Arrival guide","Use the teal entrance","Parking in bay 4"] },
			{ tab: 'Backup', status: "Co-host · On call", details: ["Backup plan","Call your co-host","Spare key available"] },
		],
		previews: [
			["Front entrance","Keypad or lockbox"],
			["Guest window","Friday from 3 pm"],
			["Arrival guide","Parking · Entrance · Wi-Fi"],
			["Spare key","Held by co-host"],
		],
		threads: [
			{ guest: 'Lee', subject: "Housekeeping", message: "I’ve finished cleaning at Heritage House.", reply: "Thanks. The next arrival is at 4 pm." },
			{ guest: 'Ari', subject: "Directions", message: "Which entrance should we use?", reply: "Look for the teal door on the covered walkway. Your parking space is bay 4." },
			{ guest: 'Noor', subject: "Backup entry", message: "The keypad isn’t lighting up.", reply: "I’ll call you now and walk you through the backup lockbox." },
		],
	},
	'smart-lock-for-airbnb': {
		id: 'lock',
		label: "Door access",
		title: "Who can open the door?",
		intro: "Compare the access window for a guest with the one for a cleaner. Scheduling depends on your lock model and connection.",
		name: "Walnut Suite",
		stages: [
			{ tab: 'Model', status: "Model · Check support", details: ["Lock model","Check compatibility","Confirm timed access"] },
			{ tab: 'Door', status: "Front door · Unit 2", details: ["Unit 2","Front door","Walnut Suite"] },
			{ tab: 'Timing', status: "Guest · Fri to Mon", details: ["Guest window","Fri 3 pm – Mon 11 am","Extended by one night"] },
			{ tab: 'Staff', status: "Cleaner · Monday", details: ["Cleaner window","Mon 11 am – 2 pm","Separate staff code"] },
		],
		previews: [
			["Guest access","One stay · One code"],
			["Cleaner access","Monday 11 am – 2 pm"],
			["Check-in","Friday at 3 pm"],
			["Backup","Co-host on call"],
		],
		threads: [
			{ guest: 'Mina', subject: "Flight delay", message: "Our flight moved to Monday. Can we stay another night?", reply: "Monday is available. I’ll update your access once the extension is confirmed." },
			{ guest: 'Jay', subject: "Co-host", message: "Did the new checkout time reach the lock?", reply: "Yes, I checked the lock. Guest access now ends Monday at 11 am." },
			{ guest: 'Lee', subject: "Cleaning", message: "What time should I come on Monday?", reply: "Your separate window runs from 11 am until 2 pm." },
		],
	},
	'airbnb-automated-messages': {
		id: 'messages',
		label: "Guest communication",
		title: "Write once, send at the right time",
		intro: "See when a guest receives a welcome note, directions and a review request. Pause the arrival message if entry details change.",
		name: "Guest messages",
		stages: [
			{ tab: 'Write', status: "Welcome · Ready", details: ["Welcome","Thanks for booking, Nina. We look forward to hosting you.","After booking"] },
			{ tab: 'Timing', status: "Arrival · Scheduled", details: ["Arrival instructions","Your directions will arrive before check-in.","One day before arrival"] },
			{ tab: 'Preview', status: "Guest view · Nina", details: ["Guest preview","Hi Nina, park in bay 4 and use the courtyard entrance.","Friday · 10 am"] },
			{ tab: 'Pause', status: "Entry update · Paused", details: ["Arrival instructions","The gate code is changing. Review the entry details before resuming.","Paused"] },
		],
		previews: [
			["After booking","Welcome message"],
			["Saved replies","Parking · Directions · Wi-Fi"],
			["Hi Nina,","Your suite is ready."],
			["After checkout","Review request"],
		],
		threads: [
			{ guest: 'Nina', subject: "Welcome", message: "Is there a place to park?", reply: "Yes, bay 4 is reserved for you. I’ll include it in your arrival guide." },
			{ guest: 'Jo', subject: "Gate update", message: "The gate code changes this afternoon.", reply: "I’ve paused the arrival message until the new code is active." },
			{ guest: 'Nina', subject: "Checkout", message: "We’ve checked out. Thanks for everything!", reply: "Thanks for staying, Nina. We’d love to hear how your visit went." },
		],
	},
	'airbnb-co-host-software': {
		id: 'cohost',
		label: "Co-hosting",
		title: "Keep each owner’s work separate",
		intro: "Start with three owners and two arrivals. Follow the team from assigning the turnover to checking the monthly payout record.",
		name: "Team workspace",
		stages: [
			{ tab: 'Owners', status: "3 owners · 3 homes", details: ["Owner A","Owner B","Owner C"] },
			{ tab: 'Roles', status: "Permissions · Review", details: ["Host · Full review","Cleaner · Turnover","Co-host · Messages"] },
			{ tab: 'Tasks', status: "2 arrivals · Today", details: ["Confirm arrival","Prepare bedroom","Reply to guest"] },
			{ tab: 'Payouts', status: "September · Review", details: ["RM 2,400","RM 1,850","RM 2,160"] },
		],
		previews: [
			["Co-host","Messages and arrivals"],
			["3 owners","3 separate listings"],
			["September","Owner statement ready"],
			["Guest inbox","1 open question"],
		],
		threads: [
			{ guest: 'Rina', subject: "Owner A", message: "Who’s meeting the guests this afternoon?", reply: "I’ll meet them at 3 pm and update the arrival record." },
			{ guest: 'Lee', subject: "Cleaner", message: "What time can I get into the studio?", reply: "The guest checks out at 11 am. I’ve assigned the changeover to you." },
			{ guest: 'Jon', subject: "Owner C", message: "Is my statement ready to review?", reply: "Yes, your listing income and agreed fee are together in this month’s record." },
		],
	},
};
