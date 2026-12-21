export function Welcome() {
	return (
		<div className="welcome" aria-hidden="true">
			<svg className="welcome-house" viewBox="0 0 32 32" fill="currentColor">
				<path d="M2 14 16 3l14 11v1h-3v13h-6v-9a5 5 0 0 0-10 0v9H5V15H2z" />
			</svg>
			<div className="welcome-door" />
			<span data-greeting />
		</div>
	);
}
