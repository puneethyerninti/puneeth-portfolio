---
name: "Yerninti Puneeth — Engineering Portfolio Design System"
version: "2.0"
colors:
  dark:
    background: "#09090b"
    surface: "#111114"
    elevated: "#18181b"
    inkPrimary: "#f4f4f5"
    inkSecondary: "#b4b4bd"
    inkMuted: "#8b8b95"
    hairline: "#202026"
    hairlineStrong: "#303038"
    accent: "#3b82f6"
    accentLive: "#22c55e"
  light:
    background: "#fafafa"
    surface: "#f4f4f5"
    elevated: "#e4e4e7"
    inkPrimary: "#09090b"
    inkSecondary: "#3f3f46"
    inkMuted: "#52525b"
    hairline: "#e4e4e7"
    hairlineStrong: "#d4d4d8"
    accent: "#1d4ed8"
    accentLive: "#15803d"
typography:
  display: "Geist, system-ui, sans-serif"
  editorialAccent: "Instrument Serif, Georgia, serif"
  mono: "JetBrains Mono, ui-monospace, monospace"
  scale:
    heroH1: "clamp(2.35rem, 4.8vw, 4rem)"
    sectionH2: "clamp(1.85rem, 3.6vw, 2.75rem)"
    body: "1rem"
    meta: "0.75rem"
motion:
  easeOut: "cubic-bezier(0.23, 1, 0.32, 1)"
  microInteractionMaxMs: 240
  entranceMaxMs: 520
---

## Aesthetic Direction
Disciplined architectural engineering portfolio adhering to **Taste Skill**, **UI/UX Pro Max**, and **Design Motion Principles**:
- Matte obsidian dark canvas (`#09090b`) and gallery white light mode (`#fafafa`) separated by crisp `1px` hairlines.
- Paired typographic hierarchy: **Geist** sans for structural clarity, italic **Instrument Serif** for deliberate editorial emphasis, and **JetBrains Mono** for system specs and dates.
- Single primary accent (**Cobalt Blue** `#3b82f6` / `#1d4ed8`) plus semantic **Emerald** (`#22c55e`) strictly reserved for live indicators.

## Structural & Anti-Slop Rules
- **Do:** Alternate spatial structures per section (Asymmetric Hero Split -> 8/4 Workbench + Hairline 2x2 Matrix -> Featured/Tracing Split -> Bordered Spec Index -> Unboxed Typography Closer).
- **Do:** Keep interactive UI animations under `240ms` using compositor-only `transform` and `opacity` on `--ease-out`, with visible `:focus-visible` rings and full `@media (prefers-reduced-motion: reduce)` fallbacks.
- **Don't:** Use indigo/purple mesh gradients, fake macOS traffic light dots, decorative emoji icons, infinite pulsing/shimmering borders on static cards, or repetitive nested `rounded-2xl` card boxes across every section.
- **Don't:** Drop muted ink contrast below WCAG AA `4.5:1`.
