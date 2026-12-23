import { enquiryUrl } from '../data/enquiry';

const phone = import.meta.env.PUBLIC_DEMO_WHATSAPP?.trim().replace(/[+ ()-]/g, '');
const email = import.meta.env.PUBLIC_DEMO_EMAIL?.trim();

function ContactIcon({ channel }: { channel: 'form' | 'whatsapp' | 'email' }) {
	return (
		<svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
			{channel === 'form' ? (
				<path d="M5 2.5h9l5 5v14H5ZM14 2.5v5h5M8.5 12.5h7M8.5 16.5h5" />
			) : channel === 'whatsapp' ? (
				<>
					<path d="M4 17a9.5 9.5 0 1 1 3.1 3L2.5 21.5Z" />
					<path fill="currentColor" stroke="none" d="M8.2 6.7c.4-.3 1-.2 1.2.2l1.2 2.7c.1.3 0 .6-.2.9l-.8 1c.9 1.6 2 2.6 3.6 3.3l1-1.2c.2-.3.6-.4.9-.2l2.5 1.2c.4.2.4.5.3.9-.3 1.6-1.7 2.4-3.2 2.1-3.5-.7-7.6-4.4-8-7.9-.1-1.2.5-2.4 1.5-3Z" />
				</>
			) : (
				<>
					<rect x="2" y="4.5" width="20" height="15" rx="2.5" />
					<path d="m3 6 9 7 9-7" />
				</>
			)}
		</svg>
	);
}

export function DemoContact({ topic = 'NoddingGate', banner = false, form = true }: { topic?: string; banner?: boolean; form?: boolean }) {
	const body = encodeURIComponent(`Hi NoddingGate! I'm interested in ${topic}. Could we arrange a demo?`);
	const channels = [
		...(form && enquiryUrl ? [{ channel: 'form', label: 'Fill in the form', href: '/demo#demo' }] as const : []),
		{ channel: 'whatsapp', label: 'WhatsApp us', href: phone && /^[1-9]\d{6,14}$/.test(phone) ? `https://wa.me/${phone}?text=${body}` : null },
		{ channel: 'email', label: 'Email us', href: email && /^[\w.+-]+@[\w.-]+\.[a-z]+$/i.test(email) ? `mailto:${email}?subject=${encodeURIComponent('Demo enquiry — ' + topic)}&body=${body}` : null },
	] as const;
	const available = channels.some(item => item.href);
	// The enquiry form is already on the page, so there is nothing to apologise for.
	if (!available && !form && enquiryUrl) return null;
	return (
		<div className={banner ? "mx-auto grid max-w-xs gap-3 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center" : `grid w-full gap-3 self-center ${form ? "" : "sm:grid-cols-2 sm:gap-y-1"}`}>
			<p className={banner ? (available ? "sr-only" : "order-last w-full text-sm text-lilac") : "col-span-full mb-2 text-lg font-medium"}>
				{available ? (form || !enquiryUrl ? 'How would you like to get in touch?' : 'Rather talk now?') : 'Demo enquiries are temporarily unavailable.'}
			</p>
			{channels.map(({ channel, label, href }) => href ? (
				<a key={label} href={href} className={banner ? "inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/60 px-6 font-medium first-of-type:bg-white first-of-type:text-ink hover:underline" : "flex min-h-14 items-center gap-3 rounded-xl bg-white px-5 font-medium text-ink first-of-type:bg-action first-of-type:text-white hover:underline"}>
					<ContactIcon channel={channel} /> {label} <span className="ml-auto" aria-hidden="true">{channel === 'form' ? '→' : '↗'}</span>
				</a>
			) : !available && (
				<button key={label} disabled className={banner ? "inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/50 px-6 font-medium text-lilac" : "flex items-center gap-3 min-h-14 rounded-xl border border-ink/20 px-5 text-left font-medium text-ink-muted"}>
					<ContactIcon channel={channel} /> {label}
				</button>
			))}
		</div>
	);
}
