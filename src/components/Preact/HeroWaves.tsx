import { useEffect, useState } from "preact/hooks";
import GradientWaves from "./GradientWaves";

const HeroWaves = () => {
	const [isLight, setIsLight] = useState(false);
	const [isMobile, setIsMobile] = useState(() =>
		typeof window !== "undefined" &&
		window.matchMedia("(max-width: 767px), (pointer: coarse)").matches
	);

	useEffect(() => {
		const sync = () => {
			setIsLight(document.documentElement.classList.contains("light"));
		};
		sync();
		const observer = new MutationObserver(sync);
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class"],
		});

		const mq = window.matchMedia("(max-width: 767px), (pointer: coarse)");
		const syncMobile = () => setIsMobile(mq.matches);
		mq.addEventListener?.("change", syncMobile);

		return () => {
			observer.disconnect();
			mq.removeEventListener?.("change", syncMobile);
		};
	}, []);

	return (
		<div
			aria-hidden="true"
			class="pointer-events-none absolute inset-0 z-0 overflow-hidden"
			style={{
				WebkitMaskImage:
					"linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 64%, rgba(0,0,0,0) 100%)",
				maskImage:
					"linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 64%, rgba(0,0,0,0) 100%)",
			}}
		>
			<GradientWaves
				lightMode={isLight}
				backgroundColor={isLight ? "#fafafa" : "#09090b"}
				horizonColor={isLight ? "#e4e4e7" : "#111827"}
				waveColor={isLight ? "#cbd5e1" : "#1e3a8a"}
				crestColor={isLight ? "#2563eb" : "#60a5fa"}
				speed={0.28}
				amplitude={2.3}
				waveScale={0.55}
				tilt={60}
				height={5.0}
				fogDepth={16}
				relief={0.95}
				sheen={0.58}
				brightness={isLight ? 0.96 : 1.0}
				opacity={isLight ? 0.55 : 0.65}
				grain={isMobile ? 0.03 : 0.07}
				quality={isMobile ? "low" : "medium"}
				dpr={isMobile ? 1 : 1.5}
				intro={false}
				mouseInteraction={!isMobile}
				parallaxStrength={0.35}
				mouseStrength={0.5}
				swellOnClick={!isMobile}
			/>
		</div>
	);
};

export default HeroWaves;
