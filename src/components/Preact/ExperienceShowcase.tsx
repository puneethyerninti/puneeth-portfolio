import { useEffect, useRef, useState } from "preact/hooks";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RoleItem {
	id: string;
	dates: string;
	company: string;
	location: string;
	role: string;
	badge: string;
	bullets: string[];
	stack: string[];
	links?: {
		label: string;
		href: string;
	}[];
}

const ROLES: RoleItem[] = [
	{
		id: "sesha-sai",
		dates: "Jun 2026 – Sep 2026",
		company: "Sree Sesha Sai Constructions & Projects",
		location: "Visakhapatnam, AP",
		role: "Backend Developer",
		badge: "Production",
		bullets: [
			"Engineered backend services for two applications, Rivan Reality and Momentra, using FastAPI, MongoDB, Firebase Authentication, and REST APIs.",
			"Designed RESTful APIs for property management, bookings, CRM workflows, site visits, notifications, and service requests across customer, agent, and admin portals.",
			"Implemented Firebase Phone Authentication, JWT session management, and role-based access control (RBAC) for secure multi-role workflows.",
			"Improved backend performance through MongoDB indexing and query optimization, asynchronous processing, WebSocket updates, and Render deployment.",
		],
		stack: ["FastAPI", "MongoDB", "Firebase Auth", "RBAC", "WebSockets", "Render"],
		links: [
			{ label: "rivanreality.com", href: "https://rivanreality.com/" },
			{ label: "momentraindia.com", href: "https://www.momentraindia.com/" },
		],
	},
	{
		id: "eduskills",
		dates: "Jul 2025 – Sep 2025",
		company: "EduSkills / AICTE",
		location: "Remote",
		role: "AI-ML Virtual Intern",
		badge: "Internship",
		bullets: [
			"Worked on machine learning workflows covering data preprocessing, model training, and evaluation.",
			"Built a text-to-image generator using pretrained diffusion models and an object detection model evaluated on sample datasets.",
		],
		stack: ["Python", "Diffusion Models", "Object Detection", "Model Evaluation"],
	},
	{
		id: "apssdc",
		dates: "Apr 2025 – Jun 2025",
		company: "APSSDC",
		location: "Remote",
		role: "Web Development Intern",
		badge: "Internship",
		bullets: [
			"Developed Django applications with clean URL routing, templates, ORM models, and CRUD functionality.",
			"Built reusable backend patterns and admin management workflows during the internship.",
		],
		stack: ["Python", "Django", "Django ORM", "Admin Workflows"],
	},
];

const ExperienceShowcase = () => {
	const [activeIdx, setActiveIdx] = useState(0);
	const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
	const rootRef = useRef<HTMLDivElement>(null);
	const cardRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);

	const active = ROLES[activeIdx] || ROLES[0];

	useEffect(() => {
		const root = rootRef.current;
		if (!root) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const ctx = gsap.context(() => {
			gsap.from("[data-exp-rail]", {
				y: 24,
				opacity: 0,
				duration: 0.65,
				ease: "power3.out",
				scrollTrigger: { trigger: root, start: "top 82%", once: true },
			});
			gsap.from(cardRef.current, {
				y: 28,
				opacity: 0,
				duration: 0.75,
				delay: 0.08,
				ease: "power3.out",
				scrollTrigger: { trigger: root, start: "top 82%", once: true },
			});
		}, root);

		return () => ctx.revert();
	}, []);

	useEffect(() => {
		const el = contentRef.current;
		if (!el) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const ctx = gsap.context(() => {
			gsap.fromTo(
				el.querySelectorAll("[data-exp-stagger]"),
				{ y: 12, opacity: 0 },
				{ y: 0, opacity: 1, duration: 0.4, stagger: 0.055, ease: "power3.out" }
			);
		}, el);

		return () => ctx.revert();
	}, [activeIdx]);

	const handleMove = (e: PointerEvent) => {
		const el = cardRef.current;
		if (!el) return;
		const r = el.getBoundingClientRect();
		setSpot({
			x: ((e.clientX - r.left) / (r.width || 1)) * 100,
			y: ((e.clientY - r.top) / (r.height || 1)) * 100,
			active: true,
		});
	};

	return (
		<div
			ref={rootRef}
			class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start border-t border-[var(--hairline)] pt-10"
		>
			{/* Interactive Role Selector Rail */}
			<div
				data-exp-rail
				class="lg:col-span-4 flex flex-col divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]"
			>
				{ROLES.map((item, idx) => {
					const isSelected = idx === activeIdx;
					return (
						<button
							key={item.id}
							type="button"
							onClick={() => setActiveIdx(idx)}
							class={`group relative w-full text-left py-4 px-3.5 transition-colors cursor-pointer ${
								isSelected ? "bg-[var(--bg-surface)]" : "hover:bg-[var(--bg-subtle)]"
							}`}
						>
							<span
								aria-hidden="true"
								class={`absolute left-0 top-0 bottom-0 w-[2px] transition-all duration-300 ${
									isSelected ? "bg-[var(--accent)] opacity-100" : "opacity-0"
								}`}
							/>
							<div class="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
								<span class={isSelected ? "text-[var(--accent)] font-medium" : ""}>
									{item.dates}
								</span>
								<span class="text-[11px] uppercase tracking-wider">{item.badge}</span>
							</div>
							<h3
								class={`font-display text-lg font-semibold tracking-[-0.02em] mt-1 transition-all duration-200 ${
									isSelected
										? "text-[var(--ink-primary)] translate-x-1"
										: "text-[var(--ink-secondary)] group-hover:text-[var(--ink-primary)] group-hover:translate-x-1"
								}`}
							>
								{item.role}
							</h3>
							<p class="text-xs text-[var(--ink-muted)] mt-0.5 truncate">
								{item.company} · {item.location}
							</p>
						</button>
					);
				})}
			</div>

			{/* Spotlight Detail Card */}
			<div
				ref={cardRef}
				onPointerMove={handleMove}
				onPointerLeave={() => setSpot((s) => ({ ...s, active: false }))}
				class="lg:col-span-8 relative rounded-[6px] border border-[var(--hairline-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 overflow-hidden"
			>
				<div
					aria-hidden="true"
					class="pointer-events-none absolute inset-0 transition-opacity duration-300"
					style={{
						opacity: spot.active ? 1 : 0,
						background: `radial-gradient(420px circle at ${spot.x}% ${spot.y}%, rgba(96, 165, 250, 0.09), transparent 60%)`,
					}}
				/>

				<div ref={contentRef} class="relative z-10 space-y-6">
					<div
						data-exp-stagger
						class="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline)] pb-5"
					>
						<div>
							<p class="text-xs font-medium text-[var(--accent)]">{active.dates}</p>
							<h3 class="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)] mt-1">
								{active.role}
							</h3>
							<p class="text-sm text-[var(--ink-secondary)] mt-1">
								{active.company} · {active.location}
							</p>
						</div>

						{active.links && (
							<div class="flex flex-wrap items-center gap-4 pt-1">
								{active.links.map((l) => (
									<a
										key={l.href}
										href={l.href}
										target="_blank"
										rel="noreferrer"
										class="link-draw text-xs font-medium text-[var(--accent)]"
									>
										<span>{l.label}</span>
										<span aria-hidden="true">↗</span>
									</a>
								))}
							</div>
						)}
					</div>

					<ul class="space-y-3 text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
						{active.bullets.map((b, i) => (
							<li key={`${active.id}-${i}`} data-exp-stagger class="flex items-start gap-3">
								<span class="font-mono text-[11px] text-[var(--accent)] mt-1 shrink-0">
									0{i + 1}
								</span>
								<span>{b}</span>
							</li>
						))}
					</ul>

					<div
						data-exp-stagger
						class="pt-4 border-t border-[var(--hairline)] flex flex-wrap gap-2"
					>
						{active.stack.map((tech) => (
							<span
								key={tech}
								class="px-2.5 py-1 rounded-[3px] border border-[var(--hairline)] bg-[var(--bg-page)]/60 text-xs text-[var(--ink-secondary)]"
							>
								{tech}
							</span>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default ExperienceShowcase;
