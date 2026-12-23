import { useState } from 'react';

const stays = [
	{ unit: 'A', photo: 'courtyard', guest: 'Maya', start: 1, nights: 3, task: 'Welcome note', status: 'Ready' },
	{ unit: 'B', photo: 'terrace', guest: 'Eli', start: 4, nights: 3, task: 'Guest message', status: 'Asking about early arrival' },
	{ unit: 'C', photo: 'apartment', guest: 'Ari', start: 2, nights: 4, task: 'Payment status', status: 'Balance due' },
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function BookingPreview() {
	const [selected, select] = useState(0);
	const active = stays[selected];

	return (
		<figure className="overflow-hidden rounded-xl border border-ink/15 bg-white lg:grid lg:grid-cols-[1fr_33%]">
			<div className="min-w-0">
				<div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/10 px-4 py-5 sm:px-7">
					<h3 className="text-xl font-semibold tracking-tight">Booking calendar</h3>
					<span className="text-sm text-ink-muted">12–18 May</span>
				</div>
				<div className="grid grid-cols-[22%_repeat(7,minmax(0,1fr))] items-stretch text-center">
					<span className="self-center text-xs font-medium text-ink-muted">Unit</span>
					{days.map((day, index) => (
						<div key={day} className="border-l border-ink/10 py-3 text-sm font-semibold">
							<span className="block text-xs font-normal text-ink-muted">
								<span className="sm:hidden">{day[0]}</span><span className="hidden sm:inline">{day}</span>
							</span>
							{12 + index}
						</div>
					))}
				</div>
				{stays.map((stay, index) => (
					<div key={stay.unit} className="grid grid-cols-[22%_1fr] border-t border-ink/10">
						<div className="flex items-center justify-center gap-3 text-xs font-medium sm:text-sm">
							<img src={'/noddinggate-' + stay.photo + '.webp'} alt="" width="48" height="40" loading="lazy"
								className="hidden h-10 w-12 rounded object-cover sm:block" />
							Unit {stay.unit}
						</div>
						<div className="grid grid-cols-7">
							{days.map((day, col) => (
								<span key={day} aria-hidden="true" className="row-start-1 border-l border-ink/10" style={{ gridColumn: col + 1 }} />
							))}
							<button type="button" aria-pressed={selected === index}
								aria-label={`Unit ${stay.unit}, ${stay.guest}, ${stay.nights} nights from ${11 + stay.start} May`}
								onClick={() => select(index)}
								style={{ gridColumn: stay.start + ' / span ' + stay.nights }}
								className="relative row-start-1 mx-0.5 my-2 flex min-h-11 items-center justify-between rounded-md bg-lilac px-2 text-xs font-medium text-ink hover:bg-[#d5e0ff] aria-pressed:bg-action aria-pressed:text-white sm:my-4 sm:px-4 sm:text-sm focus-visible:outline-action">
								{stay.guest}
								<span className="hidden text-xs sm:inline">{stay.nights} nights</span>
							</button>
						</div>
					</div>
				))}
			</div>
			<figcaption className="flex flex-col bg-ink px-5 text-sm text-white sm:px-7" aria-live="polite" aria-atomic="true">
				<div className="flex min-h-16 items-center justify-between border-b border-white/15 sm:min-h-[69px]">
					<span className="font-semibold">Stay details <span className="ml-1 text-xs font-normal text-[#c1ceeb]">(example)</span></span>
					<span className="text-[#c1ceeb]">Unit {active.unit}</span>
				</div>
				<div key={active.unit} className="flex flex-1 flex-col justify-center py-5">
					<p className="text-2xl font-semibold tracking-tight">{active.guest}</p>
					<p className="mt-1 text-[#c1ceeb]">
						{11 + active.start}–{11 + active.start + active.nights} May · {active.nights} nights
					</p>
					<dl className="mt-5 divide-y divide-white/10 border-t border-white/15 tabular-nums">
						{[
							['Check-in', '3:00 pm'],
							['Check-out', '11:00 am'],
							[active.task, active.status],
						].map(([label, value]) => (
							<div key={label} className="flex items-baseline justify-between gap-4 py-3 last:pb-0">
								<dt className="shrink-0 text-[#c1ceeb]">{label}</dt>
								<dd className="text-right font-medium">{value}</dd>
							</div>
						))}
					</dl>
				</div>
			</figcaption>
		</figure>
	);
}

export function ModulesIntro() {
	return (
		<section id="modules" aria-labelledby="modules-title" className="wrap pt-12 sm:pt-20">
			<div className="mb-9 flex flex-wrap items-end justify-between gap-6 sm:mb-12">
				<h2 id="modules-title" className="editorial">What's inside</h2>
				<p className="max-w-[38ch] text-lg leading-relaxed text-ink-muted">
					The parts of the day that usually live in separate apps, notebooks and chat threads.
				</p>
			</div>
			<BookingPreview />
		</section>
	);
}
