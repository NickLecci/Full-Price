# Full Price — DESIGN.md

> Bootstrap scaffold 2026-04-24. Reflects what's currently shipped. Several tokens are flagged for revisit in PRODUCT.md.

## Color tokens (current, hex — to migrate to OKLCH)

| Token         | Value     | Role                                       |
|---------------|-----------|--------------------------------------------|
| `--bg`        | `#030712` | Near-black background (tint pending)       |
| `--ink`       | `#f0f6fc` | Primary text on dark                       |
| `--ash`       | `#8b949e` | Muted / secondary text                     |
| `--accent`    | `#03A4EF` | Sole accent — CTAs, pills, charts          |
| `--live`      | `#34d399` | "Live" dot only. Not a general success tone |

**Flags:**
- `#030712` ≈ `#000` and `#f0f6fc` ≈ `#fff`. Neither is tinted toward the brand hue. Revisit: `oklch(0.18 0.01 60)` bg, `oklch(0.96 0.008 80)` ink.
- `#03A4EF` is a category-reflex cyan (Stripe/Linear/crypto territory). Hospitality-fit candidates: burnt amber `oklch(0.70 0.17 45)` or muted navy `oklch(0.38 0.08 250)`. Decision deferred.

## Typography

**Current:**
- Display & body: Inter (`var(--font-inter)`)
- Numeric / UI accents: Space Grotesk (`var(--font-space)`)

**Flagged:** both families sit on the impeccable skill's "reflex-reject list" (AI-default pairing). Candidate replacements (free tier): Fraunces / Source Serif 4 for display + Geist or Satoshi for body. Commit to one family with strong weight contrast (300 / 500 / 800) before reaching for a display+body pair.

**Scale** (Tailwind, in use):
- `text-xs` 12 / `text-sm` 14 / `text-base` 16 / `text-lg` 18
- Headline: `text-5xl` → `md:text-6xl` → `xl:text-7xl`, `leading-[1.15]`, `tracking-tight`, `font-bold`

## Spatial system

- Container: `max-w-7xl mx-auto px-6`
- Vertical rhythm inside sections: `pt-24 pb-20`
- Component padding: pills `px-7 py-3.5` (flagged: yields ~40px, under 44px tap target), cards `p-4` or `p-5`

## Radii

- `rounded-full` — pills, CTAs, tags, live dot
- `rounded-2xl` — cards, glass surfaces
- `rounded-xl` — small inner tiles

## Elevation & surfaces

- `.glass` utility (definition in globals.css) — reserve for ≤1 use per fold. Flagged as overused in current Hero.
- Borders: `border-white/7` (hairline) on dark glass surfaces.
- Shadows: CTA glow `shadow-[0_0_40px_rgba(3,164,239,0.5)]` on hover only.

## Motion

- Library: Framer Motion.
- Signature easing: `[0.22, 1, 0.36, 1]` (smooth ease-out).
- Standard durations: 0.4s (word swaps), 0.6s (fade-in-up), 1.2s (progress fills), 1.5s (line draws).
- Stagger: 0.06s per word, 0.08s per item in grids.
- **Missing:** no `prefers-reduced-motion` gate yet. All auto-animations must honour it. Non-negotiable.

## Iconography

- **Current:** emoji (🏡 🌍 💰 🎯). Flagged — replace with stroke-1.5 line icons (Lucide or equivalent) for cross-OS consistency and brand register.

## Imagery

- **Current state: none.** Hero ships zero photos on a hospitality brief. Open defect per PRODUCT.md principle #1.
- When added: Italian natural light, real properties over stock. Full-bleed over containerised. One decisive image > a grid of five.

## Components in play

`Hero`, `CTA`, `ComparisonBar`, `CursorTrail`, `DustEffect`, `Editorial*` family (`Advantage`, `Close`, `Footer`, `Process`, `PullQuote`, `Revenue`, `Services`, `Statement`, `VisionMission`), `FeaturedHouse`, `HeroTitle`, `LanguageSelector`, `AnimatedText`, `RevealBlock`.

Editorial suffix = branded long-form sections. Treat them as a typographic spread, not a SaaS feature grid.

## Non-negotiables

1. No `#000` / `#fff` — every neutral tinted.
2. No gradient text (`background-clip: text`). Emphasis via weight/size/color.
3. No bounce/elastic easing. Signature easing above, only.
4. No decorative glassmorphism. Max 1 glass surface per fold, with a reason.
5. No emoji as iconography.
6. `prefers-reduced-motion` respected everywhere.
