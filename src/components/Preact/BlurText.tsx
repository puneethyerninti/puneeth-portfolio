type Props = {
	text: string;
	accentWord?: string;
	delayMs?: number;
	stepMs?: number;
	className?: string;
};

// Pure CSS keyframe reveal so SSR is never stuck illegible/blurred if hydration lags
const BlurText = ({ text, accentWord, delayMs = 0, stepMs = 45, className = "" }: Props) => {
	const words = text.split(" ");

	return (
		<span class={`inline ${className}`}>
			{words.map((word, idx) => {
				const clean = word.replace(/[.,&]/g, "");
				const isAccent = accentWord && clean.toLowerCase() === accentWord.toLowerCase();
				return (
					<span
						key={`${word}-${idx}`}
						class={`blur-word-reveal inline-block mr-[0.26em] ${
							isAccent ? "font-serif-editorial text-[1.12em] font-normal text-[var(--ink-primary)]" : ""
						}`}
						style={{
							animationDelay: `${delayMs + idx * stepMs}ms`,
						}}
					>
						{word}
					</span>
				);
			})}
		</span>
	);
};

export default BlurText;
