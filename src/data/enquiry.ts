export const enquiryUrl: string | undefined = import.meta.env.PUBLIC_ENQUIRY_URL?.trim() || undefined;

export type Option = readonly [value: string, label: string];

// The values match Estatell's ContactEnquiry* enums, which reject anything else. Only the wording is ours.
export const interests: Option[] = [
	['pms', 'Property Management System'],
	['channel_manager', 'Channel Manager'],
	['website_design', 'Homestay Website Design'],
	['payment_gateway', 'Payment Gateway'],
	['smart_locks', 'Airbnb Smart Locks'],
	['self_check_in_kiosk', 'Self Check-In Kiosk'],
	['self_check_in_system', 'Self Check-In Systems'],
	['operations_consulting', 'Homestay / Airbnb Operations Consulting'],
];

export const departments: Option[] = [
	['management', 'Owner / management'],
	['operations', 'Operations'],
	['front_office', 'Front office / guest services'],
	['sales_marketing', 'Reservations, sales and marketing'],
	['finance', 'Finance'],
	['it', 'IT'],
	['other', 'Other'],
];

export const propertyTypes: Option[] = [
	['homestay', 'Homestay'],
	['apartment', 'Apartment or condo'],
	['villa', 'Villa or holiday home'],
	['guesthouse', 'Guesthouse'],
	['serviced_apartment', 'Serviced apartment'],
	['hotel', 'Hotel'],
	['resort', 'Resort'],
	['hostel', 'Hostel'],
	['other', 'Other'],
];

export const timelines: Option[] = [
	['asap', 'As soon as possible'],
	['one_to_three_months', 'In 1 to 3 months'],
	['three_to_six_months', 'In 3 to 6 months'],
	['later', 'Later than 6 months'],
	['exploring', 'Just exploring'],
];

const countryCodes = 'AF AL DZ AS AD AO AI AQ AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BA BW BV BR IO VG BN BG BF BI KH CM CA CV BQ KY CF TD CL CN CX CC CO KM CG CD CK CR HR CU CW CY CZ CI DK DJ DM DO EC EG SV GQ ER EE SZ ET FK FO FJ FI FR GF PF TF GA GM GE DE GH GI GR GL GD GP GU GT GG GN GW GY HT HM HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JE JO KZ KE KI XK KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MQ MR MU YT MX FM MD MC MN ME MS MA MZ MM NA NR NP NL NC NZ NI NE NG NU NF KP MK MP NO OM PK PW PS PA PG PY PE PH PN PL PT PR QA RO RU RW RE WS SM SA SN RS SC SL SG SX SK SI SB SO ZA GS KR SS ES LK BL SH KN LC MF PM VC SD SR SJ SE CH SY ST TW TJ TZ TH TL TG TK TO TT TN TM TC TV TR UM VI UG UA AE GB US UY UZ VU VA VE VN WF EH YE ZM ZW AX';

// Call this at build time only. Browsers name some countries differently, which would break hydration.
export function countryOptions(): Option[] {
	const names = new Intl.DisplayNames('en', { type: 'region' });
	return countryCodes.split(' ')
		.map((code): Option => [code, names.of(code) ?? code])
		.sort(([, a], [, b]) => a.localeCompare(b, 'en'));
}
