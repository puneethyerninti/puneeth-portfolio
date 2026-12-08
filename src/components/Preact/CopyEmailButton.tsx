import { useState } from "preact/hooks";

type Props = {
	email?: string;
	className?: string;
};

const CopyEmailButton = ({
	email = "puneethyerninti@gmail.com",
	className = "",
}: Props) => {
	const [copied, setCopied] = useState(false);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(email);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			window.location.href = `mailto:${email}`;
		}
	};

	return (
		<button
			type="button"
			onClick={handleCopy}
			title="Copy email address"
			class={`link-draw text-sm font-mono text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer ${className}`}
		>
			<span>{copied ? "Copied to clipboard" : email}</span>
		</button>
	);
};

export default CopyEmailButton;
