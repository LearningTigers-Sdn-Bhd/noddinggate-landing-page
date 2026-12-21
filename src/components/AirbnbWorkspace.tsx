import type { AirbnbTool } from '../data/airbnbTools';
import { Wordmark } from './Wordmark';

type Props = { tool: AirbnbTool; index: number };

function Calendar({ index, tool }: Props) {
	const channels = ['Airbnb', 'Direct website', 'Shared calendar'];
	return (
		<div>
			<div className="grid grid-cols-7 text-center text-xs sm:grid-cols-[10rem_repeat(7,1fr)] sm:text-sm">
				<span className="hidden sm:block" />
				{[18,19,20,21,22,23,24].map(date => <span key={date} className="py-4 text-ink-muted">{date} Dec</span>)}
				{channels.map((source, i) => (
					<div key={source} className="contents">
						<p className="col-span-full self-center py-3 text-left font-medium sm:col-span-1">{source}</p>
						<div className="col-span-7 grid grid-cols-7 items-center border-t border-ink/10">
							{Array.from({ length: 7 }, (_, day) => <span key={day} style={{ gridColumn: day + 1 }} className="row-start-1 h-14 border-l border-ink/10" />)}
							{i !== 1 && (i === 0 || index > 0) && <span className="col-span-2 col-start-3 row-start-1 rounded-md bg-action py-3">{index === 2 ? 'RM 320' : 'Booked'}</span>}
							{i !== 0 && index > 0 && <span className="col-span-2 col-start-5 row-start-1 rounded-md bg-lilac py-3 text-action">{index === 2 ? '2 nights' : 'Direct'}</span>}
							{i === 1 && index > 0 && <span className="col-span-2 col-start-3 row-start-1 bg-ink/5 py-3 text-ink-muted">Held</span>}
						</div>
					</div>
				))}
			</div>
			<div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-ink/10 pt-4 text-sm">
				{tool.stages[index].details.map(detail => <span key={detail}>{detail}</span>)}
			</div>
		</div>
	);
}

const days = ['Fri','Sat','Sun','Mon'];

function Access({ index, tool }: Props) {
	const [title, detail, status] = tool.stages[index].details;
	return (
		<div className="grid items-center gap-6 sm:grid-cols-[1fr_2fr]">
			<div className="flex flex-col items-center rounded-2xl bg-ink py-6 text-white">
				<svg className="mb-4 size-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
					<rect x="5" y="10" width="14" height="11" rx="2" /><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3" />
				</svg>
				<span className="text-xs text-lilac">{title}</span>
				<span aria-label="Masked code" className="mt-2 text-2xl tracking-widest">••••••</span>
			</div>
			<div>
				<p className="mb-5 flex flex-wrap justify-between gap-2 font-medium">{detail}<span className="text-sm text-action">{status}</span></p>
				<div className="grid grid-cols-4 text-center text-xs text-ink-muted">{days.map(d => <span key={d}>{d}</span>)}</div>
				{['Guest · Fri 3 pm – Mon 11 am', 'Cleaner · Mon 11 am – 2 pm'].map((label, i) => (
					<div key={label} className="mt-6">
						<p className="text-sm">{label}</p>
						<div className="mt-3 h-3 rounded-full bg-ink/5">
							<div className={`h-full rounded-full ${i ? 'ml-[86.46%] w-[3.125%]' : 'ml-[15.625%] w-[70.835%]'} ${i === (index === 3 ? 1 : 0) ? 'bg-action' : 'bg-ink/35'}`} />
						</div>
					</div>
				))}
			</div>
		</div>
	);
}

function Stage({ tool, index }: Props) {
	const { details } = tool.stages[index];
	switch (tool.id) {
		case 'channel':
			return <Calendar index={index} tool={tool} />;
		case 'lock':
			return <Access index={index} tool={tool} />;
		case 'cohost':
			return (
				<div className="divide-y divide-ink/10">
					{['Hilltop House','City Studio','Park Suite'].map((unit, i) => (
						<div key={unit} className="grid items-center gap-2 py-5 sm:grid-cols-3">
							<div className="flex items-center gap-3 font-medium">
								<span className="grid size-9 place-items-center rounded-full bg-lilac text-action">{'ABC'[i]}</span>{unit}
							</div>
							<span className="text-sm text-ink-muted">{['Rina · Host','Lee · Cleaner','Ari · Co-host'][i]}</span>
							<span className="font-medium sm:text-right">{details[i]}</span>
						</div>
					))}
				</div>
			);
		case 'messages':
			return (
				<div className="grid items-center gap-6 sm:grid-cols-2">
					<ol className="ml-2 border-l border-ink/15">
						{['After booking','Before arrival','After checkout'].map((time,i) => (
							<li key={time} className="relative py-3 pl-6 text-sm">
								<span className={`absolute top-5 -left-1.5 size-3 rounded-full ${i === (index === 0 ? 0 : 1) ? 'bg-action' : 'bg-lilac'}`} />
								{time}<strong className="block text-base font-medium">{['Welcome','Arrival instructions','Review request'][i]}</strong>
							</li>
						))}
					</ol>
					<div className="rounded-xl bg-lilac p-5"><strong>{details[0]}</strong><p className="my-4 rounded-xl rounded-bl-none bg-white p-4 text-sm">{details[1]}</p><span className="text-sm text-action">{details[2]}</span></div>
				</div>
			);
		case 'direct':
		case 'arrival':
			return (
				<div className="grid items-center gap-6 sm:grid-cols-2 lg:gap-12">
					<img className="h-44 w-full rounded-xl object-cover sm:h-60" src={`/airbnb/${tool.id}-preview.webp`} alt="" loading="lazy" />
					<div>
						<p className="text-sm text-action">{tool.id === 'direct' ? 'Sea Glass Suite · Langkawi' : 'Heritage House · Penang'}</p>
						<h3 className="editorial my-5 text-4xl lg:text-5xl">{details[0]}</h3>
						<p className="text-ink-muted">{details[1]}</p>
						<p className="mt-5 border-t border-ink/10 pt-4 font-medium">{details[2]}</p>
					</div>
				</div>
			);
	}
}

export function ToolWorkspace({ tool, index }: Props) {
	return (
		<div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-xl shadow-ink/5">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-4 py-5 text-sm sm:px-8">
				<div className="flex items-center gap-5"><span className="[&>span]:w-24"><Wordmark /></span>{tool.name}</div>
				<span className="text-ink-muted">{tool.stages[index].status}</span>
			</div>
			<div className="grid items-center p-4 sm:min-h-80 sm:p-8"><Stage tool={tool} index={index} /></div>
		</div>
	);
}

export function ToolFeature({ tool, index }: Props) {
	if (index === 2 && (tool.id === 'channel' || tool.id === 'cohost')) {
		return <img src={`/airbnb/${tool.id}-detail.webp`} loading="lazy" alt="" className="absolute inset-0 size-full object-cover" />;
	}
	if (index === 4) return <img src={`/airbnb/${tool.id}-feature.webp`} loading="lazy" alt="" className="absolute inset-0 size-full object-cover" />;
	const [title, note] = tool.previews[index];
	if (index === 1) return (
		<div className="flex w-full items-center justify-between gap-3 rounded-xl bg-white p-5">
			<div><p className="font-medium">{title}</p><p className="mt-1 text-sm text-ink-muted">{note}</p></div>
			<svg aria-hidden="true" viewBox="0 0 24 24" className="size-7 shrink-0 text-action" stroke="currentColor" fill="none" strokeWidth="1.6">
				<circle cx="12" cy="12" r="10" /><path d="m7 12 3 3 7-7" />
			</svg>
		</div>
	);
	if (index === 3) return (
		<div className="w-full border-y border-ink/15 py-4">
			<p className="flex justify-between gap-2 font-medium">{title}</p>
			<p className="mt-2 text-sm text-ink-muted">{note}</p>
		</div>
	);
	if (index === 0 && tool.id === 'channel') return (
		<div className="w-full">
			<p className="mb-3 text-sm font-medium">{note}</p>
			<div className="grid grid-cols-7 text-center text-sm">
				{[18,19,20,21,22,23,24].map(day => <span key={day} className={`py-3 ${day >= 20 && day < 22 ? 'bg-action' : 'bg-lilac'}`}>{day}</span>)}
			</div>
			<p className="mt-3 text-sm text-ink-muted">{title}</p>
		</div>
	);
	return (
		<div className="w-full">
			<p className="text-sm text-ink-muted">{note}</p>
			<p className="mt-2 text-2xl font-medium tracking-tight lg:text-3xl">{title}</p>
		</div>
	);
}
