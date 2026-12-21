import { Wordmark } from './Wordmark';

const steps = [
	{
		Preview: UnitProfile,
		title: 'Add your units',
		description: 'Name each place and add the arrival details guests ask for.',
	},
	{
		Preview: BookingMonth,
		title: 'Bring bookings together',
		description: 'Keep reservations from your listings and direct enquiries on one calendar.',
	},
	{
		Preview: ArrivalThread,
		title: 'Handle each arrival',
		description: 'Send check-in steps, collect guest details and answer questions in one thread.',
	},
	{
		Preview: OwnerReport,
		title: 'Close the month',
		description: 'Match payments to bookings and share an owner report without rebuilding a spreadsheet.',
	},
];

const bookings = [
	{ arrival: 12, departure: 15, direct: false },
	{ arrival: 18, departure: 20, direct: true },
	{ arrival: 24, departure: 27, direct: false },
];

const days = Array.from({ length: 31 }, (_, i) => i + 1);
const heading = 'text-xl font-semibold tracking-tight sm:text-2xl';
const caption = 'mt-1 text-sm text-ink-muted';

function UnitProfile() {
	return (
		<>
			<img alt="" src="/roommah-terrace.webp" width="940" height="1410" loading="lazy"
				className="mb-5 h-40 w-full rounded-lg object-cover object-[50%_57%] lg:h-44" />
			<h3 className={heading}>Terrace suite</h3>
			<p className={caption}>Unit A · 2 guests</p>
			<dl className="mt-5 grid grid-cols-2 divide-x divide-ink/10 border-t border-ink/10 pt-4">
				{[['Check-in', '3:00 pm'], ['Check-out', '11:00 am']].map(([label, time]) => (
					<div key={label} className="last:pl-5">
						<dt className="text-xs text-ink-muted">{label}</dt>
						<dd className="mt-1 font-medium">{time}</dd>
					</div>
				))}
			</dl>
		</>
	);
}

function BookingMonth() {
	return (
		<>
			<div className="flex flex-wrap items-baseline justify-between gap-x-3">
				<h3 className={heading}>May bookings</h3>
				<span className="text-sm text-ink-muted">Terrace suite</span>
			</div>
			<div aria-hidden="true" className="mt-5 grid grid-cols-7 gap-y-1 text-center text-xs tabular-nums sm:text-sm">
				{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(day => (
					<span key={day} className="pb-2 text-xs text-ink-muted">{day}</span>
				))}
				<span className="col-span-3" />
				{days.map(day => {
					const stay = bookings.find(b => b.arrival <= day && day < b.departure);
					const color = !stay ? '' : stay.direct ? 'bg-[#bce9de] text-[#07493e]' : 'bg-action text-white';
					const start = stay && (day === stay.arrival || day % 7 === 5);
					const end = stay && (day === stay.departure - 1 || day % 7 === 4);
					return (
						<span key={day} className={`py-2 ${color} ${start ? 'rounded-l-md' : ''} ${end ? 'rounded-r-md' : ''}`}>
							{day}
						</span>
					);
				})}
			</div>
			<ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink/10 pt-4 text-xs">
				{['Listing', 'Direct enquiry'].map((label, i) => (
					<li key={label} className="flex items-center gap-2">
						<span className={`size-2.5 rounded-sm ${i ? 'bg-[#bce9de]' : 'bg-action'}`} />
						{label}
						<span className="sr-only">{bookings.filter(b => b.direct === Boolean(i)).map(b => `${b.arrival}–${b.departure} May`).join(', ')}</span>
					</li>
				))}
			</ul>
		</>
	);
}

function ArrivalThread() {
	return (
		<>
			<div className="flex items-center gap-3 border-b border-ink/10 pb-5">
				<img src="/roommah-terrace.webp" width="48" height="48" loading="lazy" alt="" className="size-12 rounded-lg object-cover" />
				<div>
					<h3 className="text-lg font-semibold tracking-tight">Terrace suite</h3>
					<p className="text-xs text-ink-muted">12–15 May · 2 guests</p>
				</div>
			</div>
			<p className="my-5 text-center text-xs text-ink-muted">Monday, 12 May</p>
			<p className="mb-2 text-xs text-ink-muted">Maya · 1:42 pm</p>
			<p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-[#f0f2f6] px-4 py-3">We’ll arrive around four. Which entrance should we use?</p>
			<p className="mt-5 mb-2 text-right text-xs text-ink-muted">You · 1:44 pm</p>
			<p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-action px-4 py-3 text-white">Use the garden gate. Your suite is on the left.</p>
		</>
	);
}

function OwnerReport() {
	const totals = days.map(day => bookings.reduce((sum, stay) =>
		sum + Math.max(0, Math.min(day + 1, stay.departure) - stay.arrival), 0));
	const nights = totals[totals.length - 1];
	const line = totals.map((total, i) => `${i ? 'L' : 'M'}${i * 12} ${96 - total * 90 / nights}`).join(' ');
	return (
		<>
			<h3 className={heading}>May owner report</h3>
			<p className={caption}>Terrace suite · Unit A</p>
			<p className="mt-6 flex items-baseline gap-2 text-ink-muted">
				<strong className="text-4xl font-semibold tracking-tight text-ink">{nights}</strong> nights booked
			</p>
			<svg aria-hidden="true" viewBox="0 0 360 100" preserveAspectRatio="none" className="mt-4 h-24 w-full">
				<path d="M0 6H360M0 51H360M0 96H360" stroke="#d9dfeb" strokeDasharray="4 4" />
				<path d={line + ' V100 H0 Z'} fill="#eaf0ff" />
				<path d={line} fill="none" stroke="#2549d8" strokeWidth="3" strokeLinejoin="round" />
			</svg>
			<div className="mt-1 flex justify-between text-xs text-ink-muted"><span>1 May</span><span>15 May</span><span>31 May</span></div>
			<dl className="mt-5 divide-y divide-ink/10 border-t border-ink/10">
				<div className="flex justify-between py-3"><dt>Bookings</dt><dd className="font-semibold">{bookings.length}</dd></div>
				<div className="flex justify-between pt-3"><dt>Payments matched</dt><dd className="font-semibold text-success">{bookings.length} of {bookings.length}</dd></div>
			</dl>
		</>
	);
}

export function HowItWorks() {
	return (
		<section id="how-it-works" aria-labelledby="steps-title" className="wrap py-14 lg:py-24">
			<div className="mb-7 grid md:mb-10 items-end gap-5 lg:grid-cols-[2fr_1fr] lg:gap-16">
				<h2 id="steps-title" className="editorial">From the first enquiry to the monthly report</h2>
				<p className="max-w-[35ch] text-lg leading-relaxed text-ink-muted">
					Four steps cover the admin that repeats every week.
				</p>
			</div>
			<div role="radiogroup" aria-label="Walkthrough step" className="walkthrough grid md:grid-cols-[.9fr_1.1fr] md:gap-x-12 lg:gap-x-20">
				{steps.map(({ title, description, Preview }, index) => (
					<div className="group contents" key={title}>
						<label className="col-start-1 flex cursor-pointer gap-4 border-t border-ink/15 py-4 hover:text-action has-focus-visible:outline-2 has-focus-visible:outline-action md:py-6">
							<input type="radio" name="walkthrough" aria-describedby={`step-description-${index}`} value={index} defaultChecked={index === 0}
								className="sr-only" aria-controls={'step-' + index} />
							<span aria-hidden="true" className="step-number mt-1 text-sm tabular-nums text-ink-muted group-has-checked:text-action">0{index + 1}</span>
							<span className="flex-1">
								<span className="step-title block text-xl font-medium tracking-tight group-has-checked:text-action lg:text-2xl">{title}</span>
								<span className="mt-2 hidden max-w-[39ch] leading-relaxed text-ink-muted md:group-has-checked:block">{description}</span>
							</span>
							<span className="hidden text-xl opacity-30 md:block group-has-checked:text-action group-has-checked:opacity-100" aria-hidden="true">→</span>
						</label>
						<p id={`step-description-${index}`} className="col-span-full row-start-3 hidden text-[15px] leading-relaxed text-ink-muted max-md:group-has-checked:block">{description}</p>
						<div id={'step-' + index} className="col-span-full row-start-4 hidden md:col-span-1 place-items-center rounded-2xl bg-[#dce6fa] p-3 group-has-checked:grid sm:p-6 md:col-start-2 md:row-start-1 md:row-end-5 md:mt-0 lg:min-h-[34rem] lg:p-10">
							<div className="w-full max-w-[29rem] overflow-hidden rounded-xl bg-white text-sm leading-relaxed shadow-[0_16px_36px_-18px_#203b7755] ring-1 ring-ink/5">
								<div className="flex items-center justify-between border-b border-ink/10 px-4 py-4 sm:px-6">
									<div className="text-action [&>span]:w-24"><Wordmark /></div>
									<span className="text-xs text-ink-muted">Example view</span>
								</div>
								<div className="min-h-[24.25rem] p-4 sm:min-h-[25.25rem] sm:p-6">
									<Preview />
								</div>
							</div>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
