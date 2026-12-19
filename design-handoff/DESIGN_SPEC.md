# Design spec: glassmorphism portfolio

Handoff for Claude Code. This spec **replaces README §8 (Design guidelines)**. Everything else in README.md (stack, structure, build phases) still applies.

| File | What it is |
|---|---|
| `DESIGN_SPEC.md` | This file: tokens, components, and a spec for each section |
| `design-reference.html` | The approved design as one static HTML page. Open it in a browser and match it. |
| `tailwind.config.js` | Colour, font, radius and blur tokens for Tailwind (v3 config format) |
| `tokens.css` | The same tokens as CSS variables, the page background, the `.glass` utility and base styles |
| `profile.ts` | All site content, typed. Goes to `src/data/profile.ts` (README Phase 2). |

**Prompt to start in Claude Code:**
> Read README.md and design-handoff/DESIGN_SPEC.md. Use design-handoff/design-reference.html as the visual source of truth, tailwind.config.js and tokens.css for tokens, and profile.ts as src/data/profile.ts. Start Phase 1.

---

## 1. Look

Dark glassmorphism. A warm charcoal page lit by soft orange glows, with frosted translucent cards (heavy blur, thin white border, big radius) floating on top. White type, white pill-shaped buttons, lime and yellow for key numbers and markers, and small coloured squares and dots as labels. A dark glass icon rail on the left, like a dashboard.

## 2. Tokens

### Colour

| Token | Value | Use |
|---|---|---|
| `bg` | `#171514` | Page base colour (under the gradient) |
| `glass` | `rgba(255,255,255,0.07)` | Main cards |
| `glass-strong` | `rgba(255,255,255,0.10)` | Stat strip, secondary buttons, chips |
| `glass-inner` | `rgba(255,255,255,0.05)`–`0.06` | Tiles and rows inside cards |
| `glass-border` | `rgba(255,255,255,0.12)` | Card borders (inner tiles use `0.08`) |
| `rail` | `rgba(10,9,9,0.55)` | Left icon rail |
| `field` | `rgba(0,0,0,0.25)` | Input backgrounds (border `rgba(255,255,255,0.14)`) |
| `fg` | `#ffffff` | Text, primary buttons |
| `muted` | `rgba(255,255,255,0.68)`–`0.72` | Secondary text |
| `lime` | `#c9f07c` | Big highlight numbers (98.89%, GPA) |
| `yellow` | `#e9e56b` | Bullet dots, chart line, links in cards, skill group names, focus ring |
| `green` | `#4ade80` | "Open to internships" dot, date dots |
| `blue` | `#5b8def` · tile `rgba(91,141,239,0.25)` / icon `#a9c4ff` | AI / ML |
| `pink` | `#f06ba8` · tile `rgba(240,107,168,0.25)` / icon `#ffb3d4` | Data |
| `orange` | `#fb923c` · tile `rgba(251,146,60,0.25)` / icon `#ffc79a` | Web & Mobile |
| `glow` | `rgba(214,120,72,0.38)` / `rgba(232,128,70,0.45)` | Orange radial glows |

**Page background:** the base colour with these layers on top (copy it from `tokens.css`):
- an orange glow at the top left
- a cool grey glow at the top right
- a brown glow in the middle
- an orange glow at the bottom right
- a vertical gradient from `#2b2625` to `#141211`

### Glass recipe

```css
background: rgba(255,255,255,0.07);
border: 1px solid rgba(255,255,255,0.12);
border-radius: 32px;
backdrop-filter: blur(24px) saturate(140%);
box-shadow: inset 0 1px 0 rgba(255,255,255,0.10), 0 24px 60px rgba(0,0,0,0.25);
```

### Type

- **Display:** Sora 500 / 600 / 700, for the name, section headings and big numbers.
- **Body:** Inter 400 / 500 / 600.

| Role | Size / line height | Font, weight | Tracking |
|---|---|---|---|
| Hero name (h1) | 64px / 1.02, **44px below 768px** | Sora 600 | -0.03em |
| Contact heading | 44px / 1.08 | Sora 600 | -0.03em |
| Research title | 32px / 1.2 | Sora 600 | -0.02em |
| Section heading (h2) | 26px / 1.2 | Sora 600 | -0.01em |
| Hero highlight number | 52px / 1 | Sora 600, lime | -0.03em |
| Stat number | 32–34px / 1.1 | Sora 600 | -0.02em |
| Hero tagline | 20px / 1.45 | Inter 400 | 0 |
| Body | 15–17px / 1.6 | Inter 400 | 0 |
| Row title | 16px / 1.35 | Inter 600 | 0 |
| Small / meta | 12–13px | Inter 400–500 | 0 |

### Shape, spacing and layout

- Radii: **32px** main cards; **22–26px** inner tiles, rows and the form; **24px** stat strip; **14px** buttons, inputs and icon tiles; **999px** chips and badges.
- Page padding 20px (12px on phones); **20px** gap between cards.
- Content max width 1240px beside a 72px rail.
- Card padding 36px (24px on phones).

## 3. Components

| Component | Spec |
|---|---|
| `SideRail` | Sticky (top 20px), 72px wide, `rail` glass, radius 28px. From top: white 44px circle "ACA" (to `#top`), then 44×44 icon links (radius 14px, `muted` → white, hover `rgba(255,255,255,0.12)` background) for About, Research, Projects, Skills, Education and Contact, then a gap and a Download CV icon. lucide icons, 20px, stroke 1.75: `User`, `FlaskConical`, `LayoutGrid`, `Layers`, `GraduationCap`, `Mail`, `Download`. Each has an `aria-label`. **Hidden below 768px.** |
| `TopBar` | Name (Sora 26px/600, hidden below 768px) on the left. On the right: Email, GitHub and LinkedIn as 44px round icon buttons (hover glass) and a white "Resume" button. |
| `Button` (primary) | White background, black text, Inter 600 15px, height 50px, padding 0 28px, radius 14px. Hover `#ece9e4` and lift by 1px. |
| `Button` (glass) | `glass-strong` background, 1px `rgba(255,255,255,0.18)` border, white text, same size. Hover `rgba(255,255,255,0.18)`. |
| `GlassCard` | The glass recipe in §2. Optional orange radial glow (absolute, `pointer-events: none`) behind the content: the hero and contact cards use one. |
| `StatStrip` | Inside the hero card, 20px from its edges: `glass-strong`, radius 24px, padding 18px 22px, wraps. Each stat: Sora 32px number + 12px label with a 12px coloured square (radius 4px): blue, pink, green, orange. Ends with a 44px white round arrow button linking to `#projects`. |
| `FilterTabs` | A pill track (`glass-inner` with a 1px border, radius 18px, padding 5px) of buttons, each 40px high with radius 13px. On: white background, black text. Off: transparent, `rgba(255,255,255,0.78)` text. Uses `aria-pressed`. |
| `ProjectRow` | A flex row that wraps; `glass-inner` `0.04`, 1px `0.08` border, radius 22px, padding 14px 16px; hover `0.06`. Columns: (1) 56px icon tile in its category colour (cpu icon for AI/ML, bar chart for Data, code for Web) + title, "role · category" and tags; (2) key result: yellow dot + metric (15px/600) and a 12px `muted` label; (3) green dot + date (110px); (4) a "GitHub ↗" glass button (140px), or a lock icon with "Private team repo". A column header row (Project · Key result · Date · Links) is shown on desktop only. |
| `StatTile` | `glass-inner`, 1px `0.08` border, radius 22px, padding 20px. Sora 34px number (the first one lime) + 13px `muted` label. |
| `Chip` | `rgba(255,255,255,0.08)` background, 1px `0.12` border, radius 999px, padding 6px 12px, 13px. |
| `PictureSlot` | Glass tile with a centred 13px label. Swap in an `<img>` (WebP, lazy, real `alt`). The hero portrait slot has radius 28px 28px 0 0, sits on the card's bottom edge, and has an orange-to-clear gradient. |
| `Field` | Persistent label (13px/500) above the input; input height 48px, `field` background, 1px `rgba(255,255,255,0.14)` border, radius 14px. |

## 4. Sections (top to bottom)

All copy comes from `profile.ts`.

1. **Hero** (`#top`): a row of blocks that wraps.
   - **Left card** (flex 2, min 600px): "Open to internships · Bangkok" glass badge with a glowing green dot, the h1 name, the tagline, the headline in `muted`, and the "View Projects" (primary) and "Download CV" (glass, download icon) buttons. A 4:5 portrait slot sits on the right, aligned to the bottom, with the StatStrip along the bottom: 98.89% Model accuracy · 229K+ Posts analysed · 3.63 GPA at KMUTT · 8 Projects shipped.
   - **Right column** (flex 1, min 320px):
     - A "Featured research" card: a dark "06/2026" badge, a decorative wavy line (yellow and white SVG, `aria-hidden`), "98.89%" in lime at 52px, a caption, and a yellow "See the research ↗" link.
     - A "Focus areas" card with three rows: Data Science (blue tile), Machine Learning (pink tile) and Full-Stack Web (orange tile).
2. **About** (`#about`): a card with the text (h2 "About me", lead 19px, body `muted`) and a 2×2 fact grid of inner tiles. The GPA is in lime.
3. **Featured research** (`#research`):
   - Meta line, the 32px title and a summary.
   - Four StatTiles.
   - Three highlights with yellow dots, technology chips, and the "View repository" (primary) and "Read the paper" (glass) buttons.
   - On the right, a 4:3 LIME/SHAP picture slot.
4. **Projects** (`#projects`): h2 "Selected projects" with FilterTabs on the right, the column header, then 8 ProjectRows. Filtering shows projects whose `categories` include the chosen one.
5. **Skills** (`#skills`): h2, then a grid of inner tiles (`repeat(auto-fill, minmax(300px, 1fr))`). Each tile has its group name in yellow and the items as Chips.
6. **Education** (`#education`): h2, then two inner tiles, each with a date and dot (170px column) and title, institution and course chips. KMUTT has a green dot and Yuan Ze a yellow one.
7. **Contact** (`#contact`): a card with an orange glow at the bottom left.
   - Left: 44px h2 "Let's work together", one paragraph, and three 56px glass link rows (email, GitHub, LinkedIn).
   - Right: an inner glass form (Name, Email, Message, white "Send message"). `mailto:` for now.
   - **No phone number anywhere.**
8. **Footer**: 13px `muted`, "© 2026 Aye Chan Aung · Built with React & Tailwind" on the left and "Back to top ↑" on the right.

## 5. Behaviour

- Smooth anchor scrolling, with `scroll-margin-top: 20px` on sections.
- Buttons lift 1px on hover; project rows brighten on hover. Transitions take 150–200ms.
- `prefers-reduced-motion: reduce`: no smooth scroll, transitions or lift.
- Focus: `outline: 2px solid #e9e56b; outline-offset: 3px` on every link, button and field.
- `backdrop-filter` needs `-webkit-backdrop-filter` too, for Safari. If `backdrop-filter` isn't supported, the cards still read fine, because their backgrounds are translucent over a dark page.
- The theme is dark only; README Phase 4's light/dark toggle is optional.
- Optional: a subtle fade-up on scroll with Framer Motion, off under reduced motion.

## 6. Responsive

- Everything is fluid: flex-wrap and auto-fill grids.
- **Below 768px:**
  - The rail, the top-bar name and the project column header are hidden.
  - h1 is 44px and card padding is 24px.
  - Hero blocks stack, and the StatStrip shows 2 stats per row.
  - Project rows stack their columns.
- Check at 360px, 390px, 768px, 1024px and 1440px. No horizontal scroll at any width.

## 7. Still to fill in

- **Paper link:** add it to `research.paperUrl` in `profile.ts` ("Read the paper" points to `#research` until then).
- **Portrait** (hero) and **LIME/SHAP plot** (research): picture slots until you add images to `public/`.
- **CV PDF:** put `Aye_Chan_Aung_CV.pdf` in `public/`.
- **Private repos:** Trasholini, Echo and Property Seeker show "Private team repo" until you add `repo` or `demo` links.
