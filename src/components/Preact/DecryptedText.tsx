import { useEffect, useRef, useState } from "preact/hooks";

type Props = {
	text: string;
	className?: string;
	speedMs?: number;
};

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_+-";

// Inspired by React Bits DecryptedText (reactbits.dev/text-animations/decrypted-text)
const DecryptedText = ({ text, className = "", speedMs = 22 }: Props) => {
	const [display, setDisplay] = useState(text);
	const timerRef = useRef<number | null>(null);

	const runScramble = () => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setDisplay(text);
			return;
		}
		if (timerRef.current) window.clearInterval(timerRef.current);

		let revealed = 0;
		timerRef.current = window.setInterval(() => {
			revealed += 1.25;
			const next = text
				.split("")
				.map((ch, i) => {
					if (ch === " " || ch === "·") return ch;
					if (i < Math.floor(revealed)) return text[i];
					return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
				})
				.join("");

			setDisplay(next);
			if (revealed >= text.length && timerRef.current) {
				window.clearInterval(timerRef.current);
				timerRef.current = null;
				setDisplay(text);
			}
		}, speedMs);
	};

	useEffect(() => {
		runScramble();
		return () => {
			if (timerRef.current) window.clearInterval(timerRef.current);
		};
	}, [text]);

	return (
		<span
			onPointerEnter={runScramble}
			class={`inline-block cursor-default select-none ${className}`}
		>
			{display}
		</span>
	);
};

export default DecryptedText;
