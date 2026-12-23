import { useEffect, useRef, useState } from 'react';
import type { FormEvent, InputHTMLAttributes, ReactNode } from 'react';
import { departments, enquiryUrl, interests, propertyTypes, timelines } from '../data/enquiry';
import type { Option } from '../data/enquiry';
import { Select } from './Select';

type Errors = Record<string, string[] | undefined>;

const control = 'min-h-11 sm:min-h-12 w-full rounded-xl border border-line bg-white px-3.5 text-base text-ink sm:px-4 placeholder:text-ink-muted aria-invalid:border-error';

const steps = [
	{ label: 'Needs', title: 'What do you need?', hint: 'Pick everything you would like priced. Not sure? Choose consulting.', fields: ['interests', 'timeline', 'current_system'] },
	{ label: 'Property', title: 'Tell us about your property', hint: 'So the walkthrough and quote fit your setup.', fields: ['property_type', 'hotel_name', 'room_count', 'location_count', 'country_code', 'location'] },
	{ label: 'Contact', title: 'How do we reach you?', hint: 'Last step. We’ll reply by email or phone.', fields: ['name', 'email', 'phone', 'department', 'job_title', 'message'] },
];

function Field({ name, label, required, errors, wide, children }: {
	name: string; label: string; required?: boolean; errors: Errors; wide?: boolean; children: ReactNode;
}) {
	return (
		<div className={wide ? 'min-w-0 sm:col-span-2' : 'min-w-0'}>
			<label id={`enquiry-${name}-label`} htmlFor={`enquiry-${name}`} className="mb-1 block text-[.8125rem] font-medium sm:mb-1.5 sm:text-sm">
				{label} {!required && <span className="font-normal text-ink-muted">(optional)</span>}
			</label>
			{children}
			<FieldError name={name} errors={errors} />
		</div>
	);
}

function FieldError({ name, errors }: { name: string; errors: Errors }) {
	return errors[name] && <p id={`enquiry-${name}-error`} className="mt-1.5 text-sm text-error">{errors[name][0]}</p>;
}

function describe(name: string, errors: Errors) {
	return {
		id: `enquiry-${name}`,
		name,
		'aria-invalid': !!errors[name],
		'aria-describedby': errors[name] ? `enquiry-${name}-error` : undefined,
	};
}

function TextField({ name, label, errors, wide, ...input }: {
	name: string; label: string; errors: Errors; wide?: boolean;
} & InputHTMLAttributes<HTMLInputElement>) {
	return (
		<Field name={name} label={label} required={input.required} errors={errors} wide={wide}>
			<input {...describe(name, errors)} {...input} className={control} />
		</Field>
	);
}

function SelectField({ name, label, errors, onChange, ...select }: {
	name: string; label: string; errors: Errors; options: Option[]; required?: boolean; defaultValue?: string; onChange: (name: string) => void;
}) {
	return (
		<Field name={name} label={label} required={select.required} errors={errors}>
			<Select {...describe(name, errors)} {...select} onChange={() => onChange(name)} className={control} />
		</Field>
	);
}

export function EnquiryForm({ countries }: { countries: Option[] }) {
	const form = useRef<HTMLFormElement>(null);
	const thanks = useRef<HTMLHeadingElement>(null);
	const [status, setStatus] = useState<'loading' | 'ready' | 'sending' | 'sent'>('loading');
	const heading = useRef<HTMLHeadingElement>(null);
	const openedStep = useRef(0);
	const keepFocus = useRef(false);
	const [step, setStep] = useState(0);
	const [errors, setErrors] = useState<Errors>({});
	const [failure, setFailure] = useState('');

	// The button stays off until the script runs, so a native submit never puts contact details in the URL.
	useEffect(() => setStatus('ready'), []);
	useEffect(() => {
		if (status === 'sent') thanks.current?.focus();
	}, [status]);
	useEffect(() => {
		if (keepFocus.current) {
			keepFocus.current = false;
			return;
		}
		const invalid = form.current?.querySelector<HTMLElement>('fieldset:not([hidden]) [aria-invalid="true"]');
		if (invalid) invalid.focus();
		else if (openedStep.current !== step) heading.current?.focus();
		openedStep.current = step;
	}, [errors, step]);

	// Fixing one field must not move focus to the next field with an error.
	function clearError(name: string) {
		if (!errors[name]) return;
		keepFocus.current = true;
		setErrors({ ...errors, [name]: undefined });
	}

	async function submit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		if (status !== 'ready' || !enquiryUrl) return;
		const data = new FormData(event.currentTarget);
		setFailure('');
		if (step === 0 && !data.has('interests[]')) {
			setErrors({ interests: ['Pick at least one.'] });
			return;
		}
		// The form is noValidate because browsers cannot point at a required field in a hidden step.
		const controls = event.currentTarget.querySelectorAll<HTMLInputElement | HTMLButtonElement>('fieldset:not([hidden]) :is(input, textarea, [role="combobox"])');
		for (const field of controls) {
			if (field.getAttribute('aria-required') === 'true' && !field.value) {
				setErrors({ [field.name]: ['Choose an option.'] });
				return;
			}
			if (!field.reportValidity()) return;
		}
		setErrors({});
		if (step < steps.length - 1) {
			setStep(step + 1);
			return;
		}
		setStatus('sending');
		try {
			const response = await fetch(enquiryUrl, {
				method: 'POST',
				headers: { Accept: 'application/json' },
				body: data,
				signal: AbortSignal.timeout(20_000),
			});
			if (response.ok) {
				setStatus('sent');
				return;
			}
			if (response.status === 422) {
				const found: Errors = (await response.json()).errors ?? {};
				const failed = steps.findIndex(({ fields }) => fields.some(name => found[name]));
				setErrors(found);
				if (failed >= 0) setStep(failed);
				setFailure('Please check your details and try again.');
			} else {
				setFailure(response.status === 429
					? 'Too many tries. Wait a minute, then send it again.'
					: 'We couldn’t send your enquiry. Your details are still here, so please try again.');
			}
		} catch {
			setFailure('We couldn’t confirm that your enquiry was sent. Check your connection and try again.');
		}
		setStatus('ready');
	}

	if (status === 'sent') {
		return (
			<div className="rounded-2xl bg-white p-6 md:p-10">
				<h2 ref={thanks} tabIndex={-1} className="text-3xl font-semibold tracking-tight outline-none">Thank you. We have your details.</h2>
				<p className="mt-4 max-w-[44ch] text-lg leading-relaxed">We’ll read them, then email or call you to arrange your walkthrough.</p>
			</div>
		);
	}

	return (
		<form ref={form} noValidate onSubmit={submit} aria-label="Demo and quote request" className="grid gap-5 rounded-2xl bg-white p-4 sm:gap-6 sm:p-5 md:p-8">
			<noscript><p className="font-medium">This form needs JavaScript. You can still reach us with the contact links on this page.</p></noscript>

			<div>
				<ol aria-label="Form steps" className="flex items-center gap-2 text-sm">
					{steps.map(({ label }, i) => (
						<li key={label} aria-current={i === step ? 'step' : undefined} className="flex items-center gap-2 not-last:after:h-px not-last:after:w-4 not-last:after:bg-line sm:not-last:after:w-10">
							<span className={`grid size-6 shrink-0 text-xs sm:size-7 sm:text-sm place-items-center rounded-full border font-medium ${i < step ? 'border-action bg-action text-white' : i === step ? 'border-action text-action' : 'border-line text-ink-muted'}`}>
								{i < step ? <span aria-hidden="true">✓</span> : i + 1}
							</span>
							<span className={i === step ? 'font-medium' : 'text-ink-muted max-sm:sr-only'}>{label}{i < step && <span className="sr-only"> (done)</span>}</span>
						</li>
					))}
				</ol>
				<h2 id="enquiry-step" ref={heading} tabIndex={-1} className="mt-4 text-xl font-semibold sm:mt-5 sm:text-2xl tracking-tight outline-none md:text-3xl">{steps[step].title}</h2>
				<p id="enquiry-step-hint" className="mt-1 text-[.8125rem] text-ink-muted sm:text-sm">{steps[step].hint}</p>
			</div>

			<fieldset hidden={step !== 0} aria-labelledby="enquiry-step" aria-describedby="enquiry-step-hint enquiry-interests-error" className="min-w-0 sm:min-h-84">
				<div className="grid gap-2 min-[22rem]:grid-cols-2">
					{interests.map(([value, label]) => (
						<label key={value} className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-line px-3 py-1.5 text-[.8125rem] sm:min-h-12 sm:gap-3 sm:px-4 sm:py-2 sm:text-[.9375rem] leading-snug has-checked:border-action has-checked:bg-lilac">
							<input type="checkbox" name="interests[]" value={value} onChange={() => clearError('interests')} aria-invalid={!!errors.interests} className="size-4 shrink-0 accent-action sm:size-4.5" />
							{label}
						</label>
					))}
				</div>
				<FieldError name="interests" errors={errors} />
				<div className="mt-4 grid gap-3.5 sm:grid-cols-2 sm:gap-4">
					<SelectField name="timeline" label="When do you want to go live?" options={timelines} errors={errors} onChange={clearError} />
					<TextField name="current_system" label="Current system" placeholder="e.g. Excel, another PMS" maxLength={150} errors={errors} />
				</div>
			</fieldset>

			<fieldset hidden={step !== 1} aria-labelledby="enquiry-step" className="min-w-0 sm:min-h-84">
				<div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
					<SelectField name="property_type" label="Property type" options={propertyTypes} required errors={errors} onChange={clearError} />
					<TextField name="hotel_name" label="Property name" autoComplete="organization" maxLength={150} required errors={errors} />
					<TextField name="room_count" label="Number of rooms / units" type="number" inputMode="numeric" min={1} max={9999} required errors={errors} />
					<TextField name="location_count" label="Number of locations" type="number" inputMode="numeric" min={1} max={9999} required errors={errors} />
					<SelectField name="country_code" label="Country" options={countries} defaultValue="MY" required errors={errors} onChange={clearError} />
					<TextField name="location" label="State / city" placeholder="e.g. Kota Kinabalu, Sabah" maxLength={255} errors={errors} />
				</div>
			</fieldset>

			<fieldset hidden={step !== 2} aria-labelledby="enquiry-step" className="min-w-0 sm:min-h-84">
				<div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
					<TextField name="name" label="Name" autoComplete="name" maxLength={120} required wide errors={errors} />
					<TextField name="email" label="Email" type="email" autoComplete="email" maxLength={255} required errors={errors} />
					<TextField name="phone" label="Mobile" type="tel" autoComplete="tel" placeholder="+60 12-345 6789" maxLength={30} required errors={errors} />
					<SelectField name="department" label="Department" options={departments} required errors={errors} onChange={clearError} />
					<TextField name="job_title" label="Job title" autoComplete="organization-title" placeholder="e.g. Owner, host" maxLength={120} required errors={errors} />
					<Field name="message" label="Remarks and message" errors={errors} wide>
						<textarea {...describe('message', errors)} rows={2} maxLength={2000} placeholder="Anything that helps us quote: number of doors, deadlines, questions" className={`${control} py-3`} />
					</Field>
				</div>
			</fieldset>

			{/* Honeypot: people never see it, bots fill it. */}
			<div hidden>
				<label>Leave this empty <input name="website" type="text" tabIndex={-1} autoComplete="off" /></label>
			</div>

			<div>
				<p hidden={step < steps.length - 1} className="mb-4 text-[.8125rem] leading-relaxed text-ink-muted sm:text-sm">By sending this you agree that NoddingGate may contact you about your enquiry.</p>
				<p role="alert" className="text-sm font-medium text-error not-empty:mb-4">{failure}</p>
				<div className="flex gap-3">
					{step > 0 && (
						<button type="button" disabled={status === 'sending'} onClick={() => { setErrors({}); setFailure(''); setStep(step - 1); }} className="min-h-11 rounded-full border border-line px-4 font-medium max-sm:text-[.9375rem] sm:min-h-12 sm:px-6 enabled:hover:bg-lilac">
							Back
						</button>
					)}
					<button type="submit" disabled={status !== 'ready'} className="ml-auto min-h-11 rounded-full bg-action px-5 max-sm:text-[.9375rem] sm:min-h-12 whitespace-nowrap sm:min-w-36 sm:px-6 font-medium text-white enabled:hover:bg-action-deep disabled:opacity-70">
						{status === 'sending' ? 'Sending…' : step < steps.length - 1 ? 'Continue' : 'Request demo'}
					</button>
				</div>
			</div>
		</form>
	);
}
