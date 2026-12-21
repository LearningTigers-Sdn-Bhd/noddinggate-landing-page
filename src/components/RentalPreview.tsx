import type { ReactNode } from 'react';
import { access, arrivals, channelUnits, messages, report, siteViews, type RentalView } from '../data/rentalGuides';

type View = Exclude<RentalView, 'portfolio'>;

export function optionsFor(view: View) {
	switch (view) {
		case 'channels': return channelUnits.map(row => ({ name: row.name, label: 'Unit ' + row.unit }));
		case 'website': return siteViews.map(row => ({ name: row.name, label: row.label }));
		case 'checkin': return arrivals.map(row => ({ name: row.name, label: row.time + ' · Unit ' + row.unit }));
		case 'locks': return access.map(row => ({ name: row.name, label: row.time + ' · Unit ' + row.unit }));
		case 'messaging': return messages.map(row => ({ name: row.name, label: row.time + ' · Unit ' + row.unit }));
		case 'operations': return report.map(row => ({ name: row.name, label: 'Owner A · Unit ' + row.unit }));
	}
}

function Summary({ title, caption, children }: { title: string; caption: string; children: ReactNode }) {
	return (
		<div>
			<p className="text-sm text-ink-muted">{caption}</p>
			<h3 className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">{title}</h3>
			<div className="mt-6 border-t border-ink/15 pt-6">{children}</div>
		</div>
	);
}

function Facts({ rows }: { rows: [string, string][] }) {
	return (
		<dl className="divide-y divide-ink/15 text-sm sm:text-base">
			{rows.map(([title, value]) => (
				<div key={title} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3">
					<dt className="text-ink-muted">{title}</dt>
					<dd className="font-medium">{value}</dd>
				</div>
			))}
		</dl>
	);
}

function Availability({ index }: { index: number }) {
	const selected = channelUnits[index];
	return (
		<Summary caption="December · Nights by booking source" title={selected.name}>
			<div className="grid grid-cols-[3rem_repeat(7,1fr)] items-center gap-y-2 text-center text-xs sm:grid-cols-[5rem_repeat(7,1fr)] sm:text-sm">
				<span />
				{[18,19,20,21,22,23,24].map(date => <span key={date}>{date}</span>)}
				{channelUnits.map((row, i) => (
					<div className="contents" key={row.unit}>
						<span className={i === index ? 'text-left font-semibold text-action' : 'text-left'}>Unit {row.unit}</span>
						{Array.from(row.calendar, (code, j) => (
							<span key={j} className={`border border-lilac py-3 ${code === '.' ? 'bg-white text-ink-muted' : i === index ? 'bg-action' : 'bg-ink/10'}`}>
								{code === '.' ? '–' : code}
							</span>
						))}
					</div>
				))}
			</div>
			<p className="my-4 text-xs text-ink-muted">A, B, C · Booking channels    D · Direct    – Open</p>
			<Facts rows={[['Rate rule', selected.rate], ['Minimum stay', selected.minimum + ' nights']]} />
		</Summary>
	);
}

function BookingSite({ index }: { index: number }) {
	const page = siteViews[index];
	return (
		<div className="overflow-hidden rounded-md bg-white">
			<p className="bg-ink py-3 text-center text-xs text-paper">bayhouse.example</p>
			<img src="/vacation/website-preview.webp" alt="" className="h-36 w-full object-cover sm:h-48" loading="lazy" />
			<div className="p-5 text-center sm:p-8">
				<p className="text-sm text-ink-muted">12–15 June · 2 guests</p>
				<h3 className="editorial my-4 text-3xl sm:text-4xl">{page.title}</h3>
				<p>{page.detail}</p>
				<p className="mt-2 text-sm font-medium text-action">{page.note}</p>
			</div>
		</div>
	);
}

function Arrival({ index }: { index: number }) {
	const stay = arrivals[index];
	return (
		<Summary title={stay.name} caption={`Unit ${stay.unit} · ${stay.time}`}>
			<ol className="ml-2 border-l border-ink/20">
				{[['Digital guide', stay.guide], ['Guest instructions', stay.entry], ['Team update', stay.next]].map(([title, body]) => (
					<li key={title} className="relative pb-6 pl-6 last:pb-0">
						<span className="absolute top-1.5 -left-1.5 size-3 rounded-full bg-action" />
						<h4 className="font-medium">{title}</h4>
						<p className="mt-1 leading-relaxed text-ink-muted">{body}</p>
					</li>
				))}
			</ol>
		</Summary>
	);
}

function LockSchedule({ index }: { index: number }) {
	const selected = access[index];
	return (
		<Summary caption={`Unit ${selected.unit} · ${selected.time}`} title={selected.event}>
			<div className="flex justify-between text-xs text-ink-muted">{['9 am', 'Noon', '3 pm', '6 pm'].map(time => <span key={time}>{time}</span>)}</div>
			{access.map((row, i) => (
				<div key={row.start} className="mt-4">
					<p className="mb-1 text-sm">Unit {row.unit} · {row.event}</p>
					<div className="h-3 rounded-full bg-white">
						<div className={`h-full rounded-full ${i === index ? 'bg-action' : 'bg-ink/25'}`}
							style={{ marginLeft: (row.start - 9) / 9 * 100 + '%', width: (row.end - row.start) / 9 * 100 + '%' }} />
					</div>
				</div>
			))}
			<p className="mt-6 text-sm leading-relaxed">{selected.note}</p>
		</Summary>
	);
}

function Conversation({ index }: { index: number }) {
	const item = messages[index];
	return (
		<Summary caption={`Unit ${item.unit} · ${item.time}`} title={item.name}>
			<p className="mr-6 w-fit rounded-2xl rounded-bl-none bg-white p-4">{item.guest}</p>
			<p className="mt-6 text-right text-xs text-ink-muted">{item.by}</p>
			<p className={`mt-2 ml-6 rounded-2xl rounded-br-none p-4 ${index === 2 ? 'bg-paper' : 'bg-action'}`}>{item.response}</p>
		</Summary>
	);
}

function Statement({ index }: { index: number }) {
	const item = report[index];
	return (
		<Summary caption="Owner A · September · Example in USD" title={item.name}>
			<p className="text-sm text-ink-muted">Booking income</p>
			<p className="mt-2 text-4xl font-medium tracking-tight">${item.income.toLocaleString('en-US')}</p>
			<div className="my-6 flex gap-1" aria-hidden="true">
				{report.map((unit, i) => <span key={unit.unit} style={{ flex: unit.income }} className={`h-3 ${i === index ? 'bg-action' : 'bg-ink/15'}`} />)}
			</div>
			<Facts rows={[['Bookings', String(item.stays)], ['Nights booked', String(item.nights)], ['Team update', item.note]]} />
		</Summary>
	);
}

const previews = { channels: Availability, website: BookingSite, checkin: Arrival, locks: LockSchedule, messaging: Conversation, operations: Statement };

export function RentalPreview({ view, index }: { view: View; index: number }) {
	const Preview = previews[view];
	return <Preview index={index} />;
}
