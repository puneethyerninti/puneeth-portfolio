import { useEffect, useMemo, useRef, useState } from "preact/hooks";

type ActionItem = {
	id: string;
	group: "Navigation" | "Case Studies" | "Quick Actions";
	title: string;
	subtitle: string;
	shortcut?: string;
	run: () => void;
};

const CommandPalette = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [activeIndex, setActiveIndex] = useState(0);
	const [copiedFeedback, setCopiedFeedback] = useState(false);
	const inputRef = useRef<HTMLInputElement>(null);
	const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

	const navigateToSection = (sectionId: string) => {
		const target = document.getElementById(sectionId);
		if (window.location.pathname === "/" && target) {
			target.scrollIntoView({ behavior: "smooth" });
		} else {
			window.location.href = `/#${sectionId}`;
		}
	};

	const actions: ActionItem[] = useMemo(
		() => [
			{
				id: "nav-projects",
				group: "Navigation",
				title: "Projects",
				subtitle: "Lamborghini SVJ, OBJEKTA, APEX, DocuChat, DevPilot & AstraNova",
				run: () => navigateToSection("projects"),
			},
			{
				id: "nav-experience",
				group: "Navigation",
				title: "Experience",
				subtitle: "Sree Sesha Sai Constructions & internships",
				run: () => navigateToSection("experience"),
			},
			{
				id: "nav-skills",
				group: "Navigation",
				title: "Technical Stack",
				subtitle: "Languages, FastAPI, Three.js, pgvector & C++",
				run: () => navigateToSection("skills"),
			},
			{
				id: "nav-education",
				group: "Navigation",
				title: "Education & Certifications",
				subtitle: "B.Tech ECE & verified coursework",
				run: () => navigateToSection("education"),
			},
			{
				id: "nav-contact",
				group: "Navigation",
				title: "Contact",
				subtitle: "Send a message or copy email",
				run: () => navigateToSection("contact"),
			},
			{
				id: "proj-objekta",
				group: "Case Studies",
				title: "OBJEKTA / Collaborative 3D Design Studio",
				subtitle: "Three.js, Yjs CRDTs, WebSockets & MongoDB",
				run: () => {
					window.location.href = "/projects/objekta-3d-design-studio/";
				},
			},
			{
				id: "proj-lambo",
				group: "Case Studies",
				title: "Lamborghini Aventador SVJ / 3D Configurator",
				subtitle: "Next.js 16, Three.js, React Three Fiber & Zustand",
				run: () => {
					window.location.href = "/projects/lamborghini-configurator/";
				},
			},
			{
				id: "proj-apex",
				group: "Case Studies",
				title: "APEX / Client Super-App & Fintech Platform",
				subtitle: "Next.js 16, Mutual Funds, Loans, Store & Capacitor",
				run: () => {
					window.location.href = "/projects/apex-super-app/";
				},
			},
			{
				id: "proj-docuchat",
				group: "Case Studies",
				title: "DocuChat / AI Document Research Platform",
				subtitle: "FastAPI, Local ONNX MiniLM, pgvector & SSE",
				run: () => {
					window.location.href = "/projects/docuchat-ai-document-research/";
				},
			},
			{
				id: "proj-devpilot",
				group: "Case Studies",
				title: "AI-Powered Pull Request Review System",
				subtitle: "Express.js, BullMQ, Redis, Prisma & GitHub Apps",
				run: () => {
					window.location.href = "/projects/ai-powered-pull-request-review-system/";
				},
			},
			{
				id: "proj-astranova",
				group: "Case Studies",
				title: "AstraNova / Linux Game Launcher",
				subtitle: "C++17, Qt 6, Qt Quick, SDL2 & CMake",
				run: () => {
					window.location.href = "/projects/astranova-linux-game-launcher/";
				},
			},
			{
				id: "act-resume",
				group: "Quick Actions",
				title: "Download Main Resume (PDF)",
				subtitle: "Puneeth_Resume.pdf",
				shortcut: "PDF",
				run: () => {
					const a = document.createElement("a");
					a.href = "/Puneeth_Resume.pdf";
					a.download = "Puneeth_Resume.pdf";
					a.target = "_blank";
					a.click();
				},
			},
			{
				id: "act-email",
				group: "Quick Actions",
				title: copiedFeedback ? "Email Copied!" : "Copy Email Address",
				subtitle: "puneethyerninti@gmail.com",
				shortcut: "COPY",
				run: () => {
					navigator.clipboard?.writeText("puneethyerninti@gmail.com");
					setCopiedFeedback(true);
					setTimeout(() => setCopiedFeedback(false), 2000);
				},
			},
			{
				id: "act-theme",
				group: "Quick Actions",
				title: "Toggle Light / Dark Theme",
				subtitle: "Switch appearance mode",
				shortcut: "THEME",
				run: () => {
					const toggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
					toggle?.click();
				},
			},
			{
				id: "act-github",
				group: "Quick Actions",
				title: "Open GitHub Profile",
				subtitle: "github.com/puneethyerninti",
				run: () => window.open("https://github.com/puneethyerninti", "_blank", "noreferrer"),
			},
			{
				id: "act-linkedin",
				group: "Quick Actions",
				title: "Open LinkedIn Profile",
				subtitle: "linkedin.com/in/puneeth-yerninti-58b158321",
				run: () =>
					window.open(
						"https://www.linkedin.com/in/puneeth-yerninti-58b158321/",
						"_blank",
						"noreferrer"
					),
			},
			{
				id: "act-leetcode",
				group: "Quick Actions",
				title: "Open LeetCode Profile",
				subtitle: "leetcode.com/u/puneeth_2004_",
				run: () =>
					window.open("https://leetcode.com/u/puneeth_2004_/", "_blank", "noreferrer"),
			},
		],
		[copiedFeedback]
	);

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		if (!q) return actions;
		return actions.filter(
			(item) =>
				item.title.toLowerCase().includes(q) ||
				item.subtitle.toLowerCase().includes(q) ||
				item.group.toLowerCase().includes(q)
		);
	}, [actions, query]);

	useEffect(() => {
		setActiveIndex(0);
	}, [query, isOpen]);

	useEffect(() => {
		const onKeyDown = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setIsOpen((prev) => !prev);
			} else if (e.key === "Escape" && isOpen) {
				setIsOpen(false);
			}
		};

		const onOpenTrigger = () => setIsOpen(true);
		window.addEventListener("puneeth:open-command", onOpenTrigger);
		window.addEventListener("keydown", onKeyDown);

		return () => {
			window.removeEventListener("keydown", onKeyDown);
			window.removeEventListener("puneeth:open-command", onOpenTrigger);
		};
	}, [isOpen]);

	useEffect(() => {
		if (!isOpen) return;
		setQuery("");
		const prevOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);
		return () => {
			window.clearTimeout(focusTimer);
			document.body.style.overflow = prevOverflow;
		};
	}, [isOpen]);

	useEffect(() => {
		if (isOpen) {
			itemRefs.current[activeIndex]?.scrollIntoView({ block: "nearest" });
		}
	}, [activeIndex, isOpen]);

	const handleInputKeyDown = (e: KeyboardEvent) => {
		if (filtered.length === 0) return;
		if (e.key === "ArrowDown") {
			e.preventDefault();
			setActiveIndex((i) => (i + 1) % filtered.length);
		} else if (e.key === "ArrowUp") {
			e.preventDefault();
			setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
		} else if (e.key === "Enter") {
			e.preventDefault();
			const target = filtered[activeIndex];
			if (target) {
				target.run();
				if (target.id !== "act-email" && target.id !== "act-theme") {
					setIsOpen(false);
				}
			}
		}
	};

	if (!isOpen) return null;

	return (
		<div
			class="fixed inset-0 z-[100] flex items-start justify-center pt-[14vh] px-4 bg-black/75"
			onClick={(e) => {
				if (e.target === e.currentTarget) setIsOpen(false);
			}}
			role="dialog"
			aria-modal="true"
			aria-label="Command Palette"
		>
			<div class="w-full max-w-xl rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-card)] overflow-hidden">
				<div class="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
					<svg
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						class="text-[var(--text-muted)] shrink-0"
					>
						<circle cx="11" cy="11" r="8"></circle>
						<path d="m21 21-4.3-4.3"></path>
					</svg>
					<input
						ref={inputRef}
						type="text"
						value={query}
						onInput={(e) => setQuery((e.target as HTMLInputElement).value)}
						onKeyDown={handleInputKeyDown}
						placeholder="Type a command or search sections, projects, links..."
						class="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none"
					/>
					<button
						type="button"
						onClick={() => setIsOpen(false)}
						class="px-2 py-0.5 rounded border border-[var(--border-subtle)] text-[10px] font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)]"
					>
						ESC
					</button>
				</div>

				<div class="max-h-[360px] overflow-y-auto p-2 space-y-1">
					{filtered.length === 0 ? (
						<p class="py-8 text-center text-xs text-[var(--text-muted)]">
							No matching commands found.
						</p>
					) : (
						filtered.map((item, idx) => {
							const isSelected = idx === activeIndex;
							return (
								<button
									key={item.id}
									ref={(el) => {
										itemRefs.current[idx] = el;
									}}
									type="button"
									onMouseEnter={() => setActiveIndex(idx)}
									onClick={() => {
										item.run();
										if (item.id !== "act-email" && item.id !== "act-theme") {
											setIsOpen(false);
										}
									}}
									class={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-[4px] text-left transition-colors ${isSelected
										? "bg-[var(--bg-subtle-hover)] text-[var(--text-primary)]"
										: "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
										}`}
								>
									<div class="min-w-0">
										<p class="text-sm font-medium text-[var(--text-primary)] truncate">
											{item.title}
										</p>
										<p class="text-xs text-[var(--text-muted)] truncate">
											{item.subtitle}
										</p>
									</div>
									<span class="shrink-0 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
										{item.shortcut ?? item.group}
									</span>
								</button>
							);
						})
					)}
				</div>

				<div class="px-4 py-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
					<span>↑↓ to navigate · ↵ to select</span>
					<span>⌘K / Ctrl+K</span>
				</div>
			</div>
		</div>
	);
};

export default CommandPalette;
