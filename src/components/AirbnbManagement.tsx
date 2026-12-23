import { airbnbTools, type AirbnbTool } from '../data/airbnbTools';
import { ToolWorkspace, ToolFeature } from './AirbnbWorkspace';
import type { Product } from '../data/products';
import { Wordmark } from './Wordmark';

const listings = [
	{
		name: 'Old Town Loft', photo: '/airbnb/loft.webp', guest: 'Sam', time: '6:42 pm',
		start: 4, nights: 3, payout: 1200, received: true, subject: 'Early arrival',
		message: 'Our train gets in at noon on Friday. Can we check in before 3?',
		reply: 'Check-in starts at 3 pm. I’ll let you know if the loft is ready earlier.',
	},
	{
		name: 'Skyline Studio', photo: '/airbnb/studio.webp', guest: 'Lina', time: '6:18 pm',
		start: 0, nights: 3, payout: 950, received: true, subject: 'Late checkout',
		message: 'Our flight is in the evening. Could we check out at noon on Thursday?',
		reply: 'Let me check the next arrival and confirm whether noon works.',
	},
	{
		name: 'Garden Flat', photo: '/airbnb/patio.webp', guest: 'Kai', time: '5:55 pm',
		start: 2, nights: 2, payout: 640, received: false, subject: 'Bag drop',
		message: 'We’re arriving early on Wednesday. Is there somewhere to leave our bags?',
		reply: 'You can leave your bags at reception from 11 am. Just show your booking.',
	},
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const tabs = ['Listings', 'Inbox', 'Replies', 'Payouts'];
const money = (value: number) => 'RM ' + value.toLocaleString('en-US');
const pending = listings.filter(item => !item.received);
const received = listings.reduce((sum, item) => sum + (item.received ? item.payout : 0), 0);

function Workspace({ index }: { index: number }) {
	return (
		<div className="overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-xl shadow-ink/5">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-4 py-5 sm:px-8">
				<span className="[&>span]:w-28"><Wordmark /></span>
				<p className="text-sm text-ink-muted">{['14–20 Sep', '3 conversations', 'Saved replies', 'September'][index]}</p>
			</div>
			<div className="grid items-center gap-3 px-4 py-4 text-xs text-ink-muted sm:grid-cols-[30%_1fr] sm:px-8">
				<span className="hidden sm:block">Listing</span>
				{index === 0 ? (
					<div className="grid grid-cols-7 text-center">
						{days.map((day, i) => <span key={day}>{day}<strong className="mt-1 block text-sm text-ink">{14 + i}</strong></span>)}
					</div>
				) : <span>{['', 'Latest message', 'Reply preview', 'Payout status'][index]}</span>}
			</div>
			{listings.map(item => (
				<div key={item.name} className="grid min-h-24 items-center gap-3 border-t border-ink/10 px-4 py-4 sm:grid-cols-[30%_1fr] sm:px-8">
					<div className="flex items-center gap-3">
						<img src={item.photo} alt="" loading="lazy" className="h-10 w-12 rounded-md object-cover sm:max-lg:hidden lg:h-14 lg:w-20" />
						<div>
							<p className="font-medium tracking-tight">{item.name}</p>
							<p className="text-xs text-ink-muted">{index === 2 ? item.subject : item.guest}</p>
						</div>
					</div>
					{index === 0 && (
						<div className="grid grid-cols-7 items-center">
							{days.map((day, i) => <div key={day} style={{ gridColumn: i + 1 }} className="row-start-1 h-12 border-l border-ink/10 last-of-type:border-r" />)}
							<span style={{ gridColumn: `${item.start + 1} / span ${item.nights}` }}
								className="row-start-1 mx-0.5 flex h-10 items-center justify-between rounded-lg bg-lilac px-2 text-sm font-medium text-action sm:px-4">
								{item.guest}<span className="hidden text-xs md:inline">{item.nights} nights</span>
								<span className="sr-only">From {days[item.start]} {14 + item.start} September for {item.nights} nights</span>
							</span>
						</div>
					)}
					{index === 1 && <div className="flex justify-between gap-4 text-sm"><p>{item.message}</p><span className="shrink-0 text-xs text-ink-muted">{item.time}</span></div>}
					{index === 2 && <p className="max-w-xl text-sm leading-relaxed">{item.reply}</p>}
					{index === 3 && (
						<div className="flex items-center justify-between text-sm">
							<span className={item.received ? 'text-success' : 'text-ink-muted'}>{item.received ? 'Received' : 'Pending'}</span>
							<strong className="text-base font-medium tabular-nums">{money(item.payout)}</strong>
						</div>
					)}
				</div>
			))}
		</div>
	);
}

function Dashboard({ steps, tool }: Pick<Product, 'steps'> & { tool?: AirbnbTool }) {
	return (
		<section aria-labelledby="workspace-title" className="bg-lilac">
			<div className="wrap py-12 md:py-16 lg:py-24">
				<div className="mb-7 md:mb-10 grid items-end gap-5 md:grid-cols-[1.4fr_1fr] lg:gap-20">
					<h2 className="editorial" id="workspace-title">{tool?.title ?? 'One week across three listings'}</h2>
					<p className="max-w-md leading-relaxed text-ink-muted lg:text-lg">{tool?.intro ?? 'Two guests ask about arriving early. Another wants a late checkout. Follow their stays from the calendar to the inbox, then check which payouts have arrived.'}</p>
				</div>
				<p className="text-xs text-ink-muted sm:hidden">Example workspace</p>
				<div role="radiogroup" aria-label="Example dashboard views" className="grid grid-cols-4 sm:grid-cols-[repeat(4,max-content)_1fr]">
					{steps.map((step, i) => (
						<div key={step.title} className="group contents">
							<label className="row-start-1 cursor-pointer border-b-2 border-ink/15 px-1 py-4 text-center text-sm font-medium text-ink-muted hover:text-action has-checked:border-action has-checked:text-action has-focus-visible:outline-2 sm:px-4 sm:text-base lg:px-7">
								<input type="radio" aria-controls={`workspace-${i}`} name="workspace" defaultChecked={i === 0} className="sr-only" />
								{tool?.stages[i].tab ?? tabs[i]}
							</label>
							<div id={`workspace-${i}`} className="col-span-full row-start-2 hidden group-has-checked:block">
								<div className="my-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
									<h3 className="text-lg font-semibold tracking-tight">{step.title}</h3>
									<p className="text-sm text-ink-muted sm:text-base">{step.body}</p>
								</div>
								{tool ? <ToolWorkspace tool={tool} index={i} /> : <Workspace index={i} />}
							</div>
						</div>
					))}
					<span className="row-start-1 hidden self-end border-b-2 border-ink/15 py-4 text-right text-sm text-ink-muted sm:block">Example workspace</span>
				</div>
			</div>
		</section>
	);
}

function FeaturePreview({ index }: { index: number }) {
	switch (index) {
		case 0:
			return (
				<div className="flex w-full items-center gap-5">
					<img alt="" src="/airbnb/bedroom.webp" loading="lazy" className="h-28 w-1/3 rounded-lg object-cover" />
					<div className="flex-1">
						<p className="text-sm font-medium">Old Town Loft</p>
						<div className="mt-3 grid grid-cols-5 text-center text-sm">
							{[16,17,18,19,20].map(day => <span key={day} className={day >= 18 ? 'bg-action py-2 last:rounded-r-lg [&:nth-child(3)]:rounded-l-lg' : 'py-2'}>{day}</span>)}
						</div>
						<p className="mt-2 text-xs text-ink-muted">Sam · 18–21 September</p>
					</div>
				</div>
			);
		case 1:
			return (
				<div className="w-full space-y-2 text-sm">
					<p className="w-fit rounded-xl rounded-bl-none bg-white px-4 py-3">Can we drop off our bags early?</p>
					<p className="ml-auto w-fit rounded-xl rounded-br-none bg-action px-4 py-3">Of course. Reception opens at 11 am.</p>
				</div>
			);
		case 2:
			return (
				<div className="w-full">
					<p className="text-sm text-ink-muted">Received in September</p>
					<p className="mt-1 text-3xl font-medium tracking-tight">{money(received)}</p>
					<div className="my-3 flex h-3 gap-1 overflow-hidden rounded-full">
						{listings.map(item => <span key={item.name} style={{ flex: item.payout }} className={item.received ? 'bg-action' : 'bg-ink/15'} />)}
					</div>
					<p className="text-xs text-ink-muted">{pending[0].name} · {money(pending[0].payout)} pending</p>
				</div>
			);
		case 3:
			return (
				<ul className="w-full divide-y divide-ink/10 text-sm">
					{['Arrivals this week','Guest conversations','Pending payouts'].map((label,i) => (
						<li key={label} className="flex justify-between py-2">{label}<strong className="font-medium text-action">{[listings.length, listings.length, pending.length][i]}</strong></li>
					))}
				</ul>
			);
		default:
			return <img src="/airbnb/host.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover object-[center_38%]" />;
	}
}

function Features({ features, tool }: Pick<Product, 'features'> & { tool?: AirbnbTool }) {
	return (
		<section className="wrap py-12 md:py-16 lg:py-24" aria-labelledby="features-title">
			<h2 className="editorial mb-7 md:mb-10" id="features-title">{tool?.label ?? 'Tools for hosting'}</h2>
			<div className="grid gap-x-6 gap-y-10 md:grid-cols-6">
				{features.map(({ title, body }, i) => (
					<article key={title} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
						<div className={`relative flex h-48 items-center overflow-hidden px-5 lg:h-56 lg:px-8 ${i === 1 ? 'bg-lilac' : 'bg-white'}`}>
							{tool ? <ToolFeature tool={tool} index={i} /> : <FeaturePreview index={i} />}
						</div>
						<h3 className="mt-5 text-xl font-medium tracking-tight">{title}</h3>
						<p className="mt-2 max-w-lg leading-relaxed text-ink-muted">{body}</p>
					</article>
				))}
			</div>
			{tool?.id !== 'direct' && (
				<div className="mt-10 flex items-center gap-6 text-sm font-medium">
					<a href="#demo" className="rounded-full bg-action px-5 py-3 hover:bg-action-deep">Book a demo ↘</a>
					<a href="/pricing" className="inline-flex min-h-11 items-center underline underline-offset-4">See pricing</a>
				</div>
			)}
		</section>
	);
}

function Conversations({ scenario, tool }: Pick<Product, 'scenario'> & { tool?: AirbnbTool }) {
	const conversations = tool?.threads.map((thread, i) => ({
		...thread, name: tool.name, time: ['9:15 am', '10:30 am', '2:15 pm'][i],
	})) ?? listings;
	return (
		<section className="bg-ink text-paper" aria-labelledby="scenario-title">
			<div className="wrap grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[2fr_3fr] lg:gap-16 lg:py-24">
				<div>
					<p className="mb-5 text-sm text-lilac">{scenario.label}</p>
					<h2 className="editorial" id="scenario-title">{scenario.heading}</h2>
					{scenario.paragraphs.map(text => <p key={text} className="mt-5 max-w-xl leading-relaxed text-paper/85">{text}</p>)}
				</div>
				<div role="radiogroup" aria-label="Sample guest conversations" className="grid grid-cols-3 overflow-hidden rounded-2xl bg-white text-ink sm:grid-cols-[35%_1fr]">
					{conversations.map(({ guest, name, message, reply, subject, time }, i) => (
						<div key={guest + subject} className="group contents">
							<label className="row-start-1 cursor-pointer border-b border-ink/10 p-3 text-center text-sm sm:text-base hover:bg-lilac has-checked:bg-lilac has-checked:text-action has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 sm:col-start-1 sm:row-auto sm:border-r sm:p-5 sm:text-left">
								<input type="radio" className="sr-only" name="guest" defaultChecked={i === (tool ? 0 : 1)} aria-controls={`thread-${i}`} />
								<span className="block font-medium">{guest}</span>
								<span className="mt-1 hidden text-sm sm:block">{name}</span>
								<span className="mt-1 hidden text-xs text-ink-muted sm:block">{subject}</span>
							</label>
							<div id={`thread-${i}`} className="col-span-full row-start-2 hidden p-5 group-has-checked:block sm:col-start-2 sm:row-span-3 sm:row-start-1 sm:p-7">
								<h3 className="border-b border-ink/10 pb-4 font-semibold">{guest} · {name}</h3>
								<p className="my-4 text-center text-xs text-ink-muted">{!tool && 'Sunday · '}{time}</p>
								<p className="mr-5 rounded-2xl rounded-bl-none bg-ink/5 px-4 py-3 text-sm">{message}</p>
								<p className="mt-4 ml-5 rounded-2xl rounded-br-none bg-action px-4 py-3 text-sm">{reply}</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export function AirbnbManagement({ product }: { product: Product }) {
	const { comparison } = product;
	const tool = airbnbTools[product.slug];
	return (
		<>
			<Dashboard tool={tool} steps={product.steps} />
			<Features tool={tool} features={product.features} />
			<Conversations tool={tool} scenario={product.scenario} />
			<section aria-labelledby="comparison-title" className="wrap py-12 md:py-16 lg:py-24">
				<h2 id="comparison-title" className="editorial mb-7 md:mb-10 max-w-3xl">{comparison.heading}</h2>
				<div className="grid gap-6 md:grid-cols-2">
					{(['without', 'withNoddingGate'] as const).map(key => (
						<div key={key} className={`p-6 lg:p-9 ${key === 'without' ? 'bg-white' : 'bg-lilac'}`}>
							<h3 className="mb-5 text-2xl font-medium tracking-tight">{key === 'without' ? 'Without NoddingGate' : 'With NoddingGate'}</h3>
							<dl>
								{comparison.rows.map(row => (
									<div key={row.topic} className="grid gap-1 border-t border-ink/15 py-4 last:pb-0 lg:grid-cols-[6rem_1fr]">
										<dt className="font-medium">{row.topic}</dt>
										<dd className="text-ink-muted">{row[key]}</dd>
									</div>
								))}
							</dl>
						</div>
					))}
				</div>
			</section>
		</>
	);
}
