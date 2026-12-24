# Design System: 墨韻打字・倉頡五代極簡練習室 (CJ5 Minimalist Typing)
**Project ID:** 4510913343409091917

## 1. Visual Theme & Atmosphere
Inspired by Monkeytype's ultra-focused, distraction-free typing aesthetic, the interface embraces a calm, eye-friendly **Dark Matte Minimalist** atmosphere by default, paired with an optional **Warm Paper Light Minimalist** mode. The density is airy and deliberate, prioritizing generous negative space around the typing canvas so beginners feel zero cognitive overload. Visual hierarchy is communicated quietly through tonal surface shifts, crisp typographic contrast, and selective Warm Amber Gold highlights rather than ornamental chrome, heavy shadows, or saturated banners. When typing begins, secondary navigation gently recedes into Focus Mode, leaving only the text passage, smooth caret, and tactile virtual keyboard.

## 2. Color Palette & Roles

### Dark Matte Theme (Default)
* **Deep Matte Charcoal (`#323437`)** — Primary page canvas background; low-glare neutral dark base engineered for extended eye comfort.
* **Obsidian Slate (`#2c2e31`)** — Recessed pill bars, segmented mode switchers, and virtual keyboard tray background.
* **Deep Carbon (`#1e1f22`)** — Modal overlays, settlement result cards, elevated dashboard panels, and subtle depth wells.
* **Graphite Keycap (`#282a2d`)** — Tactile resting surface for virtual keycaps and interactive radical cards, bordered by Hairline Slate (`#3e4145`).
* **Warm Amber Gold (`#e2b714`)** — Primary signature accent used for the smooth typing caret, active navigation indicators, next-key virtual keyboard highlights, primary metrics, and primary call-to-action buttons.
* **Soft Warm Off-White (`#d1d0c5`)** — Completed/typed characters, primary headings, and active readable content.
* **Low-Contrast Ash Gray (`#646669`)** — Untyped target characters, inactive controls, subtle metadata labels, and quiet dividers.
* **Soft Coral Red (`#ca4754`)** — Mistyped characters, error underlines, high-error heatmap keys, and gentle mistake indicators (paired with Deep Rose Wash `#7e2a33`).
* **Muted Sage Mint (`#7ec89b`)** — Subtle streak/combo reinforcement, mastered level checkmarks, and low-error heatmap indicators.

### Light Minimalist Theme (One-Click Toggle)
* **Warm Paper Alabaster (`#f5f4f0`)** — Soft glare-free light canvas background.
* **Muted Stone (`#eae8e1`)** — Recessed mode bars and keyboard tray surface.
* **Pure Chalk Surface (`#ffffff`)** — Keycaps, tutorial cards, and result panels with Delicate Sand Border (`#dcd9d0`).
* **Deep Honey Amber (`#c28e0e`)** — High-contrast primary accent for light mode caret, active tabs, and target keycap highlights.
* **Charcoal Ink (`#2c2e31`)** — Typed characters and primary text.
* **Warm Pebble Gray (`#9b9a94`)** — Untyped text and secondary chrome.
* **Crisp Coral Crimson (`#c43b48`)** — Error feedback and weak-key alerts.

## 3. Typography Rules
* **Chinese & Interface Sans (`Noto Sans TC` / `NOTO_SANS`)**: Used for Traditional Chinese typing passages, headings, tutorial explanations, and navigation labels. Clean, open counters ensure stroke clarity for Cangjie beginners.
* **Monospace Code & Keycaps (`JetBrains Mono` / `JETBRAINS_MONO`)**: Used for English typing passages, keycap Latin letters, Cangjie radical code sequences, real-time speed/accuracy readouts (`tabular-nums`), and timer counters.
* **Hierarchy & Rhythm**:
  * Typing Passage Canvas: Large `32px–36px`, regular weight (`400`), generous line height (`1.85`), airy CJK tracking (`0.08em`) for effortless visual scanning.
  * Live Metric Readouts: Bold monospace `28px–36px` in Warm Amber Gold (`#e2b714`) with uppercase `11px` Ash Gray labels.
  * Smooth Caret: Crisp `2.5px` vertical bar in Warm Amber Gold gliding smoothly between characters with gentle idle pulse.

## 4. Component Stylings
* **Navigation Bar**: Ultra-minimalist single-row top bar with subtle icon-text brand mark on the left, clean text links (`自由練習`, `漸進闖關`, `新手教學`, `數據與弱點`) centered or left-aligned, and quiet monochrome utility icon buttons (sound, theme, help `?`, IME settings) on the right. Softly fades to low opacity during active typing (Focus Mode).
* **Mode & Timer Pill Bar**: Centered recessed Obsidian Slate (`#2c2e31`) capsule with gently rounded corners (`8px`), separating Mode (`倉頡五代`, `速成`, `英文`), Level/Scope, Timer (`30s`, `60s`, `180s`, `∞`), and Beginner Hint toggle with hairline vertical dividers.
* **Virtual Keyboard & Keycaps**: Centered matte tray (`12px` corners) holding gently rounded (`6px`) tactile keycaps with subtle bottom thickness simulating mechanical travel. Each keycap pairs a muted top-left Latin letter with a clear centered Cangjie radical. The next required key glows with a Warm Amber Gold border and subtle amber fill; heatmap mode smoothly interpolates key surfaces from neutral to amber to Soft Coral Red by error rate.
* **Buttons & Interactive Controls**: Gently rounded corners (`8px`) for primary Warm Amber Gold actions (dark charcoal text for legibility) and ghost/text buttons for secondary actions. Tactile press scale micro-interaction on click.
* **Cards, Modals & Charts**: Flat matte Deep Carbon (`#1e1f22`) containers with gently rounded corners (`12px`), `1px` Hairline Slate border, and whisper-soft ambient elevation only on modals. Trend charts use minimalist hairlines and glowing Warm Amber Gold data lines with clean tooltips.

## 5. Layout Principles
* **Single-Column Calm Focus**: Primary content constrained to a clean centered container (`max-w-5xl`, `1024px`–`1120px`), with generous vertical breathing room separating navigation, mode bar, typing stage, and virtual keyboard.
* **Zero Distraction**: No sidebars, no promotional banners, no noisy card shadows. Every pixel supports reading clarity, muscle memory, and calm typing rhythm.
* **Responsive Clarity**: Desktop-first typing workstation layout that adapts gracefully to narrower laptop screens without crowding the virtual keyboard or truncating Cangjie radical hints.
