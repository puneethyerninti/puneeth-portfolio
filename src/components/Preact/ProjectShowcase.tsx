import { useRef, useState } from "preact/hooks";

export interface ShowcaseProject {
	slug: string;
	title: string;
	subtitle: string;
	shortDesc: string;
	status: string;
	version: string;
	theme: string;
	link: string;
	source: string;
	images: string[];
	diagram?: string;
	responsibilities: string[];
	tech: string[];
}

interface Props {
	projects: ShowcaseProject[];
}

const ProjectShowcase = ({ projects }: Props) => {
	const [expandedIdx, setExpandedIdx] = useState<number | null>(0);
	const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
	const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
	const [apexIdx, setApexIdx] = useState(0);
	const [showDiagramSlug, setShowDiagramSlug] = useState<string | null>(null);
	const listRef = useRef<HTMLDivElement>(null);

	const hoveredProject = hoveredIdx !== null ? projects[hoveredIdx] : null;
	const hoveredImage = hoveredProject?.images?.[0] || null;

	const handlePointerMove = (e: PointerEvent) => {
		if (e.pointerType !== "mouse") return;
		const rect = listRef.current?.getBoundingClientRect();
		if (!rect) return;
		setCursorPos({
			x: e.clientX - rect.left,
			y: e.clientY - rect.top,
		});
	};

	return (
		<div
			ref={listRef}
			onPointerMove={handlePointerMove}
			onPointerLeave={() => setHoveredIdx(null)}
			class="relative border-t border-[var(--hairline)]"
		>
			{/* Floating Cursor Preview on Desktop Hover (only when row is collapsed & has an image) */}
			<div
				aria-hidden="true"
				class="hidden lg:block pointer-events-none fixed z-40 w-[300px] aspect-[16/10] rounded-[6px] overflow-hidden border border-[var(--hairline-strong)] bg-[var(--bg-surface)] shadow-2xl transition-[opacity,transform] duration-200 ease-out"
				style={{
					left: 0,
					top: 0,
					opacity: hoveredImage && hoveredIdx !== expandedIdx ? 1 : 0,
					transform: listRef.current
						? `translate3d(${
								listRef.current.getBoundingClientRect().left + cursorPos.x + 28
							}px, ${
								listRef.current.getBoundingClientRect().top + cursorPos.y - 95
							}px, 0) scale(${hoveredImage && hoveredIdx !== expandedIdx ? 1 : 0.92})`
						: "translate3d(-9999px, -9999px, 0)",
				}}
			>
				{hoveredImage && (
					<img
						src={hoveredImage}
						alt=""
						class="w-full h-full object-cover object-center"
					/>
				)}
			</div>

			<div class="divide-y divide-[var(--hairline)] border-b border-[var(--hairline)]">
				{projects.map((project, idx) => {
					const isExpanded = expandedIdx === idx;
					const isLive = project.status === "Live Demo";
					const hasImages = project.images.length > 0;
					const isApex = project.slug === "apex-super-app" && project.images.length > 1;
					const usingDiagram = showDiagramSlug === project.slug && Boolean(project.diagram);

					return (
						<article
							key={project.slug}
							data-project-chapter={project.slug}
							onPointerEnter={(e) => {
								if (e.pointerType === "mouse") setHoveredIdx(idx);
							}}
							class="group transition-colors duration-200"
						>
							{/* Row Header (Click to expand/collapse) */}
							<button
								type="button"
								onClick={() => setExpandedIdx(isExpanded ? null : idx)}
								aria-expanded={isExpanded}
								class="w-full py-6 sm:py-8 px-1 text-left flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
							>
								<div class="flex items-baseline gap-4 sm:gap-6 min-w-0">
									<span
										class={`font-mono text-xs shrink-0 transition-colors ${
											isExpanded
												? "text-[var(--accent)]"
												: "text-[var(--ink-muted)] group-hover:text-[var(--accent)]"
										}`}
									>
										{String(idx + 1).padStart(2, "0")}
									</span>

									<div class="min-w-0">
										<h3
											class={`font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] transition-all duration-200 ${
												isExpanded
													? "text-[var(--ink-primary)]"
													: "text-[var(--ink-primary)] group-hover:translate-x-1.5 group-hover:text-[var(--accent)]"
											}`}
										>
											{project.title}
										</h3>
										<p class="font-mono text-xs text-[var(--ink-muted)] mt-1 truncate">
											{project.subtitle}
										</p>
									</div>
								</div>

								<div class="flex items-center justify-between md:justify-end gap-5 pl-8 md:pl-0 shrink-0">
									<span class="hidden sm:inline font-mono text-[11px] text-[var(--ink-muted)]">
										{project.tech.slice(0, 3).join(" · ")}
									</span>

									<span
										class={`font-mono text-[11px] uppercase tracking-wider ${
											isLive ? "text-[var(--accent)]" : "text-[var(--ink-muted)]"
										}`}
									>
										{project.status}
									</span>

									<span
										aria-hidden="true"
										class={`font-mono text-sm transition-transform duration-200 text-[var(--ink-muted)] group-hover:text-[var(--ink-primary)] ${
											isExpanded ? "rotate-45 text-[var(--accent)]" : ""
										}`}
									>
										+
									</span>
								</div>
							</button>

							{/* Smooth Expandable Architectural Spread */}
							<div
								class={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
									isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
								}`}
							>
								<div class="overflow-hidden">
									<div class="pb-10 pt-2 px-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
										{/* Left Editorial Breakdown */}
										<div class={`${hasImages ? "lg:col-span-6" : "lg:col-span-7"} space-y-5`}>
											<p class="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
												{project.shortDesc}
											</p>

											{project.responsibilities.length > 0 && (
												<ul class="space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] border-t border-[var(--hairline)] pt-4">
													{project.responsibilities.slice(0, 3).map((item, rIdx) => (
														<li class="flex items-start gap-3">
															<span class="font-mono text-[11px] text-[var(--accent)] mt-0.5 shrink-0">
																0{rIdx + 1}
															</span>
															<span>{item}</span>
														</li>
													))}
												</ul>
											)}

											<div class="flex flex-wrap items-center gap-5 pt-3 border-t border-[var(--hairline)] font-mono text-xs">
												<a
													href={`/projects/${project.slug}/`}
													class="primary-cta !py-1.5 !px-3.5 !text-xs"
												>
													<span>Case Study</span>
													<span aria-hidden="true">↗</span>
												</a>

												{project.link && project.link.startsWith("http") && (
													<a
														href={project.link}
														target="_blank"
														rel="noreferrer"
														class="link-draw text-[var(--accent)] font-medium"
													>
														<span>Live Demo</span>
														<span aria-hidden="true">↗</span>
													</a>
												)}

												{project.source && project.source.startsWith("http") && (
													<a
														href={project.source}
														target="_blank"
														rel="noreferrer"
														class="link-draw text-[var(--ink-secondary)]"
													>
														<span>Source</span>
														<span aria-hidden="true">↗</span>
													</a>
												)}
											</div>
										</div>

										{/* Right Visual / Architectural Spec */}
										{hasImages ? (
											<div class="lg:col-span-6 space-y-3">
												{isApex ? (
													<div class="space-y-3">
														<div class="grid grid-cols-3 gap-3">
															{project.images.map((imgSrc, sIdx) => (
																<button
																	key={imgSrc}
																	type="button"
																	onClick={() => setApexIdx(sIdx)}
																	class={`aspect-[9/16] rounded-[4px] overflow-hidden border transition-all cursor-pointer ${
																		apexIdx === sIdx
																			? "border-[var(--accent)] opacity-100 scale-[1.01]"
																			: "border-[var(--hairline)] opacity-65 hover:opacity-100"
																	}`}
																	aria-label={`APEX screen ${sIdx + 1}`}
																>
																	<img
																		src={imgSrc}
																		alt={`APEX screen ${sIdx + 1}`}
																		loading="lazy"
																		class="w-full h-full object-cover object-top"
																	/>
																</button>
															))}
														</div>
													</div>
												) : (
													<div class="space-y-2.5">
														<a
															href={`/projects/${project.slug}/`}
															class="block relative aspect-[16/10] w-full rounded-[4px] overflow-hidden border border-[var(--hairline-strong)] bg-[var(--bg-surface)] group/img"
														>
															<img
																src={usingDiagram && project.diagram ? project.diagram : project.images[0]}
																alt={`${project.title} preview`}
																loading="lazy"
																class="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
															/>
														</a>
														{project.diagram && (
															<div class="flex items-center justify-end gap-2 font-mono text-[11px]">
																<button
																	type="button"
																	onClick={() => setShowDiagramSlug(null)}
																	class={`cursor-pointer transition-colors ${
																		!usingDiagram
																			? "text-[var(--accent)] font-medium"
																			: "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
																	}`}
																>
																	Preview
																</button>
																<span class="text-[var(--hairline-strong)]">/</span>
																<button
																	type="button"
																	onClick={() => setShowDiagramSlug(project.slug)}
																	class={`cursor-pointer transition-colors ${
																		usingDiagram
																			? "text-[var(--accent)] font-medium"
																			: "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
																	}`}
																>
																	Architecture
																</button>
															</div>
														)}
													</div>
												)}
											</div>
										) : (
											<div class="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[var(--hairline)] pt-4 lg:pt-0 lg:pl-8 space-y-4">
												<p class="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
													System Stack · {project.version}
												</p>
												<div class="flex flex-wrap gap-2">
													{project.tech.map((t) => (
														<span class="font-mono text-xs px-2.5 py-1 rounded-[3px] border border-[var(--hairline)] text-[var(--ink-secondary)]">
															{t}
														</span>
													))}
												</div>
											</div>
										)}
									</div>
								</div>
							</div>
						</article>
					);
				})}
			</div>
		</div>
	);
};

export default ProjectShowcase;
