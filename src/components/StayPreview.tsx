import { Wordmark } from './Wordmark';

import { guides, type Example, type HomestaySlug } from '../data/homestay';

const icons = {
	unit: 'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
	calendar: 'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4m-8 8h3',
	chat: 'M3 4h18v13H9l-6 4zM8 9h8m-8 4h5',
	card: 'M2 5h20v14H2zM2 10h20M6 15h4',
	link: 'M9 15l6-6M8 10l-3 3a4 4 0 0 0 6 6l3-3m-4-8 3-3a4 4 0 0 1 6 6l-3 3',
	lock: 'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
	list: 'M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1',
	person: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
	share: 'M12 15V3m-5 5 5-5 5 5M5 12v9h14v-9',
};

function ExampleArt({ example }: { example: Example }) {
	const { visual, note } = example;
	if (visual === 'message' || visual === 'reply') {
		return (
			<div className="flex h-40 flex-col justify-center gap-3">
				<p className="text-center text-xs text-ink-muted">Maya Tan · Terrace suite</p>
				<p className={visual === 'reply'
					? 'ml-4 rounded-2xl rounded-br-sm bg-action p-3'
					: 'mr-4 rounded-2xl rounded-bl-sm bg-ink/5 p-3'}>{note}</p>
			</div>
		);
	}
	if (typeof visual === 'object') {
		const { month, start } = visual;
		const monday = start - (start % 7); // Both months begin on a Tuesday
		return (
			<div className="h-40 rounded-2xl bg-lilac p-3">
				<p className="mb-3 font-semibold">{month} 2026</p>
				<div className="grid grid-cols-7 gap-y-2 text-center text-xs tabular-nums">
					{['M','T','W','T','F','S','S'].map((day,i) => <span key={i}>{day}</span>)}
					{Array.from({ length: 14 }, (_, i) => monday + i).map(day => (
						<span key={day} className={`rounded-lg py-1.5 ${day >= start && day <= start + 2 ? 'bg-action font-semibold' : ''}`}>{day}</span>
					))}
				</div>
			</div>
		);
	}
	if (visual === 'split') {
		return (
			<div className="flex h-40 items-center justify-center gap-4 rounded-2xl bg-lilac">
				<div className="grid size-24 place-items-center rounded-full bg-[conic-gradient(var(--color-action)_80%,white_0)]">
					<span className="grid size-18 place-items-center rounded-full bg-lilac text-xl font-semibold">80%</span>
				</div>
				<p className="text-sm font-medium">Owner A<br />Unit 8</p>
			</div>
		);
	}
	if (visual === 'lock' || visual === 'channels') {
		return (
			<div className="grid h-40 place-content-center justify-items-center gap-4 rounded-2xl bg-ink text-white">
				<svg aria-hidden="true" viewBox="0 0 24 24" className="size-12 text-lilac" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round">
					<path d={visual === 'lock' ? icons.lock : icons.link} />
				</svg>
				<p className="text-base font-medium">{visual === 'lock' ? 'Unit 1 · Front door' : 'Channel A + Channel B'}</p>
			</div>
		);
	}
	return <img alt="" src={visual} loading="lazy" className="h-40 w-full rounded-2xl object-cover" />;
}

function ExampleScreen({ example }: { example: Example }) {
	return (
		<>
			<p className="mb-4 text-xl font-semibold tracking-tight">{example.title}</p>
			<ExampleArt example={example} />
			<dl className="mt-3 divide-y divide-ink/10">
				{example.rows.map(([name, value]) => (
					<div key={name} className="flex justify-between gap-2 py-3">
						<dt className="text-ink-muted">{name}</dt>
						<dd className="text-right font-medium">{value}</dd>
					</div>
				))}
			</dl>
			{example.visual !== 'message' && example.visual !== 'reply' && <p className="mt-3 leading-relaxed text-ink-muted">{example.note}</p>}
		</>
	);
}

const systemScreens = [
	{ label: 'Units', icon: 'unit' as const, View: Unit },
	{ label: 'Bookings', icon: 'calendar' as const, View: Booking },
	{ label: 'Inbox', icon: 'chat' as const, View: Inbox },
	{ label: 'Payments', icon: 'card' as const, View: Payment },
];

function Unit() {
	return (
		<>
			<img src="/homestay/suite.webp" loading="lazy" alt="" className="h-48 w-full rounded-2xl object-cover object-[50%_56%]" />
			<p className="mt-4 text-2xl font-semibold tracking-tight">Terrace suite</p>
			<p className="mt-1 text-ink-muted">Unit A · 2 guests · 1 bedroom</p>
			<dl className="mt-4 grid grid-cols-2 divide-x divide-ink/10 rounded-xl bg-lilac py-3">
				{[['Check-in', '3:00 pm'], ['Check-out', '11:00 am']].map(([key, time]) => (
					<div key={key} className="pl-3">
						<dt className="text-xs text-ink-muted">{key}</dt>
						<dd className="mt-1 text-base font-semibold">{time}</dd>
					</div>
				))}
			</dl>
			<p className="mt-4 font-semibold">Guest entrance</p>
			<p className="mt-1 text-ink-muted">Use the courtyard gate.</p>
		</>
	);
}

function Guest() {
	return (
		<div className="flex items-center gap-3 border-b border-ink/10 pb-4">
			<span aria-hidden="true" className="grid size-10 place-items-center rounded-full bg-lilac font-semibold text-action">MT</span>
			<div>
				<p className="text-base font-semibold">Maya Tan</p>
				<p className="text-xs text-ink-muted">Terrace suite · 12–14 Sep</p>
			</div>
		</div>
	);
}

function Booking() {
	return (
		<>
			<p className="mb-4 text-xl font-semibold tracking-tight">September 2026</p>
			<div aria-hidden="true" className="mb-5 grid grid-cols-7 gap-y-1 text-center text-xs tabular-nums">
				{['M','T','W','T','F','S','S'].map((day,i) => <span key={i} className="pb-1 text-ink-muted">{day}</span>)}
				<span />
				{Array.from({ length: 30 }, (_, i) => i + 1).map(day => (
					<span key={day} className={`py-1.5 ${day >= 12 && day <= 14 ? 'rounded-lg bg-action font-semibold' : ''}`}>{day}</span>
				))}
			</div>
			<Guest />
			<p className="mt-4 flex justify-between">2 nights · 2 guests <strong>RM 640</strong></p>
			<p className="mt-2 flex justify-between text-success">Deposit paid <span>RM 200</span></p>
		</>
	);
}

function Inbox() {
	return (
		<>
			<Guest />
			<p className="my-5 text-center text-xs text-ink-muted">Saturday, 12 Sep</p>
			<p className="mr-8 rounded-2xl rounded-bl-sm bg-ink/5 p-3">Hi! What time can we check in today?</p>
			<p className="mt-3 ml-8 rounded-2xl rounded-br-sm bg-action p-3">Hi Maya, your suite will be ready at 3 pm. Please use the courtyard gate.</p>
			<p className="mt-1 text-right text-xs text-ink-muted">10:24 am</p>
			<p className="mt-5 text-center text-xs font-medium text-success">✓ Guest registration received</p>
		</>
	);
}

function Payment() {
	return (
		<>
			<Guest />
			<div className="my-5 rounded-2xl bg-ink p-5 text-white">
				<p className="text-lilac">Balance due</p>
				<p className="mt-1 text-3xl font-medium tracking-tight">RM 440</p>
				<div className="my-4 h-1 overflow-hidden rounded-full bg-white/20"><div className="h-full w-[31.25%] bg-lilac" /></div>
				<p className="text-xs">RM 200 paid of RM 640</p>
			</div>
			<p className="mb-3 text-base font-semibold">Payment history</p>
			<div className="flex justify-between border-t border-ink/10 pt-3 font-medium">Deposit <span>RM 200</span></div>
			<p className="mt-1 text-xs text-ink-muted">8 Sep · Receipt #0142</p>
		</>
	);
}

export function StayPreview({ index, slug }: { index: number; slug: HomestaySlug }) {
	const screens = guides[slug].screens ?? systemScreens;
	const screen = screens[index];
	return (
		<figure className="mx-auto w-full max-w-[19rem] self-center">
			<div className="relative rounded-[2.9rem] border-2 border-zinc-500 bg-black p-[7px] shadow-[inset_0_0_0_1px_#ccc,0_24px_36px_-16px_#101b3145,0_5px_10px_#101b311a]">
				<div aria-hidden="true" className="absolute top-32 -left-1 h-10 w-0.5 rounded-l bg-zinc-600 shadow-[0_50px_#52525b]" />
				<div aria-hidden="true" className="absolute top-44 -right-1 h-16 w-0.5 rounded-r bg-zinc-600" />
				<div className="overflow-hidden rounded-[2.35rem] bg-white text-[13px]">
					<div aria-hidden="true" className="relative flex h-9 items-center justify-between px-6 text-xs font-semibold text-black">
						9:41
						<span className="absolute left-1/2 h-[22px] w-20 -translate-x-1/2 rounded-full bg-black" />
						<svg viewBox="0 0 54 12" className="w-12 fill-current">
							<path d="M0 11V8h3v3zm4 0V6h3v5zm4 0V4h3v7zm4 0V1h3v10zM18 4q7-6 14 0l-1.5 1.5q-5.5-4.5-11 0zM21 7q4-4 8 0l-1.5 1.5q-2.5-2-5 0zm2.5 2.5q1.5-1.5 3 0L25 11z"/>
							<rect x="35" y="1" width="17" height="10" rx="3" fill="none" stroke="currentColor" />
							<rect x="36.5" y="2.5" width="14" height="7" rx="1.5" />
						</svg>
					</div>
					<div className="flex items-center justify-between px-5 pt-2 pb-4">
						<span className="[&>span]:w-24"><Wordmark /></span>
						<span className="text-xs font-medium text-ink-muted">{screen.label}</span>
					</div>
					<div className="min-h-[27rem] px-4 pb-4">{'View' in screen ? <screen.View /> : <ExampleScreen example={screen} />}</div>
					<div aria-hidden="true" className="flex justify-around border-t border-ink/10 px-2 pt-3 text-[10px] font-medium">
						{screens.map(({ label, icon }, i) => (
							<label key={label} htmlFor={`stay-step-${i}`} className={`min-h-11 min-w-11 text-center hover:text-action ${i === index ? 'text-action' : 'text-ink-muted'}`}>
								<svg viewBox="0 0 24 24" className="mx-auto mb-1 size-5" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={icons[icon]} /></svg>
								{label}
							</label>
						))}
					</div>
					<div className="mx-auto mt-3 mb-2 h-1 w-24 rounded-full bg-black" />
				</div>
			</div>
			<figcaption className="sr-only">Example · {screen.label}</figcaption>
		</figure>
	);
}
