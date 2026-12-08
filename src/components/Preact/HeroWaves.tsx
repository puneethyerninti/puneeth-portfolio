import { useEffect, useState } from "preact/hooks";
import GradientWaves from "./GradientWaves";

const HeroWaves = () => {
	const [isLight, setIsLight] = useState(false);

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
		return () => observer.disconnect();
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
				backgroundColor={isLight ? "#f7f4ed" : "#0c0c0b"}
				horizonColor={isLight ? "#e7dfd0" : "#292116"}
				waveColor={isLight ? "#d2c3a9" : "#443521"}
				crestColor={isLight ? "#91611e" : "#ecc682"}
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
				grain={0.07}
				quality="medium"
				intro={false}
				mouseInteraction={true}
				parallaxStrength={0.35}
				mouseStrength={0.5}
				swellOnClick={true}
			/>
		</div>
	);
};

export default HeroWaves;
