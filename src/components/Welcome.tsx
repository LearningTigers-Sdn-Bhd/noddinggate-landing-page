export function Welcome() {
	return (
		<div className="welcome" aria-hidden="true">
			<svg className="welcome-gate" viewBox="108 121 572 560" fill="none" strokeWidth="46.5" strokeLinecap="round">
				<path stroke="#1e1b4b" d="M347.5 298v358M657 298v358M130.8 547a108.5 108.5 0 1 0 217 0 108.5 108.5 0 1 0-217 0M440 547a108.5 108.5 0 1 0 217 0 108.5 108.5 0 1 0-217 0" />
				<path className="welcome-arch" pathLength="1" stroke="#ff7a3d" d="M347.5 298.5a154.75 154.75 0 0 1 309.5 0" />
			</svg>
			<span data-greeting />
		</div>
	);
}
