import type { ComponentChildren } from "preact";
import { useState } from "preact/hooks";

type Props = {
	children: ComponentChildren;
	className?: string;
	maxTilt?: number;
};

// Restrained React Bits TiltedCard (zero overshoot scale-on-hover per kylezantos/design-motion-principles)
const TiltedCard = ({ children, className = "", maxTilt = 4 }: Props) => {
	const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

	const onMove = (e: PointerEvent) => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const el = e.currentTarget as HTMLElement;
		const rect = el.getBoundingClientRect();
		const px = (e.clientX - rect.left) / (rect.width || 1);
		const py = (e.clientY - rect.top) / (rect.height || 1);
		setTilt({
			rx: (0.5 - py) * maxTilt * 2,
			ry: (px - 0.5) * maxTilt * 2,
			gx: px * 100,
			gy: py * 100,
			active: true,
		});
	};

	const onLeave = () => {
		setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
	};

	return (
		<div
			onPointerMove={onMove}
			onPointerLeave={onLeave}
			class={`relative will-change-transform ${className}`}
			style={{
				transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
				transition: tilt.active
					? "transform 80ms cubic-bezier(0.23, 1, 0.32, 1)"
					: "transform 340ms cubic-bezier(0.23, 1, 0.32, 1)",
			}}
		>
			{children}
			<div
				aria-hidden="true"
				class="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
				style={{
					opacity: tilt.active ? 0.16 : 0,
					background: `radial-gradient(240px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), transparent 65%)`,
				}}
			/>
		</div>
	);
};

export default TiltedCard;
