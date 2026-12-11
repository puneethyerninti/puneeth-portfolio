import Lenis from "@studio-freight/lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let cleanupFns: (() => void)[] = [];

const initPortfolio = () => {
	cleanupFns.forEach((fn) => fn());
	cleanupFns = [];

	const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

	// 1. Smooth Scrolling (Lenis for desktop wheel; native compositor scrolling on touch)
	if (!prefersReducedMotion && !isCoarsePointer) {
		const lenis = new Lenis({
			duration: 0.95,
			easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
			smoothWheel: true,
		});

		let rafId = 0;
		const tick = (time: number) => {
			lenis.raf(time);
			rafId = requestAnimationFrame(tick);
		};
		rafId = requestAnimationFrame(tick);

		document.querySelectorAll<HTMLAnchorElement>("a[href^='#'], a[href^='/#']").forEach((anchor) => {
			const onClick = (e: MouseEvent) => {
				const rawHref = anchor.getAttribute("href");
				if (!rawHref) return;
				if (rawHref.startsWith("/#") && window.location.pathname !== "/") return;
				const hash = rawHref.startsWith("/#") ? rawHref.slice(1) : rawHref;
				if (!hash || hash === "#") return;
				const target = document.querySelector<HTMLElement>(hash);
				if (!target) return;
				e.preventDefault();
				lenis.scrollTo(target, { offset: -80 });
			};
			anchor.addEventListener("click", onClick);
			cleanupFns.push(() => anchor.removeEventListener("click", onClick));
		});

		cleanupFns.push(() => {
			cancelAnimationFrame(rafId);
			lenis.destroy();
		});
	} else {
		document.querySelectorAll<HTMLAnchorElement>("a[href^='#'], a[href^='/#']").forEach((anchor) => {
			const onClick = (e: MouseEvent) => {
				const rawHref = anchor.getAttribute("href");
				if (!rawHref) return;
				if (rawHref.startsWith("/#") && window.location.pathname !== "/") return;
				const hash = rawHref.startsWith("/#") ? rawHref.slice(1) : rawHref;
				if (!hash || hash === "#") return;
				const target = document.querySelector<HTMLElement>(hash);
				if (!target) return;
				e.preventDefault();
				target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
			};
			anchor.addEventListener("click", onClick);
			cleanupFns.push(() => anchor.removeEventListener("click", onClick));
		});
	}

	// 2. Light / Dark Theme Toggle
	const syncThemeIcons = () => {
		const isLight = document.documentElement.classList.contains("light");
		document.querySelectorAll<HTMLElement>("[data-theme-sun]").forEach((el) => {
			el.classList.toggle("hidden", isLight);
		});
		document.querySelectorAll<HTMLElement>("[data-theme-moon]").forEach((el) => {
			el.classList.toggle("hidden", !isLight);
		});
	};
	syncThemeIcons();

	document.querySelectorAll<HTMLButtonElement>("[data-theme-toggle]").forEach((btn) => {
		const onToggle = () => {
			const isLight = document.documentElement.classList.toggle("light");
			try {
				localStorage.setItem("puneeth-theme-mode", isLight ? "light" : "dark");
			} catch {
				// ignore storage errors
			}
			syncThemeIcons();
		};
		btn.addEventListener("click", onToggle);
		cleanupFns.push(() => btn.removeEventListener("click", onToggle));
	});

	// 3. Re-bind Command Palette triggers
	document.querySelectorAll<HTMLElement>("[data-open-command]").forEach((el) => {
		const onOpen = () => {
			window.dispatchEvent(new CustomEvent("puneeth:open-command"));
		};
		el.addEventListener("click", onOpen);
		cleanupFns.push(() => el.removeEventListener("click", onOpen));
	});

	// 4. Sliding Glide Pill across Nav Links & Filter Tabs
	document.querySelectorAll<HTMLElement>("[data-glide-group]").forEach((group) => {
		const pill = group.querySelector<HTMLElement>("[data-glide-pill]");
		const items = Array.from(group.querySelectorAll<HTMLElement>("[data-glide-item]"));
		if (!pill || items.length === 0) return;

		const movePillTo = (target: HTMLElement | null) => {
			if (!target) {
				pill.style.opacity = "0";
				return;
			}
			pill.style.width = `${target.offsetWidth}px`;
			pill.style.height = `${target.offsetHeight}px`;
			pill.style.transform = `translate3d(${target.offsetLeft}px, ${target.offsetTop}px, 0)`;
			pill.style.opacity = "1";
		};

		const getActive = () => items.find((el) => el.classList.contains("active")) || null;
		movePillTo(getActive());

		items.forEach((item) => {
			const onEnter = () => movePillTo(item);
			item.addEventListener("pointerenter", onEnter);
			item.addEventListener("focus", onEnter);
			cleanupFns.push(() => {
				item.removeEventListener("pointerenter", onEnter);
				item.removeEventListener("focus", onEnter);
			});
		});

		const onLeave = () => movePillTo(getActive());
		group.addEventListener("pointerleave", onLeave);
		cleanupFns.push(() => group.removeEventListener("pointerleave", onLeave));
	});

	// 6. Nav Scrollspy (cached bounds + rAF throttled, desktop only)
	const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
	const navLinks = Array.from(
		document.querySelectorAll<HTMLAnchorElement>("#header nav a[href^='#']")
	);
	const navGroup = document.querySelector<HTMLElement>("#header [data-glide-group]");
	const navPill = navGroup?.querySelector<HTMLElement>("[data-glide-pill]") || null;
	let sectionBounds: { id: string | null; top: number; bottom: number }[] = [];
	let docScrollHeight = 0;
	let scrollRaf = 0;

	const measureSections = () => {
		docScrollHeight = document.documentElement.scrollHeight;
		sectionBounds = sections.map((s) => ({
			id: s.getAttribute("id"),
			top: s.offsetTop,
			bottom: s.offsetTop + s.offsetHeight,
		}));
	};

	const syncScrollMetrics = () => {
		scrollRaf = 0;
		if (window.innerWidth < 1024 || sectionBounds.length === 0) return;
		const scrollY = window.scrollY || 0;
		const scrollPosition = scrollY + 180;
		const atBottom = window.innerHeight + scrollY >= docScrollHeight - 40;

		let activeId = sectionBounds[0].id;
		if (atBottom) {
			activeId = sectionBounds[sectionBounds.length - 1].id;
		} else {
			for (const section of sectionBounds) {
				if (scrollPosition >= section.top && scrollPosition < section.bottom) {
					activeId = section.id;
				}
			}
		}

		const isHovered = navGroup?.matches(":hover");
		navLinks.forEach((link) => {
			const match = link.getAttribute("href") === `#${activeId}`;
			link.classList.toggle("active", match);
			if (match && navPill && !isHovered) {
				navPill.style.width = `${link.offsetWidth}px`;
				navPill.style.height = `${link.offsetHeight}px`;
				navPill.style.transform = `translate3d(${link.offsetLeft}px, ${link.offsetTop}px, 0)`;
				navPill.style.opacity = "1";
			}
		});
	};

	const onScroll = () => {
		if (!scrollRaf) {
			scrollRaf = requestAnimationFrame(syncScrollMetrics);
		}
	};

	const onResize = () => {
		measureSections();
		syncScrollMetrics();
	};

	measureSections();
	window.addEventListener("scroll", onScroll, { passive: true });
	window.addEventListener("resize", onResize, { passive: true });
	document.fonts?.ready?.then(onResize);
	syncScrollMetrics();
	cleanupFns.push(() => {
		if (scrollRaf) cancelAnimationFrame(scrollRaf);
		window.removeEventListener("scroll", onScroll);
		window.removeEventListener("resize", onResize);
	});

	// 6b. Subtle Pointer Tilt for Architectural Cards (desktop pointer only)
	if (!prefersReducedMotion && !isCoarsePointer) {
		document.querySelectorAll<HTMLElement>("[data-tilt-card]").forEach((card) => {
			const onMove = (e: PointerEvent) => {
				const r = card.getBoundingClientRect();
				const px = (e.clientX - r.left) / (r.width || 1);
				const py = (e.clientY - r.top) / (r.height || 1);
				const rx = (0.5 - py) * 6;
				const ry = (px - 0.5) * 6;
				card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
			};
			const onLeave = () => {
				card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
			};
			card.addEventListener("pointermove", onMove, { passive: true });
			card.addEventListener("pointerleave", onLeave);
			cleanupFns.push(() => {
				card.removeEventListener("pointermove", onMove);
				card.removeEventListener("pointerleave", onLeave);
			});
		});
	}

	// 7. Interactive Skills Filter Tabs
	const skillGroup = document.querySelector<HTMLElement>("#skills [data-glide-group]");
	const skillPill = skillGroup?.querySelector<HTMLElement>("[data-glide-pill]") || null;
	const skillTabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-skill-tab]"));
	const skillPanels = Array.from(document.querySelectorAll<HTMLElement>("[data-skill-panel]"));

	skillTabs.forEach((tab) => {
		const onClick = () => {
			const target = tab.dataset.skillTab || "all";

			skillTabs.forEach((t) => {
				const isSelected = t.dataset.skillTab === target;
				t.setAttribute("aria-pressed", String(isSelected));
				t.classList.toggle("active", isSelected);
				t.classList.toggle("text-[var(--ink-primary)]", isSelected);
				t.classList.toggle("font-semibold", isSelected);
				t.classList.toggle("text-[var(--ink-muted)]", !isSelected);
			});

			if (skillPill) {
				skillPill.style.width = `${tab.offsetWidth}px`;
				skillPill.style.height = `${tab.offsetHeight}px`;
				skillPill.style.transform = `translate3d(${tab.offsetLeft}px, ${tab.offsetTop}px, 0)`;
				skillPill.style.opacity = "1";
			}

			skillPanels.forEach((panel) => {
				const show = target === "all" || panel.dataset.skillPanel === target;
				panel.classList.toggle("hidden", !show);
				if (show && !prefersReducedMotion) {
					gsap.fromTo(
						panel.querySelectorAll(".skill-token"),
						{ y: 10, opacity: 0 },
						{ y: 0, opacity: 1, duration: 0.35, stagger: 0.02, ease: "power3.out", clearProps: "transform,opacity" }
					);
				}
			});
		};
		tab.addEventListener("click", onClick);
		cleanupFns.push(() => tab.removeEventListener("click", onClick));
	});

	// 7b. GSAP ScrollTrigger Choreography for Skills, Education & Contact
	if (!prefersReducedMotion) {
		const motionCtx = gsap.context(() => {
			if (skillPanels.length > 0) {
				gsap.from(skillPanels, {
					y: 22,
					opacity: 0,
					duration: 0.6,
					stagger: 0.1,
					ease: "power3.out",
					clearProps: "transform,opacity",
					scrollTrigger: {
						trigger: "#skills",
						start: "top 78%",
						once: true,
					},
				});
			}

			const eduCards = document.querySelectorAll<HTMLElement>("[data-edu-card]");
			if (eduCards.length > 0) {
				gsap.from(eduCards, {
					y: 24,
					opacity: 0,
					duration: 0.6,
					stagger: 0.08,
					ease: "power3.out",
					clearProps: "transform,opacity",
					scrollTrigger: {
						trigger: "#education",
						start: "top 80%",
						once: true,
					},
				});
			}

			const contactCols = document.querySelectorAll<HTMLElement>("[data-contact-col]");
			if (contactCols.length > 0) {
				gsap.from(contactCols, {
					y: 22,
					opacity: 0,
					duration: 0.65,
					stagger: 0.12,
					ease: "power3.out",
					clearProps: "transform,opacity",
					scrollTrigger: {
						trigger: "#contact",
						start: "top 82%",
						once: true,
					},
				});
			}
		});
		cleanupFns.push(() => motionCtx.revert());
	}

	// 8. Live Visakhapatnam IST Clock in Footer
	const vizagClockEl = document.getElementById("vizagClock");
	const updateClock = () => {
		if (!vizagClockEl) return;
		try {
			vizagClockEl.textContent = new Intl.DateTimeFormat("en-IN", {
				timeZone: "Asia/Kolkata",
				hour: "2-digit",
				minute: "2-digit",
				hour12: true,
			}).format(new Date());
		} catch {
			// ignore formatting errors
		}
	};
	updateClock();
	const clockInterval = window.setInterval(updateClock, 30000);
	cleanupFns.push(() => window.clearInterval(clockInterval));
};

document.addEventListener("astro:page-load", initPortfolio);
document.addEventListener("astro:before-swap", () => {
	cleanupFns.forEach((fn) => fn());
	cleanupFns = [];
});
