import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import type { Option } from '../data/enquiry';

type SelectProps = {
	id: string;
	name: string;
	options: Option[];
	defaultValue?: string;
	required?: boolean;
	placeholder?: string;
	className?: string;
	onChange?: () => void;
	'aria-invalid'?: boolean;
	'aria-describedby'?: string;
};

const listHeight = 296;
const headerHeight = 84;

/** Focus stays on the button while the list is open, so screen readers follow aria-activedescendant. */
export function Select({ id, name, options, defaultValue = '', required, placeholder = 'Select…', className = '', onChange, ...aria }: SelectProps) {
	// An optional field needs a way back to empty.
	const items: Option[] = required ? options : [['', placeholder], ...options];
	const button = useRef<HTMLButtonElement>(null);
	const list = useRef<HTMLDivElement>(null);
	const typed = useRef({ text: '', at: 0 });
	const [value, setValue] = useState(defaultValue);
	const [open, setOpen] = useState(false);
	const [above, setAbove] = useState(false);
	const [active, setActive] = useState(0);
	const selected = items.findIndex(([item]) => item === value);

	// On short screens neither side may have room, so bring the whole list into view.
	useEffect(() => {
		if (open) list.current?.scrollIntoView({ block: 'nearest' });
	}, [open]);
	useEffect(() => {
		if (open) list.current?.children[active]?.scrollIntoView({ block: 'nearest' });
	}, [open, active]);

	function show() {
		const { top, bottom } = button.current!.getBoundingClientRect();
		const below = window.innerHeight - bottom;
		setAbove(below < listHeight && top - headerHeight > below);
		setActive(Math.max(selected, 0));
		setOpen(true);
		// Safari does not focus a button on click.
		button.current!.focus();
	}

	function choose(index: number) {
		setValue(items[index][0]);
		setOpen(false);
		if (index !== selected) onChange?.();
	}

	function findTyped(key: string) {
		const now = Date.now();
		const text = (now - typed.current.at < 700 ? typed.current.text : '') + key.toLowerCase();
		typed.current = { text, at: now };
		// Repeating one letter steps through its matches, as a native select does.
		const repeated = [...text].every(letter => letter === text[0]);
		const query = repeated ? text[0] : text;
		const from = Math.max(open ? active : selected, 0) + (repeated ? 1 : 0);
		for (let i = 0; i < items.length; i++) {
			const index = (from + i) % items.length;
			if (items[index][0] && items[index][1].toLowerCase().startsWith(query)) return index;
		}
		return -1;
	}

	function onKeyDown(event: KeyboardEvent) {
		const { key } = event;
		if (event.ctrlKey || event.metaKey) return;
		const typing = Date.now() - typed.current.at < 700;
		if (key.length === 1 && (key !== ' ' || typing)) {
			event.preventDefault();
			const match = findTyped(key);
			if (!open) show();
			if (match >= 0) setActive(match);
			return;
		}
		if (!open) {
			if (['Enter', ' ', 'ArrowDown', 'ArrowUp'].includes(key)) {
				event.preventDefault();
				show();
			}
			return;
		}
		if (key === 'Tab') return choose(active);
		const last = items.length - 1;
		const moves: Record<string, () => void> = {
			ArrowDown: () => setActive(Math.min(active + 1, last)),
			ArrowUp: () => setActive(Math.max(active - 1, 0)),
			Home: () => setActive(0),
			End: () => setActive(last),
			Enter: () => choose(active),
			' ': () => choose(active),
			Escape: () => setOpen(false),
		};
		if (!moves[key]) return;
		event.preventDefault();
		moves[key]();
	}

	return (
		<div className="relative">
			<input type="hidden" name={name} value={value} />
			<button
				{...aria}
				ref={button}
				id={id}
				name={name}
				type="button"
				role="combobox"
				value={value}
				aria-required={required}
				aria-haspopup="listbox"
				aria-expanded={open}
				aria-controls={open ? `${id}-list` : undefined}
				aria-activedescendant={open ? `${id}-${active}` : undefined}
				onClick={() => open ? setOpen(false) : show()}
				onKeyDown={onKeyDown}
				// Space acts on key down. Without this its key up would also click the button.
				onKeyUp={event => event.key === ' ' && event.preventDefault()}
				onBlur={() => setOpen(false)}
				className={`flex items-center justify-between gap-3 text-left ${className}`}
			>
				<span className="truncate">{items[selected]?.[1] ?? placeholder}</span>
				<svg aria-hidden="true" className={`size-4.5 shrink-0 motion-safe:transition-transform ${open ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
					<path d="m6 9 6 6 6-6" />
				</svg>
			</button>
			{open && (
				<div
					ref={list}
					id={`${id}-list`}
					role="listbox"
					aria-labelledby={`${id}-label`}
					// Keep focus on the button so its blur does not close the list first.
					onMouseDown={event => event.preventDefault()}
					className={`absolute inset-x-0 z-20 max-h-72 overflow-y-auto overscroll-contain rounded-xl border border-line bg-white p-1.5 shadow-xl shadow-ink/15 ${above ? 'bottom-full mb-1.5' : 'top-full mt-1.5'}`}
				>
					{items.map(([item, label], index) => (
						<div
							key={item}
							id={`${id}-${index}`}
							role="option"
							aria-selected={index === selected}
							onMouseMove={() => setActive(index)}
							onClick={() => choose(index)}
							className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 leading-snug ${index === active ? 'bg-lilac text-action' : ''} ${index === selected ? 'font-medium' : ''} ${item ? '' : 'text-ink-muted'}`}
						>
							{label}
							{item && index === selected && (
								<svg aria-hidden="true" className="size-4.5 shrink-0 text-action" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
									<path d="m5 12.5 4.5 4.5L19 7.5" />
								</svg>
							)}
						</div>
					))}
				</div>
			)}
		</div>
	);
}
