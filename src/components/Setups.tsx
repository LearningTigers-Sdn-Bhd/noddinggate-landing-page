const setups = [
	{
		id: 'setup-homestay',
		photo: 'host-homestay',
		audience: 'Homestay owner',
		count: '5 units',
		title: 'Five units, one host, no notebook',
		paragraphs: [
			'A guest books through chat and asks whether a deposit is needed. The booking, the deposit status and the conversation sit in one place, so the answer does not depend on remembering which app you used.',
			'Before the arrival, check-in steps go into the same thread. On the day, the calendar shows who is arriving, who is leaving and which booking still needs attention.',
		],
	},
	{
		id: 'setup-airbnb',
		photo: 'host-airbnb',
		audience: 'Airbnb host',
		count: '3 listings',
		title: 'Three listings beside a day job',
		paragraphs: [
			'You run three listings alongside work. Replies to the same arrival questions stay in one inbox, and the calendar shows stays across every listing so a late checkout on one does not collide with the next check-in.',
			'Income for each listing sits in one view at month end, instead of being pieced together from separate payout emails.',
		],
	},
	{
		id: 'setup-manager',
		photo: 'host-manager',
		audience: 'Property manager',
		count: '25 units',
		title: 'A portfolio without the tab maze',
		paragraphs: [
			'Your team looks after 25 units for several owners. The portfolio calendar shows every unit at once, and guest conversations stay attached to the booking they belong to.',
			'When an owner asks how the month went, the owner report is ready without copying numbers between tabs.',
		],
	},
];

export function Setups() {
	return (
		<section id="setups" aria-labelledby="setups-title" className="bg-white py-14 lg:py-24">
			<div className="wrap">
				<h2 id="setups-title" className="editorial">Three ways hosts use NoddingGate</h2>
				<div role="radiogroup" aria-label="Host type" className="mt-8 grid grid-cols-3 md:grid-cols-[auto_auto_auto_1fr] md:gap-x-10">
					{setups.map((setup, index) => (
						<div className="group contents" key={setup.id}>
							<label className="flex min-h-16 cursor-pointer items-center justify-center border-b-2 border-transparent px-1 text-center text-sm font-medium text-ink-muted hover:text-ink has-checked:border-action has-checked:text-action has-focus-visible:outline-2 has-focus-visible:outline-action sm:text-base">
								<input type="radio" name="host-example" className="sr-only" defaultChecked={index === 0} value={setup.id} aria-controls={setup.id} />
								{setup.audience}
							</label>
							<article id={setup.id} className="col-span-full row-start-2 hidden items-center gap-7 border-t border-ink/15 pt-8 group-has-checked:grid md:grid-cols-2 md:gap-12 lg:gap-20 lg:pt-12">
								<img src={'/noddinggate-' + setup.photo + '.webp'} alt="" width="1448" height="1086" loading="lazy"
									className="aspect-video w-full object-cover md:aspect-auto md:h-0 md:min-h-full lg:min-h-[28rem]" />
								<div className="max-w-[55ch]">
									<p className="editorial text-5xl text-action lg:text-7xl">{setup.count}</p>
									<h3 className="mt-5 text-2xl font-medium tracking-tight lg:text-3xl">{setup.title}</h3>
									{setup.paragraphs.map(paragraph => (
										<p key={paragraph} className="mt-4 leading-relaxed text-ink-muted">{paragraph}</p>
									))}
								</div>
							</article>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
