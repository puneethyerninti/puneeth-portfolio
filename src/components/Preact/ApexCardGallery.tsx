import { useState } from "preact/hooks";

interface Screen {
	src: string;
	label: string;
}

const SCREENS: Screen[] = [
	{ src: "/showcase/apex-store.jpg", label: "Storefront" },
	{ src: "/showcase/apex-trading.jpg", label: "Trading & Cards" },
	{ src: "/showcase/apex-finance.jpg", label: "Wealth & Loans" },
];

const ApexCardGallery = () => {
	const [active, setActive] = useState(0);

	return (
		<div class="relative aspect-[16/10] w-full rounded-[6px] overflow-hidden bg-[var(--bg-surface)] border border-[var(--hairline)] p-3 flex items-center justify-between gap-3">
			<a
				href="/projects/apex-super-app/"
				class="h-full aspect-[9/16] rounded-[4px] overflow-hidden border border-[var(--hairline-strong)] bg-black shrink-0"
				aria-label={`APEX ${SCREENS[active].label}`}
			>
				<img
					src={SCREENS[active].src}
					alt={`APEX ${SCREENS[active].label}`}
					class="w-full h-full object-cover object-top transition-opacity duration-200"
				/>
			</a>

			<div class="flex-1 h-full flex flex-col justify-between py-1 min-w-0">
				<div class="space-y-1">
					<p class="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
						Client Super-App · 3 Screens
					</p>
					<p class="font-display text-sm font-medium text-[var(--ink-primary)] truncate">
						{SCREENS[active].label}
					</p>
				</div>

				<div class="grid grid-cols-3 gap-2">
					{SCREENS.map((scr, idx) => (
						<button
							key={scr.label}
							type="button"
							onClick={() => setActive(idx)}
							onPointerEnter={() => setActive(idx)}
							class={`relative aspect-[9/14] rounded-[3px] overflow-hidden border transition-all cursor-pointer ${
								active === idx
									? "border-[var(--accent)] opacity-100"
									: "border-[var(--hairline)] opacity-55 hover:opacity-90"
							}`}
							aria-label={`Preview ${scr.label}`}
						>
							<img
								src={scr.src}
								alt={scr.label}
								class="w-full h-full object-cover object-top"
							/>
						</button>
					))}
				</div>
			</div>
		</div>
	);
};

export default ApexCardGallery;
