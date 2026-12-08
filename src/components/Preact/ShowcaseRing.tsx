import { useState } from "preact/hooks";
import CircularCarousel, {
	type CircularCarouselItem,
	type CircularCarouselPreset,
} from "./CircularCarousel";

const SHOWCASE_ITEMS: CircularCarouselItem[] = [
	{
		src: "/showcase/lamborghini-svj.jpg",
		alt: "Lamborghini Aventador SVJ 3D spatial web configurator",
		title: "Lamborghini SVJ",
		subtitle: "Next.js 16 · Three.js · React Three Fiber",
		slug: "lamborghini-configurator",
		href: "/projects/lamborghini-configurator/",
	},
	{
		src: "/showcase/objekta.jpg",
		alt: "OBJEKTA collaborative 3D design studio viewport and material library",
		title: "OBJEKTA",
		subtitle: "Three.js · Yjs CRDT · WebSockets",
		slug: "objekta-3d-design-studio",
		href: "/projects/objekta-3d-design-studio/",
	},
	{
		src: "/showcase/docuchat.jpg",
		alt: "DocuChat AI Document Research workspace with cited evidence",
		title: "DocuChat",
		subtitle: "FastAPI · ONNX · pgvector",
		slug: "docuchat-ai-document-research",
		href: "/projects/docuchat-ai-document-research/",
	},
	{
		src: "/showcase/apex-store.jpg",
		alt: "APEX Client Storefront super-app interface",
		title: "APEX Store",
		subtitle: "Client Super-App · Commerce & Cart",
		slug: "apex-super-app",
		href: "/projects/apex-super-app/",
	},
	{
		src: "/showcase/apex-trading.jpg",
		alt: "APEX Trading Company credit cards and mutual funds view",
		title: "APEX Trading Hub",
		subtitle: "Client Super-App · AMFI & Credit Cards",
		slug: "apex-super-app",
		href: "/projects/apex-super-app/",
	},
	{
		src: "/showcase/apex-finance.jpg",
		alt: "APEX Finance investments, loans, insurance, and PAN services",
		title: "APEX Financial Services",
		subtitle: "Client Super-App · Wealth & Loans",
		slug: "apex-super-app",
		href: "/projects/apex-super-app/",
	},
];

const PRESET_LABELS: { id: CircularCarouselPreset; label: string }[] = [
	{ id: "cylinder", label: "Cylinder" },
	{ id: "orbit", label: "Orbit" },
	{ id: "wheel", label: "Wheel" },
	{ id: "panorama", label: "Panorama" },
];

const ShowcaseRing = () => {
	const [preset, setPreset] = useState<CircularCarouselPreset>("cylinder");
	const [activeIndex, setActiveIndex] = useState(0);

	const activeItem = SHOWCASE_ITEMS[activeIndex] || SHOWCASE_ITEMS[0];

	const handleItemClick = (item: CircularCarouselItem) => {
		if (item.slug) {
			const el = document.querySelector(`[data-project-chapter="${item.slug}"]`);
			el?.scrollIntoView({ behavior: "smooth", block: "center" });
		}
	};

	return (
		<div className="space-y-3">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div className="flex flex-wrap items-center gap-1 rounded-[4px] border border-[var(--hairline)] bg-[var(--bg-surface)] p-1 font-mono text-[11px]">
					{PRESET_LABELS.map((opt) => {
						const isActive = preset === opt.id;
						return (
							<button
								key={opt.id}
								type="button"
								onClick={() => setPreset(opt.id)}
								className={`px-3 py-1 rounded-[3px] transition-colors cursor-pointer ${
									isActive
										? "bg-[var(--ink-primary)] text-[var(--bg-page)] font-semibold"
										: "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
								}`}
							>
								{opt.label}
							</button>
						);
					})}
				</div>

				<div className="flex items-center gap-4 font-mono text-xs text-[var(--ink-muted)]">
					<span className="hidden sm:inline">Drag or flick · Click card to jump</span>
					{activeItem?.href && (
						<a
							href={activeItem.href}
							className="link-draw text-[var(--accent)] font-medium"
						>
							<span>Open Case Study ↗</span>
						</a>
					)}
				</div>
			</div>

			<div className="relative w-full h-[380px] sm:h-[420px]">
				<CircularCarousel
					items={SHOWCASE_ITEMS}
					preset={preset}
					intro="none"
					cardWidth={205}
					aspectRatio={0.96}
					gap={26}
					speed={12}
					fadeColor="var(--bg-page)"
					cornerRadius={6}
					captions
					onChange={setActiveIndex}
					onItemClick={handleItemClick}
				/>
			</div>
		</div>
	);
};

export default ShowcaseRing;
