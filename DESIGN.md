# DESIGN.md: kimoxstudio.com

Site design rules, taken from the code (`app/globals.css`, `app/landing.css`, `app/[locale]/blog/blog.css`, `components/`, `kx/templates/`) and from real screenshots (home, blog and post; light and dark theme; 1440 px and 390 px; ES/EN/JA). All values are the ones in the code. If you change the code, update this document.

Scope: home (`app/[locale]/page.tsx` → `kx/templates/*`), blog (`components/BlogClient.jsx`), post (`components/BlogPostClient.jsx`) and the project detail page (`app/[locale]/projects/[slug]/`). The hidden, Spanish-only, noindex gallery `/design` (`app/[locale]/design/`, data in `lib/designs.ts`) uses the same tokens and fonts, with its own `design.css`. The generic templates in `kx/templates/` that the home does not import (`hero`, `card`, `entry`, `stack`, `two-column`, `carousel`, `contact-form`, `entry-list`) use their own inline styles and do **not** follow this system.

---

## 1. Character

1. **Typographic poster.** Section headlines are set in Familjen Grotesk 700, UPPERCASE, at huge size (up to 116–156 px), with line height < 1 and strongly negative tracking. Typography carries the visuals, not photos.
2. **Three typographic voices with fixed roles:** grotesque for reading and shouting, mono for labels and interface, italic serif for the emotional accent (one or two words).
3. **A single color accent** (`--orange`, which is actually blue) plus a secondary green (`--olive`) used sparingly. The rest is a scale of bluish grays.
4. **Grid of rules, no shadows.** Structure is drawn with 1 px borders (`--rule`). Square corners, no `box-shadow`. Depth is expressed with background layers (`--bg` → `--bg-2` → `--bg-3`).
5. **Dark by default**, with a light theme matching it token for token.
6. **Editorial interaction:** custom cursor, `hover` that fills with accent or shifts a few pixels. CTA labels stand alone: no pointing arrows (`→ ↗ ←`) on links or buttons.

---

## 2. Color

Source: `app/globals.css:2-45`. The theme is applied with `data-theme` on `<html>`; a pre-hydration script sets it (`lib/theme-init.js`, inlined by `app/[locale]/layout.jsx`). Precedence: `localStorage['kimox-theme']`, then `prefers-color-scheme`, and `dark` if all else fails. `ThemeToggle` changes it.

### Tokens

| Token | Dark | Light | Role |
|---|---|---|---|
| `--bg` | `#0a0d13` | `#eef1f6` | Page background; text on accent |
| `--bg-2` | `#10141c` | `#e4e8f0` | Alternate section (process, team), row `hover`, panel, `code` |
| `--bg-3` | `#171d27` | `#d8dee9` | Third level: highlighted step, card `hover`, screenshot frames |
| `--card` | `#12161e` | `#e4e8f0` | **Unused** (0 references) |
| `--ink` | `#eef1f6` | `#10131a` | Headlines, strong text, primary button `hover` |
| `--ink-2` | `#c3cad6` | `#333a48` | Body text, navigation links |
| `--ink-3` | `#838d9e` | `#656d7c` | Metadata, mono labels, footer |
| `--mute` | `#5c6577` | `#88909c` | Form `placeholder` only |
| `--orange` | `#4c7dff` | `#2451d6` | **Accent (blue).** CTAs, italics, numbering, active states |
| `--orange-2` | `#83a3ff` | `#3f6bff` | **Unused** |
| `--orange-tint` | `rgba(76,125,255,.14)` | `rgba(36,81,214,.12)` | Form error message background |
| `--orange-rgb` | `76, 125, 255` | `36, 81, 214` | For `rgba(var(--orange-rgb), α)` |
| `--olive` | `#9fc79f` | `#3f6b45` | Secondary accent: 4th hero line, success, post cover `c-3` |
| `--rule` | `#1e2530` | `#d7dce6` | Default rules and borders |
| `--rule-2` | `#2c3542` | `#c2c9d6` | Borders of chips, labels and frames (slightly more visible) |
| `--cursor-ring` | `rgba(238,241,246,.35)` | `rgba(16,19,26,.35)` | Cursor ring |
| `--nav-bg` | `rgba(10,13,19,.86)` | `rgba(238,241,246,.86)` | Navigation bar (with `blur(14px)`) |
| `--hero-fill` | `#0a0d16` | `#eff0f8` | Fill behind the hero image |
| `--hero-muted` | `#838d9e` | `#333a48` | **Unused** |

### Color rules

- The accent is used on at most one element per visual block: one italic word, the numbering, a price, the main CTA.
- Text on `--orange` or `--olive` is always `--bg`.
- `--olive` never goes on CTAs or links. It is decorative only or signals success.
- Surfaces are distinguished by background (`--bg-2` and `--bg-3`), never by shadow.
- The name `--orange` is historical. **The value is blue.** Do not rename it in a UI PR.

### Measured contrast (WCAG, token values)

| Pair | Dark | Light | Verdict |
|---|---|---|---|
| `--ink` / `--bg` | 17.18 | 16.41 | OK |
| `--ink-2` / `--bg` | 11.80 | 10.08 | OK |
| `--ink-3` / `--bg` | 5.81 | 4.60 | OK (in light, barely) |
| `--ink-3` / `--bg-2` | 5.50 | **4.24** | Fails AA in light for small text (10–11 px labels in process and team) |
| `--orange` / `--bg` (and `--bg` on `--orange`) | 5.26 | 5.75 | OK |
| `--orange` / `--bg-2` | 4.99 | 5.31 | OK |
| `--olive` / `--bg` | 10.32 | 5.45 | OK |
| `--mute` / `--bg` (placeholder) | **3.32** | **2.85** | Fails AA |
| `--ink` / `--orange` (cover `c-5`, 110 px) | 3.26 | **2.85** | In light, does not reach even the 3:1 for large text |
| `--rule` / `--bg` (input bottom border) | 1.26 | 1.21 | Fails the 3:1 for non-text components |

---

## 3. Typography

Self-hosted: `app/fonts.css` declares the latin and latin-ext subsets as `@font-face` with the original family names, served from `public/fonts/` (downloaded once from Google Fonts). Familjen Grotesk is a variable font, so it is declared once per subset with `font-weight: 400 700` and a single file (the 700 one). Both root layouts import it and preload Familjen Grotesk 700 and IBM Plex Mono 400; no request goes to fonts.googleapis.com. The TTFs in `app/fonts/` (IBM Plex Mono) are used only by the OG images.

| Family | Weights loaded | Use |
|---|---|---|
| `'Familjen Grotesk', 'Helvetica Neue', sans-serif` | 400, 500, 600, 700 | `body` font. Headlines 700; body 400; quotes and standfirsts 500 |
| `'IBM Plex Mono', ui-monospace, monospace` (`.mono`) | 400, 500, 600 | Navigation, buttons, labels, metadata, chips, forms, footer |
| `'Instrument Serif', serif` italic (`.serif`) | 400 normal and italic | Only `<em>` inside headlines, bridge and closing lines, testimonial quote marks |

No Japanese font is loaded: on `/ja` the CJK glyphs fall back to the system font (verified in the screenshot).

### Scale (actual px from the code)

| Role | Size | Weight / line height / tracking | Notes |
|---|---|---|---|
| Footer wordmark `.footer-big` | `clamp(72px,16vw,220px)` (≤640: `clamp(56px,16vw,96px)`) | 700 / 0.85 / -0.055em | UPPERCASE |
| Contact H2 | `clamp(72px,8.5vw,156px)` (≤640: `clamp(40px,13vw,72px)`) | 700 / 0.86 / -0.055em | UPPERCASE |
| Blog H1 | `clamp(56px,9vw,160px)` (≤1100: `clamp(48px,11vw,96px)`) | 700 / 0.88 / -0.045em | UPPERCASE |
| Section H2 `.poster-section .head h2` | `clamp(56px,7vw,116px)` | 700 / 0.86 / -0.05em | UPPERCASE |
| Post H1 | `clamp(40px,7vw,110px)` | 700 / 0.92 / -0.045em | Inline style |
| Hero H1 | `clamp(32px,5.2vw,92px)` (≤1024: `clamp(36px,11vw,72px)`) | 700 / 0.9 / -0.04em | 4 staggered lines with `padding-left` |
| Team block H3 | `clamp(40px,6vw,88px)` | 700 / 0.9 / -0.04em | |
| Step number `.step .num` | 88 | 700 / 1 / -0.05em | `opacity .18` except on `hover` or the first one |
| Blog featured H2 | `clamp(36px,4.5vw,64px)` | 700 / 1 / -0.035em | |
| Price | 46 (services), `clamp(40px,5vw,62px)` (web as a service) | 700 / 0.9–1 / -0.04em | |
| Service H3 | 36 | 700 / 1 / -0.03em | UPPERCASE |
| Project name | 32 | 700 / 1 / -0.025em | UPPERCASE |
| Manifesto | `clamp(22px,2.2vw,32px)` | 400 / 1.32 | |
| Testimonial quote | `clamp(24px,2.6vw,36px)` | 500 / 1.22 / -0.02em | `text-wrap: balance` |
| Step H3 / post body H2 | 26 / 32 | 700 / 1 | UPPERCASE |
| Post card title | 24 | 700 / 1.1 / -0.025em | UPPERCASE, `balance` |
| Post standfirst | 24 | 500 / 1.4 | |
| Lead (hero, contact, blog) | 18 | 400 / 1.45 | `--ink-2` |
| Post body | 18 | 400 / 1.6 | max width 780 px |
| Standard body | 16–17 | 400 / 1.5–1.6 | |
| Small body (cards, steps, bio) | 14 | 400 / 1.5–1.6 | |
| Button | 14 (hero: 13; pill: 12) | Mono 600, `.04em`, UPPERCASE | |
| Navigation link | 12 | Mono 500, `.04em` | lowercase, prefixed with `/`: `/proyectos` |
| Label / eyebrow | 11 | Mono, `.12–.14em`, UPPERCASE | `--ink-3` or `--orange` 600 |
| Chip, tag, minimal meta | 10 | Mono, `.04–.12em` | |

### Typography rules

- Headlines in Familjen 700 UPPERCASE. The larger the size, the more negative the tracking (-0.02em at 26 px, -0.055em at 200 px). Display line height between 0.85 and 1.
- The highlighted word in a headline goes in `<em>`: Instrument Serif italic, 400, `--orange`, `text-transform: none`. End the headline with a period: `Lo que <em>construimos</em>.`
- All interface text (buttons, labels, metadata, chips) is Plex Mono, UPPERCASE, with positive tracking. Size 10 to 14 px.
- Two-digit mono numbering: `01`, `02`, `N·02`, `01 / 03`.
- List marker: `+` in `--orange`, never a bullet.
- Weights: Familjen 400, 500 and 700 (600 only in the large email and in names). Plex Mono 400, 500 and 600. **Do not use Plex Mono 700**: it is not loaded.

---

## 4. Spacing and layout

There are no spacing tokens. The recurring values (px) are: 4, 6, 8, 10, 12, 14, 16, 18, 22, 24, 28, 32, 40, 44, 56, 64, 80, 90, 110, 120 and 140. For anything new, use one of these.

### Container

- `.wrap`: `max-width: 1480px; margin: 0 auto; padding: 0 56px` → `0 28px` at ≤1100 px (`globals.css:122-123`).
- Nav: `height: 68px` (69 px with its border, token `--nav-h` in `globals.css`), `padding: 0 clamp(20px,4vw,40px)` → `0 16px` at ≤480 px. It is sticky, so `html` has `scroll-padding-top: calc(var(--nav-h) + 16px)`, which keeps anchors and focused elements below it (no `scroll-margin-top`: it would stack on top).
- Hero column: `--hero-col: min(38vw,600px)` → `min(66%,520px)` (≤1024) → `100%` (≤640, centered).
- Reading measure: post body 780 px; paragraphs from 380 to 940 px depending on the block.

### Section rhythm

| Block | Vertical padding | ≤640 |
|---|---|---|
| `.poster-section` | `110px 0 120px` | `56px 0 56px` |
| `.contact` | `140px 0 100px` | `64px 0 56px` |
| Section header `.head` | `padding-bottom: 18px; margin-bottom: 64px` and bottom rule | same |
| Blog hero | `100px 0 60px` (≤1100: `80px 0 48px`) | same |
| `.marquee` | `28px 0` | same |
| `footer.bot` | `56px 0 32px` (home), `40px 0 32px` (blog) | same |

- Each section closes with `border-bottom: 1px solid var(--rule)`. Alternate sections (process, team) use `background: var(--bg-2)`.
- Column gap in large blocks: `80px` (manifesto, testimonials, contact) → `40px` at ≤1100.

### Grids

| Block | Desktop | ≤1100 | ≤640 |
|---|---|---|---|
| Manifesto | `1.2fr 1fr` | 1 col | |
| Services `.svc-row` | `70px 1.1fr 1.6fr 220px 130px`, gap 32 | `40px 1fr`, gap 14 | |
| Web as a service | `1.05fr 1fr` | 1 col | |
| Projects | `repeat(2,1fr)`, bordered cells | 1 col | |
| Process `.steps` | `1.3fr 1fr 1fr 1fr` | 2 col | 1 col |
| Stats | `repeat(4,1fr)` | 2 col | |
| Team | `repeat(3,1fr)` | 1 col | |
| Testimonials | `1fr 0.65fr` (one item: `1fr`, quote `max-width: 32em`, about 65 characters) | 1 col | |
| Contact | `1fr 1.2fr` | 1 col | |
| Blog: featured / grid | `1.2fr 1fr` / `repeat(3,1fr)`, gap `56px 32px` | 1 col | |

Cell grids (projects, steps, stats, team) draw their dividers with 1 px `border-right` and `border-bottom` plus `border-left` and `border-top` on the container, with `gap: 0`.

### Breakpoints (`max-width`; the project page also uses `min-width`)

| Value | What changes |
|---|---|
| 1100 px | All grids go to 1–2 columns; `.wrap` to 28 px |
| 1024 px | Nav: links and CTA are hidden; the hamburger and mobile panel appear. The hero changes mask and column |
| 640 px | Hero centered; process to 1 col; section paddings reduced |
| 480 px | Compact nav: logo text hidden and language selector narrowed |
| `min-width` 900 px | Project detail page only (`project.css`): intro, story rows and end links go to two columns |

Capability media queries: `(hover: none), (pointer: coarse)` disables the custom cursor; `(pointer: coarse), (max-width: 640px)` sets the 44 px floor on the home project card pills (touch at any width, not only ≤640).

---

## 5. Components

Default radius: **0**. Enumerated exceptions: `.proj-cta`, `.pj-pill`, the photo reset button and the blog's "cargar más" with `999px`; `.proj-logo` with `8px`; the cursor with `50%`. No `box-shadow` anywhere.

### Buttons

| Class | Anatomy | Rest | Hover |
|---|---|---|---|
| `.btn-primary` | Mono 14/600, `.04em`, UPPERCASE, `padding 16px 22px`, label centered, no arrow | `bg --orange`, text `--bg` | `bg --ink` |
| `.btn-secondary` | Same, with `border 1px --ink-2` | Transparent, text `--ink` | `bg --ink`, text `--bg` |
| `.cta-pill` (nav) | Mono 12/600, `padding 10px 18px` | `bg --orange` | `bg --ink` |
| `.ws-cta` / `.featured .read` | Mono 12, `padding 16px 24px` / `14px 22px` | `bg --orange` | `bg --ink` and the `gap` grows from 8 to 14 (or from 14 to 18) |
| Icon (`.theme-toggle`, `.t-nav button`, glyphs ‹ ›) | 32×32 (`.t-nav`: 44×44), `border 1px --rule` | `--ink-2` | Border and color `--orange` (or `--orange` fill) |
| `:disabled` | | `opacity .55; pointer-events: none` | |

In the hero, the two CTAs share a row (`flex: 1 1 auto`, max 460 px, `padding 14px 18px`, 13 px). Labels stand alone: no `→` or `↗`.

### Links

- Navigation: `--ink-2`, which turns `--orange` on `hover` and in `.active` (scrollspy on the home; the Blog link on the blog; the Work link on the project detail page via `<Nav activeWork />`, without `aria-current` because it points to `/#work`).
- Link inside the post body: `--orange` with `border-bottom 1px --orange`; on `hover`, `opacity .7`.
- Footer and privacy note: `--ink-3` → `--orange`. The privacy note is underlined (`text-underline-offset: 2px`).
- Block link (large email, service row): on `hover` it shifts with `padding-left 14px` or `gap` and turns `--orange`.

### Navigation (`nav.top`)

Sticky at top (`position: sticky`, `z-index 50`), `--nav-bg` with `backdrop-filter: blur(14px)`, bottom rule. Order: logo (30 px glyph + "KIMOX·STUDIO" in Familjen 700/17), `/section` links, theme toggle, language selector `ES EN JA` (mono 10 px, active one with `bg --orange`) and `.cta-pill`. At ≤1024 px, the hamburger (36×32) opens a full-screen panel (`top: 68px`, `bg --bg`) with the CTA top right, links in Familjen `clamp(20px,4.4vw,30px)` and the language selector at the bottom.

### Eyebrow / label

`.eyebrow`: mono 11, `.14em`, UPPERCASE, `--ink-3`, with a leading 24×1 px rule in `--orange`. Solid badges (`.ws-badge`, `.sub-badge`, `.featured .badge`, `.reco-flag`) have `bg --orange`, text `--bg`, mono 10–11/600 and padding `5–8px 9–14px`.

### Chips and tags

- Interactive chip (`.svc-extras .tag`, `.filters button`): mono 11–12, `padding 8–9px 14px`, `border 1px --rule-2`, `--ink-2`. On `hover` the border and text turn `--orange` (or it fills). Active: `bg --orange`, text `--bg`.
- Contact form (`ContactSectionComponent`): three steps, one question visible at a time (need, budget, reply channel). `.step-count` mono 11, `.step-title` Familjen 700/32, `.step-chips button` is the chip at mono 12 with `min-height: 44px` and `aria-pressed`, `.step-link` (back, skip) is mono 12 `--ink-2`. Focus moves to the step title on every change. Step 3 stays mounted so going back keeps what was typed. Errors (`.field-error`, `--orange`, prefixed with `!`) sit under their field.
- Billing switch (`.billing-toggle` buttons in `PricingTableComponent`): same chip, uppercase, `aria-pressed` drives the active state. `.svc-note` below the table: mono 11, `--ink-3`.
- Secondary price line (`.svc-row .price-cell .alt`): under `sin IGIC`, names the OTHER billing mode (`o 500 € en pago único` while Monthly is selected, `o 80 €/mes` while One-off is). Mono 11 (13 at ≤640), `--ink-2`, no accent, so the main price stays the single accent element. It exists so both prices are in the server HTML for crawlers; the toggle behaves as before.
- Static tag (project or team technologies): mono 10, `padding 4px 8–9px`, `border 1px --rule-2`, `--ink-3` or `--ink-2`.

### List rows

- `.svc-row`: mono `--orange` number, H3, description with `+` and price on the right (`DESDE`, figure `--orange`, `sin IGIC`). On `hover`: `bg --bg-2`, 3 px left bar `--orange`, CTA in `--orange`. The recommended plan has `border-top 3px --orange`, `bg --bg-2`, a corner flag and a filled CTA.
- `.manifesto .bullets li`: number, text and arrow. On `hover`: color `--orange`, `translateX(8px)` and the arrow appears.

### Project detail page (`/projects/<slug>`)

`app/[locale]/projects/[slug]/page.jsx` + `project.css` (does not import `blog.css`) + `components/ProjectSection.jsx` (client component, wraps each story row) + `components/ProjectCursor.jsx` (runs `useBlogCursor`, because the site hides the native pointer). The default is a static, fully visible layout; the only motion is the entrance of the story images. No gallery.

- **Scroll padding.** The page adds nothing: the global `html { scroll-padding-top: calc(var(--nav-h) + 16px) }` (`--nav-h` 69 px, `globals.css`) keeps anchors and focus below the sticky nav.
- **Hero** (`.pj-hero`). One image per project, the same box for all of them: full width, `aspect-ratio: 2000 / 610` (the Bonita Vida banner), so every hero has the same height at a given width and the space is reserved before the image loads (no layout shift). `.pj-hero__img` is `object-fit: cover` (the image is cropped, never stretched, no side bands), `fetchpriority=high`, with `object-position: 50% <y>` from the project's `hero.position`. Every project in `lib/projects.js` has `hero: { src, width, height, position }`: `src` is each project's `hero.webp` banner (bonitavida and mymedesp 2000x610, patri-santana 2000x612, rachafit 2000x551, misopos 2000x610, pokexia 2400x1008); `width`/`height` are the file's real pixel size (the `<img>` attributes); `position` is `50% 50%` except pokexia (`50% 25%`: Pokexia logo plus the headline). There is no portrait export and no `<source>` for the hero: every size uses the landscape image, so on a phone it is ~120 px tall (390 px wide) and small text in it is hard to read. `SIZE` in `page.jsx` now only feeds the story images. There is no height cap beyond that ratio. `--bg-2` background (it only shows while the image loads). `1px --rule` bottom border (outside the ratio box, `box-sizing: content-box`). No visible title and no overlay (no blur, no gradient): the image itself carries the project name. The single `h1` is `.pj-sr` (visually hidden) with the project name, kept inside the `<header>` for assistive tech and SEO.
- **Intro** (`.pj-intro`). 64 px vertical padding, 32 px gap, one column; from 900 px two columns `minmax(0, 1fr) minmax(0, 2fr)`, 64 px gap, 96 px padding. Left: category (`.pj-eyebrow`, mono 11, `--orange`) and year in mono. Right: the body as a lead (`.pj-lead`, 20 px, 24 px from 900 px, weight 500, `--ink`, max 36 em), tags (mono 11, `1px --rule-2`) and the "Visitar" pill (`.pj-pill`, 44 px minimum height) followed by the URL.
- **Story** (3 rows from `lib/projects.js`, each a `ProjectSection`: number `01 / 03`, title (Reto / Solución / Lo entregado; Challenge / Solution / What we delivered; 課題 / 解決策 / 制作内容), body, one screenshot with the section `alt`; images: desktop `[1]`, tablet `[0]`, mobile `[0]`). Text comes first in the DOM (heading navigation); the image is placed with `order`. Stacked (<900 px): the image sits above the text (`order: -1`), centred, 24 px gap, 48 px vertical padding, `1px --rule` top border; tablet image max 480 px, mobile max 280 px. From 900 px: two equal columns, 64 px gap and padding, centred vertically, and the rows alternate: image left, right, left (even rows `order: 0`). The image hugs the text side (`justify-self: end` on the left, `start` on the right) so narrow portrait shots keep the gap near 64 px; tablet max 520 px, mobile max 340 px.
- **Entrance.** The image slides in from its own side (`translateX` 40 px from 900 px, 16 px below; left rows from the left, even rows from the right) while its `opacity` goes 0 to 1, `.5s cubic-bezier(.2,.7,.3,1)`, once. `ProjectSection` arms (`data-armed`) only rows whose top starts below the fold, and an `IntersectionObserver` (`rootMargin: '0px 0px -20% 0px'`, i.e. the row's top crossing 80 % of the viewport) sets `data-in` and disconnects. The hidden state (`[data-armed]:not([data-in])`) exists only under `prefers-reduced-motion: no-preference`, so no JS, a failed hydration, reduced motion, or a row already on screen leaves everything visible. Only `opacity` and `transform` are animated.
- **Prices note** (`.pj-note`, a `<figcaption>` right under the shot of each section with `pricesInShot: true` in `lib/projects.js`: bonitavida 1, patri-santana 2, pokexia 1-3). One caption ("Imágenes de muestra, precios no reales", es/en/ja in `STR.pricesNote`, preceded by a `STR.noteMark` span: `*` es/en, `※` ja, `aria-hidden` so screen readers skip it): body font 14, line-height 1.5, `--ink-3` (5.81 dark / 4.60 light on `--bg`), max width 36em, 8 px top margin, plain text.
- **Find it on** (`.pj-find`, between the story and the end block). Optional `links` in `lib/projects.js` (`{ kind: instagram | tiktok | appstore | googleplay, url, handle? }`); a project without them (e.g. mymedesp) renders no block. `1px --rule` top border, 48 px vertical padding, `--orange` mono eyebrow `h2` ("Dónde encontrarlo" / "Find it on" / 関連リンク), then an editorial index list, not buttons: no boxes, no fill, no uppercase; max width 640 px, rows separated by `1px --rule` hairlines (also under the last one), 64 px tall. Each row is a grid: 22 px brand icon (`BrandIcon`, `--ink`), the brand name in the display font 24 bold sentence case ("App Store"), and the handle in mono 12 `--ink-2` at the row end (stores have no handle and show none). On `hover` and `focus-visible` icon and name turn `--orange`; nothing moves. Below 640 px the handle drops under the name. Links open in a new tab with the same visually hidden project name and "(se abre en una pestaña nueva)" note as "Visitar". `projectJsonLd` emits a JSON-LD script for every project, with `creator` = the studio (`ORG_ID`): a `MobileApplication` (`sameAs` = all link URLs) when there is an `appstore` or `googleplay` link, otherwise a `WebSite` with `about` an `Organization` whose `sameAs` are the link URLs (`about` omitted when there are none). `links` is stripped from the home and service card payloads.
- **No arrows on this page.** No `→ ↗ ←`: "Visitar", "Visitar sitio", "Volver a proyectos" and "Siguiente proyecto" are plain labels.
- **End.** "Visitar sitio" link (display font `clamp(28px,3.5vw,40px)` uppercase, 1 px `--orange` underline, 44 px target), "Volver a proyectos" (home `#work` in the current locale), "Siguiente proyecto" (wraps around). Chrome strings are inline `{es,en,ja}` in the page.
- Colour tokens only (no new ones); pills only on CTAs; no shadows. Spacing follows section 4 except 48 and 96 px, which this page also uses.

### Project card (`.proj-row`)

Cell with `padding 32px` (≤1100: 28). Order: one screenshot (`.proj-shot`, 16:10 box, `object-fit: cover`, `1px --rule-2`, square; `responsive.desktop[0]`, else `screenshots[0]`; on `hover` the image scales to 1.04, only under `prefers-reduced-motion: no-preference`), 30 px logo with radius 8 and 32 px UPPERCASE name (`h3`, not a link), URL and year in mono 11 `--ink-3`, two pills (radius 999, mono 11 uppercase): primary "VER MÁS" (`--orange` fill, `hover` to `--ink`) to `/projects/<slug>` in the current locale, and secondary "VISITAR" (outline, `hover` fills `--orange`; opens the site in a new tab, with a visually hidden note), category in mono 10 `--orange`, 14 px description and tags at the bottom. The `translateX(4px)` on pill `hover` only runs under `no-preference`; pills are 44 px tall on `(pointer: coarse)` or at ≤640, and have a `2px --orange` `focus-visible` ring. The image links to the same detail page but is `aria-hidden` with `tabindex -1`, so the card has one "Ver más" tab stop.

**Image loading state** (`.shot` wrapper, used by the project card image). The wrapper keeps the frame size; `.shot-ph` is a `--bg-3` placeholder with a 2 px `--orange` segment along its bottom edge (square, no shadow). `data-state` (`loading` / `loaded` / `error`) is set only after mount, so the server HTML has none and the image is visible without JS; the hidden-image rule only applies to `loading` and `error`. Already-cached images are detected with `img.complete` before first paint, so they show no placeholder. While loading the segment sweeps (transform only, `1.4s`); under `prefers-reduced-motion: reduce` it is drawn static, so loading still differs from error without motion. The image fades in over `.25s` while the placeholder fades out; reduced motion turns the fades off. The placeholder shows a mono uppercase label (`SHOT_LABELS.loading`, es/en/ja) only after 300 ms (CSS `animation-delay`), in both motion modes, so fast loads show no text. Failure: the placeholder stays with a 24 px line-art broken-image glyph (1.25 px stroke, `--ink-3`, `aria-hidden`) plus the mono message (`SHOT_LABELS.failed`); the broken image is `aria-hidden`. `.shot-ph` is always `aria-hidden`. `aria-busy` is set on `.shot` while loading.

### Process step (`.step`)

Cell with `padding 36px 28px`, `min-height 360px`. The first step is highlighted (`bg --bg-3`, `border-top 3px --orange`, opaque number). The rest have the number at 18 % and go to 100 % on `hover`.

### Section subtitle (`.poster-section .bridge`)

Lead paragraph under the section header, rendered as a sibling AFTER `.head` (not inside it), so the 64 px `.head` margin separates header and subtitle. Used by the web-service and AI/process sections. Instrument Serif italic, `clamp(21px, 2.4vw, 30px)`, line-height 1.32, `--ink-2`, `max-width 940px`, `margin 0 0 48px`.

### FAQ (`.faq`, `kx/templates/faq`)

`poster-section` placed before the contact section, `id="faq"`. Header uses the process-steps emphasis pattern (`emphasis` prop split in JSX, `<em>` Instrument Serif italic in `--orange`). Native `<details class="faq-item">`/`<summary>`, no JS, so every answer is in the HTML. List capped at 940 px with `1px --rule` top rule and a bottom rule per item. Summary: Familjen 700 22 (19 at ≤640), `--ink`, min-height 44 at ≤640, a mono `+` in `--orange` that becomes `−` when open (the state is also carried by `[open]`, not colour alone). `hover` turns the question `--orange` (colour only, no motion). `:focus-visible` ring `2px solid --orange`, offset 2 px. Answer: 16/1.6 `--ink-2`, max 780 px. Square corners, no shadows, nothing animates, so `prefers-reduced-motion` needs no override. The component also emits the `FAQPage` JSON-LD built from the same visible text. No nav entry.

### Highlighted panel (`.ws-panel`)

`border 1px --rule` plus `border-top 3px --orange`, `bg --bg-2`, two columns with `padding 44px`. Prices stack in `.ws-price`: one `.ws-price-row` per plan (mono 11 `--ink-2` `.plabel` over the big `.amount`; not `--ink-3`, which fails contrast on `--bg-2` in light), gap 18, then the `.iva` chip (`--ink-2`) and a `--ink-2` `.pnote` (14 px, 16 px at ≤640). It is the "recommended offer" pattern: the 3 px top rule in accent marks what is highlighted, same as in step 1 and in the recommended plan.

### Illustration stage (`.ws-stage`, `kx/templates/web-service/illustrations.tsx`)

Lives in the right column of `.ws-panel`, between the `.ws-feats` list and `.ws-closer`. It shows one line drawing per feat, chosen by the list.

- **Box:** `border 1px --rule`, square, no background. Desktop: `flex: 1 1 0` with min 220 / max 320 px, so it only takes the space the left column leaves free and never grows the panel. ≤1100: `aspect-ratio 16/9` (max 320). ≤640: `4/3`.
- **Drawings:** inline SVG, shared `viewBox="40 20 320 200"` so all five sit at the same scale. Line art only: square corners, no shadows, no gradients. Strokes are `vector-effect: non-scaling-stroke` at 1–1.5 px (`.wsi-ink` `--ink-2` 1.25, `.wsi-mid` `--ink-3` 1, `.wsi-rule` `--rule-2` 1 dashed for guides, `.wsi-acc` `--orange` 1.5). `--olive` only as "done/online" (checks, status dot). Fills: `--orange` for one small accent, `--bg-2` to occlude. Colours come only from these classes, so both themes work. Drawn-on strokes (`pathLength="1"` plus dash) opt out of non-scaling-stroke, because Chrome measures a non-scaling dash in screen px and cuts it short.
- **Interaction:** each row is a `<button type="button" class="ws-feat" aria-pressed>`. Mouse hover, keyboard focus and tap all select it; touch `pointerenter` is ignored so scrolling across the list does not switch. Nothing resets the choice: the last one stays (default: first). Active row: heading in `--orange` and text `translateX(6px)` (a position cue, not only colour). `:focus-visible` ring `2px solid --orange`, offset 2 px.
- **Motion:** crossfade of `.45s cubic-bezier(.2,.7,.3,1)` (opacity plus `translateY(8px)`). Drawings never move unprompted (WCAG 2.2.2). On load every drawing rests on its finished frame. Selecting a feat (hover, focus or tap) adds `.is-playing` to the active `.ws-illu` for 14.5 s (about two 8 s loops, stopped in the hold window so the drawing is complete when it rests), then removes it. All keyframes are gated on `.ws-illu.is-playing` (`ws-slot-1…7` build slots, then fade out together). Transform and opacity only, plus `stroke-dashoffset` for drawn lines. Feats beyond the 5 illustrations are not rendered. On devices without hover (`(hover: none)`) the list also steps by itself every 6 s (`AUTO_STEP_MS`), looping, only while the stage is at least half visible and never under `prefers-reduced-motion: reduce`; auto steps move `aria-pressed` and play the drawing but never focus or scroll. The first tap or focus on the list stops it for the rest of the page view (WCAG 2.2.2).
- **Reduced motion:** every animation is declared inside `@media (prefers-reduced-motion: no-preference)`. The static geometry is the final frame (also the resting state when nothing is playing, since several slot keyframes end at `opacity 0`), so with `reduce` you see the finished drawing and the switch is a `.2s` opacity fade.
- SVGs are `aria-hidden="true"`; the list text carries the meaning.

### Testimonials

Instrument Serif quote mark at 200 px in `--orange`, large quote, meta with 48 px square avatar (`bg --orange` and initial), side list of `.pip` (active with `border --orange` and `bg --bg-2`) and 44×44 buttons.

With one item the nav, counter and pips are not rendered and the quote spans the full width. With two or more the section is a labelled carousel (`aria-roledescription`, `aria-label`); each `.pip` is a `<button>` whose `aria-label` starts with the visible name and adds the role and position ("Name, role: testimonio 2 de 3"; role omitted when empty) and has `aria-current="true"` when active, `:focus-visible` is a 2px `--orange` outline with 2px offset (same as the prev/next buttons), and a `.visually-hidden` `role="status"` region (implicitly polite, `aria-atomic`) announces "n of total: name" after prev, next or pip, never on load.

### Team

`.team-card`: 4:5 photo with `border --rule-2` and 3D tilt following the pointer (±6°). To see the "fun" photo, the user scratches off the "serious" photo, painted on a canvas. Round reset button. Below: 22 px name, `01 / 03` index, role in mono `--orange`, 14 px bio and skill tags.

### Contact form

- Label: mono 10, `.12em`, UPPERCASE, `--ink-3`, numbered (`01 · TU NOMBRE`). "Opcional" in `--orange`, right-aligned.
- Field: no box, only `border-bottom 1px --rule`, `padding 14px 0`, 16 px. On focus: `outline: none` and the bottom border turns `--orange`.
- Budget: single-select chips.
- Feedback: `.form-feedback.success` in `--olive` on `--bg-2`; `.error` in `--orange` with `--orange` border and `--orange-tint` background.
- Trap field `.honeypot`, off-screen.

### Footer

`.footer-big`: "KIMOX· STUDIO." on two lines, with the `.orange-bit` and `.olive-bit` pieces. `footer.bot`: mono 11 `--ink-3` row with copyright ("Hecho a mano en Las Palmas de Gran Canaria") on the left and email, Blog and "Volver arriba ↑" on the right (wraps onto several lines if it does not fit).

### Blog

- Hero: eyebrow "CUADERNO · N ENTRADAS", poster H1 with `<em>` and 18 px lead.
- Filter bar between rules: "FILTRAR ↓", chips and counter on the right.
- Featured: badge, meta (category `--orange`, date, minutes), H2, excerpt and "LEER EL ARTÍCULO" button. 320 px visual in `--orange` with 180 px glyph and 45° stripes. On `hover` of the whole row: `bg --bg-2`.
- `.post` card: 220 px cover (≤1100: 180) with 110 px word and cycling color variants `c-1…c-6` (`--orange`, `--bg-2`, `--olive`, `--bg-3`, …), 45° stripes, `N·02` number in the corner, meta, 24 px title, excerpt and "LEER". On `hover`: `translateY(-4px)`, `--orange` border and the "LEER" label moves forward 4 px.

### Post body (`.post-body`)

780 px column, Familjen 18/1.6 `--ink-2`. Standfirst 24/500 `--ink`. `strong` in `--ink` 700. `em` in Instrument Serif italic `--orange`. Inline `code` in mono 0.88em with `bg --bg-2` and `border --rule`. `pre` the same, with `padding 18px 22px` and 14 px. `ol` with mono `01` counter in `--orange`; `ul` with `+`. `h2` and `h3` at 32 and 22 px in UPPERCASE. `blockquote` with `border-left 2px --orange` and italic. `hr` as a `--rule` rule.

---

## 6. Images and iconography

- **Hero:** 3D illustration per theme (`public/hero/hero-<theme>-<750|1100|1495>.{avif,webp}`). Both themes are `<picture>`s in the server HTML; `<source>` media (`prefers-color-scheme`, rewritten from `data-theme` by an inline script) makes only the active one download, eager with `fetchpriority="high"`. Scroll parallax (`data-px="0.45"`) and a blue radial blob `.hero-blob`. At ≤1024 a gradient mask is applied so the text is readable.
- **Projects:** real screenshots in `public/projects/<slug>/` as WebP (`N.webp` 600w, the card fallback for a project with only plain `screenshots` (no `responsive.desktop`); `desktop/` 1600w, `tablet/` 1100w, `mobile/` 600w; q78) plus a 30 px logo (96w WebP). The home card shows `desktop/1.webp`; the detail page uses desktop, tablet and mobile for the story rows and `hero.src` for the hero. Images and logos load lazily (`loading="lazy"`), except the detail page hero, which loads eagerly with `fetchpriority="high"`.
- **Team:** real photos in `public/team/` as WebP (≥760×950 cover size, serious and fun). The "serious" canvas image loads when the card is within 400 px of the viewport; names are `h3`.
- **Blog covers:** no images. They are color blocks with a typographic word and `repeating-linear-gradient(45deg, …)` stripes. Keep that pattern and do not add stock photos.
- **Icons:** almost none. Text glyphs are used (`↓ ↑ ‹ › + ·`) and 14 px inline SVG only in the theme toggle and the photo reset button. Do not add an icon library. Brand icons (Instagram, TikTok, App Store, Google Play) are inline SVG paths from Simple Icons (CC0) in `components/BrandIcon.jsx`, still no library; the project page uses no text arrows. `→` survives only as a decorative blog cover glyph, never on a link or button.
- **Logo:** `public/logos/icon.svg` (black block with "ks;"), the same in both themes.
- The OG images (`app/opengraph-image.jsx` and the post one) replicate the dark palette in hard-coded hex: Satori does not read CSS variables.

---

## 7. Motion

| Use | Duration | Curve |
|---|---|---|
| Color, background and border on `hover` | `.15s`–`.2s` | `ease` (default) |
| Row and card background, `hover` shifts | `.25s` | `ease` |
| Theme change (`body`) | `.3s` | `ease` |
| Mobile panel, cursor ring, photo tilt | `.22s`–`.5s` | `cubic-bezier(.2,.7,.3,1)` (the house curve) |
| Marquee | `32s` | `linear infinite` (not under `prefers-reduced-motion: reduce`, where one copy wraps; items and `+` stars alternate as siblings, only the first of the four copies is real content and carries hidden ", " separators) |
| Cursor | rAF lerp, factor 0.18 | JS (`lib/cursor.js`) |

- On `hover`, the maximum shift is 3 to 8 px (`translateX`/`translateY`). The only scaling on `hover` is the project card image (`scale(1.04)`, `.4s`, house curve, only under `prefers-reduced-motion: no-preference`).
- Custom cursor: an 8 px dot in `--orange` and a 36 px ring that grows to 64 px over interactive elements (`a, button, input, textarea, [data-hover]`). Hidden on touch devices. On the home it is `#cursor-ring`; on the blog, `#cursor-trail`.

---

## 8. Observed accessibility

- **Focus:** `:focus-visible` rings (`2px solid --orange`, offset 2 px) exist only for `.ws-feat`, `.faq-item summary`, `.billing-toggle button`, `.t-side .pip` and `.t-nav button` (testimonials carousel), the project card pills, the project detail page links and the 404 links (`.nf .links a` in `not-found.css`). Everything else (nav links, `.btn-primary` and the rest) shows the browser's default ring (verified earlier: `outline: rgb(0, 95, 204) auto 1px` on nav links and on `.btn-primary`), which is barely visible on `--orange` or dark `--bg`. Inputs cancel the `outline` (`form input:focus` in `landing.css`) and only change the bottom border color.
- **Reduced motion:** respected in the hero parallax (JS, listens for live changes; `kx/templates/masthead/component.tsx`), the marquee (stops and shows one wrapped copy of the items), `scroll-behavior: smooth` (only under `no-preference`), the project card image zoom, the project pill `hover` shift, the `.shot` fades and the story image entrance of the project detail page (images stay visible). **Still active:** the inertial cursor, the 3D photo tilt and the other `hover` shifts.
- **Theme:** respects `prefers-color-scheme` the first time; after that the saved choice wins.
- **Mobile menu:** when open, the rest of the page is `inert`, scroll is locked, and focus and Escape are handled (`components/Nav.jsx`).
- **Touch targets:** the theme toggle (32×32), the hamburger (36×32) and the language selector (about 28 px tall) are below 44×44. Reaching 44: `.t-nav button`, the home project card pills (`pointer: coarse` or ≤640), and on the project detail page `.pj-pill`, `.pj-big` (about 45 px with its padding) and `.pj-link` (96 px).
- **Minimum text:** 10–11 px UPPERCASE mono is common for metadata and labels.
- **Images:** the project card screenshot is decorative (`alt=""`, inside an `aria-hidden` link; the name and "Ver más" carry the meaning); logos `alt=""` (the name sits next to them); the project hero `<img>` has `alt=""` (the screenshot carries the name visually; the visually hidden `h1` names the project for assistive tech); the home hero's decorative illustration is `aria-hidden` (the project detail hero is not: its `<img>` is `alt=""` with a visually hidden `h1`).

---

## 9. Usage rules

**Do**
- Always use tokens (`var(--…)`) for color; for transparency, `rgba(var(--orange-rgb), α)`. Check every new combination in both themes.
- Section headlines: Familjen 700 UPPERCASE + one word in `<em>` serif `--orange` + final period.
- Interface in Plex Mono UPPERCASE with positive tracking and `01` numbering.
- Structure with 1 px `--rule` rules and square corners. Highlight with `border-top: 3px solid var(--orange)` and `bg --bg-2`/`--bg-3`.
- Put content inside `.wrap`. Use the existing breakpoints (1100, 1024, 640, 480) and the spacing values from §4.
- Buttons: reuse `.btn-primary` or `.btn-secondary` (with `hover` to `--ink`) with a label that stands alone (no `→` or `↗` arrow).
- Transitions of `.2s` or `.25s`. For panel entrances, `cubic-bezier(.2,.7,.3,1)`.
- Add `data-hover` to any clickable element that is not an `a` or `button`, so the custom cursor detects it.
- For any new component: add a visible `:focus-visible` (e.g. `outline: 2px solid var(--orange); outline-offset: 2px`) and disable its animation with `prefers-reduced-motion: reduce`.

**Don't**
- Do not use loose hex values in CSS or in `style={{}}`, and do not create new grays: `--ink-2`, `--ink-3`, `--rule` and `--rule-2` are more than enough.
- Do not use `box-shadow`, decorative gradients (except the 45° stripes and the hero blob) or radii: pills are the exception and are all already listed.
- Do not use `--olive` on CTAs, links or errors. Do not add a third accent color.
- Do not put text in `--mute` except placeholders, nor small `--ink-3` text on `--bg-2` in the light theme.
- Do not use Plex Mono 700 or any Familjen weight other than 400/500/600/700.
- Do not use `cursor: pointer` (the site hides the native cursor) or remove the `outline` without providing an alternative.
- Do not add inline styles to new components. Create a class in the section's stylesheet.
- Do not reuse generic class names (`.hero`, `.sub`, `.head`) in a new stylesheet: see §10.

---

## 10. Detected inconsistencies

1. **`.hero` collision between global sheets.** `app/landing.css:2` and `app/[locale]/blog/blog.css:6` define `.hero`, `.hero h1` and `.hero .sub`. Both are global CSS and stay loaded after client-side navigation. Verified: going from the blog to the home via the logo, the home hero gets `padding-top: 100px` from the blog and all its content drops about 27 px (`clientnav-blog-to-home-dark.png`).
2. **`footer.bot` defined twice with different values:** `landing.css` (`padding 56px 0 32px`, `.04em`, no rule) and `blog.css` (`40px 0 32px`, `.06em`, `border-top`). The `flex-wrap` rule is also duplicated.
3. **Duplicated eyebrow:** `.eyebrow` in `globals.css` and `.hero .eyebrow` in `blog.css`, with the same values copied.
4. **Duplicated `.wrap` at ≤1100:** `globals.css` and `landing.css`.
5. **Dead tokens:** `--card`, `--orange-2` and `--hero-muted` (`globals.css:7,13,21,29,35,43`) have 0 uses. `--mute` has 1 (placeholder).
6. **Misleading name:** `--orange`, `--orange-2`, `--orange-tint`, `--orange-rgb` and `.orange-bit` are blue.
7. **Hard-coded colors that bypass the tokens:**
   - `landing.css`: `.hero-blob` with `rgba(76,125,255,.28)` (the dark-theme blue also in light; should be `rgba(var(--orange-rgb), .28)`).
   - `landing.css`: photo reset button `rgba(14,12,10,.7)`, a warm black outside the palette.
   - `blog.css:139,201`: stripes `rgba(0,0,0,.08)`.
   - `kx/templates/page/component.tsx:23-24`: `#0a0a0a`, `#ffffff`, `#f5f5f5` (branch not used by the home, which passes `chrome: "none"`).
8. **Inline styles instead of classes:** `components/BlogPostClient.jsx:29-109` (post header, H1, meta and column with sizes and fonts repeated by hand) and `components/BlogClient.jsx:152-173` ("cargar más" button: `border 1.5px var(--ink)`, `borderRadius: 999`, Familjen 14/500. It is the only button with a 1.5 px border and a non-mono font).
9. **Misaligned breakpoints:** the nav collapses at ≤1024 (`max-width: 1024px` in `globals.css`), but `Nav.jsx` (`matchMedia('(min-width: 1101px)')`) closes the panel with `min-width: 1101px`. Between 1025 and 1100 px, a menu opened before resizing stays hidden but keeps `inert` and the scroll lock (inferred from the code, not reproduced). The rest of the layout changes at 1100, not 1024.
10. **Plex Mono 700 not loaded:** used for the `+` markers in `landing.css` and `blog.css`, but the `<link>` in `layout.jsx` only requests 400;500;600, so the browser synthesizes the bold.
11. **Inconsistent CTA weight:** `.web-service .ws-cta` (`landing.css`) does not declare `font-weight` (stays at 400), while the other CTAs use 600. Tracking `.08em` versus `.04em`.
12. **Native cursors that contradict `cursor: none`:** `crosshair` and `pointer` in `landing.css` (the photo controls).
13. **Focus styles are the exception.** Only a few components define `:focus-visible` (see §8); form inputs also remove the `outline`.
14. **Partial `prefers-reduced-motion`:** the marquee, `scroll-behavior`, the project card and the project detail page image entrance are guarded (see §8); the inertial cursor, the 3D photo tilt and the other `hover` shifts are not.
15. **Insufficient contrast:** `--mute` placeholder (3.32 and 2.85); `--ink-3` on `--bg-2` in light (4.24; the project card `hover` already uses `--ink-2` for it); `.post.c-5` cover with `--ink` on `--orange` in light (2.85, `blog.css:195-196`); input border `--rule` (≈1.2:1).
16. **Web-as-a-service panel on mobile:** `.ws-main` and `.ws-includes` keep `padding: 44px 44px 40px` at 390 px (`landing.css`; no override at ≤640). The text ends up in a column about 240 px wide (screenshot `hm-light-04.png`).
17. **Mixed font-family quoting:** single quotes in `globals.css` and `blog.css`, double in `landing.css`, and no quotes in the `style={{}}` values (`'IBM Plex Mono, monospace'`). It works, but it makes search and replace harder.
