# Refactr Brand Palette

Design tokens extracted from the codebase, grouped for a style guide.

---

## Core brand tokens (`styles/base.css`)

These are the main design-system colors. Use these first for any brand kit.

| Token | Hex | Role |
|--------|-----|------|
| **Brand red** (`--red`) | `#FF3C00` | Primary accent, CTAs, highlights, logo |
| **Background** (`--bg`) | `#FDFCFB` | Page background (warm off-white) |
| **Text primary** (`--text-1`) | `#1C1816` | Headings, body on light sections |
| **Text secondary** (`--text-2`) | `#6A6A6A` | Supporting copy |
| **Text tertiary** (`--text-3`) | `#969696` | Labels, footer, muted UI |
| **Divider** (`--divider`) | `#C8C2BF` | Borders, rules |
| **Selection** (`--selection-bg`) | `#FF5C25` | Text highlight (slightly softer orange) |
| **Selection text** (`--selection-fg`) | `#FFFFFF` | Text on selection |

---

## Red / orange family (accents & gradients)

| Hex | Where it's used |
|-----|------------------|
| `#FF3C00` | Primary brand red (nav CTA, stats, cards, icons) |
| `#FF5C25` | Text selection |
| `#FF6B4D` | Red gradient start (`--grad-red`) |
| `#FF7D5A` | Alt red gradient start (`--grad-red-alt`) |
| `#D83200` | Red gradient end |
| `#CC3000` | Alt red gradient end |
| `#FF8C42` | Card text gradient end |
| `#FFB070` | Card text gradient |
| `#FFB74D` | Name/metric gradients |
| `#FFD4A8` | Card text gradient |
| `#FFE0B2` | Name gradient |
| `#FFAA44` | Performance "CPU" tier accent |
| `#FF5500` | Performance hover accent |
| `#FF2200` | Performance "GPU" tier accent |
| `#ff5c25` | Selection (same family as above) |

---

## Neutrals (light sections)

| Hex | Role |
|-----|------|
| `#111` / `#111111` | Near-black headings, form text, buttons |
| `#4A4A4A` | Recognition descriptions, contact copy |
| `#FFFFFF` | White text on dark, gradient stops |
| `#FDFCFB` | Same as `--bg` |

---

## Dark sections (team, tech, benchmarks)

| Hex / value | Role |
|-------------|------|
| `#000000` | Dark block / recognition backgrounds |
| `#0A0A0A` – `#3A3A3A` | Metal dark gradients (headlines) |
| `#080808` – `#363636` | Metal recognition gradient |
| `#E0E0E4` | Body text on dark cards |
| `#8A9490` | Muted text on dark |
| `rgba(10, 4, 4, 0.85)` | Card background (`--card-bg`) |
| `rgba(24, 8, 8, 0.72)` | Founder link pills |

Warm borders/glows on dark cards use peach/orange tints, e.g. `rgba(255, 200, 140, …)`, `rgba(255, 160, 80, …)`, `rgba(180, 20, 5, …)`.

---

## Specialty / section colors

| Hex | Role |
|-----|------|
| `#1A6666` | Teal accent (recognition section) |
| `#9B1C1C` | Deep red accent (recognition) |
| `#90C8FF` | LinkedIn link hover on dark |
| `#00FFCC` | Benchmark table highlight (cyan) |
| `#00FF9D` | Benchmark "fast" badges (green) |
| `#5EEAD4` | Teal gradient stop |
| `#0D9488` | Teal gradient stop |
| `#99FFE6` | Light cyan gradient |

---

## Gradient presets (brand "effects")

Defined in `styles/base.css`:

- **`--grad-red`**: `#FF6B4D` → `#FF3C00` → `#D83200`
- **`--grad-red-alt`**: `#FF7D5A` → `#FF3C00` → `#CC3000`
- **`--grad-metal-dark`**: blacks/grays (`#0a0a0a` … `#050505`)
- **`--grad-metal-light`**: silvers/whites (`#e0e0e0` … `#ffffff`)
- **`--grad-metal-silver`**: mid grays + white shine
- **`--grad-metal-recog`**: recognition headline metal
- **`--grad-name`**: white → `#FFE0B2` → `#FFB74D`
- **`--grad-metric`**: white → `#FFB74D` → `#FF3C00`
- **`--grad-card-text`**: white → peach → `#FF8C42`

Dark section ambient glow (`app/page.tsx`): `rgba(255, 60, 0, 0.12)` and `rgba(220, 50, 10, 0.10)` on `#000000`.

---

## Suggested "brand palette" (minimal set)

For Figma/brand guidelines, this is the distilled set:

```
Primary:      #FF3C00
Primary dark: #D83200 / #CC3000
Background:   #FDFCFB
Text:         #1C1816
Text muted:   #6A6A6A / #969696
Border:       #C8C2BF
Dark bg:      #000000
Dark text:    #E0E0E4
Accent teal:  #1A6666 (recognition only)
Selection:    #FF5C25 on #FFFFFF
```

**Note:** `styles/globals.css` also has shadcn-style HSL tokens (`--background`, `--foreground`, etc.), but the live site is driven mainly by the custom tokens in `base.css` above.
