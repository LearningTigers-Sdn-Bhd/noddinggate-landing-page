import { DemoContact } from './DemoContact';

export function DemoBanner({ topic, description }: { topic?: string; description: string }) {
	return (
		<section id="demo" aria-labelledby="demo-title" className="bg-action text-center text-white">
			<div className="wrap py-12 md:py-16 lg:py-24">
				<h2 id="demo-title" className="editorial">Book a demo</h2>
				<p className="mx-auto mt-5 mb-8 max-w-[48ch] text-lg leading-relaxed">{description}</p>
				<DemoContact banner topic={topic} />
			</div>
		</section>
	);
}
