# fztpl — IT Company Website

A premium, fully responsive IT company landing page built with **React** and **Framer Motion**. Features a dark obsidian theme with warm gold and dusty rose accents, glassmorphism UI components, scroll-driven animations, and a mobile-first layout that adapts fluidly from 320px phones to 4K displays.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 (functional components + hooks) |
| Animations | Framer Motion |
| Styling | Inline styles with CSS custom values |
| Typography | Syne (display) · DM Mono (monospace) via Google Fonts |
| Build target | Single `.jsx` file — drop into any React environment |

---

## Project Structure

```
showcase-08/
├── 4th-jun  # Full single-file React app
└── README.md                
```

The entire site lives in one `.jsx` file, organized into clearly separated component sections:

```
App
├── Navbar
├── HeroSection
├── ClientsSection          ← infinite marquee ticker
├── StatsSection            ← animated counters
├── ServicesSection         ← 6 service cards
├── AboutSection            ← two-column + terminal card
├── TestimonialsSection     ← auto-cycling carousel
├── TeamSection             ← team member cards
├── CTASection
└── Footer
```

---

## Features

### Design System
- **Premium color palette** — deep obsidian `#08090d` base, warm gold `#c9a84c`, dusty rose `#c47fa0`, and silver mid-tones
- **Glassmorphism cards** — layered gradients, `backdrop-filter: blur`, and dynamic neon border glow on hover
- **Gradient text** — gold → soft gold → rose flow on key headlines
- **Custom scrollbar** — 3px gold-tinted track matching the brand

### Animations & Interactions
- **Hero headline** — staggered word-by-word reveal using cubic-bezier easing
- **Parallax scroll** — hero content scrolls at reduced speed via `useTransform`
- **Cursor parallax** — grid background shifts subtly with mouse movement on desktop
- **Scroll-triggered reveals** — every section uses `useInView` for entrance animations
- **Animated counters** — stats count up from zero when scrolled into view
- **Spring-physics hover** — cards lift and scale with `type: "spring"` on hover
- **Infinite ticker** — client logos scroll continuously with fade masks on edges
- **Testimonial carousel** — crossfade transitions with `AnimatePresence`, auto-cycles every 4.5s
- **Blinking terminal cursor** — looping opacity animation in the about section terminal

### Responsive & Mobile-First
- **Fluid typography** — every `font-size` uses `clamp(min, preferred, max)` — no fixed breakpoints
- **Fluid spacing** — all `padding` and `gap` values use `clamp()` for smooth scaling
- **Auto-fit grids** — CSS `repeat(auto-fit, minmax(...))` reflows naturally at any width
- **`100svh` hero** — uses safe viewport height for mobile browsers with dynamic toolbars
- **Hamburger nav** — slides in as a full-height drawer on mobile (`< 768px`) with animated hamburger → X transition and a frosted backdrop overlay
- **`useIsMobile` hook** — React-state–based breakpoint detection; drives layout switching without media queries

### Components

| Component | Props | Description |
|---|---|---|
| `GlassCard` | `accentColor`, `hover`, `noAnim`, `style` | Glassmorphism card with spring hover lift and neon glow |
| `PremiumButton` | `variant` (`gold` / `outline`), `full`, `onClick` | Two-style CTA button with glow on hover |
| `AnimatedCounter` | `value` (string e.g. `"340+"`) | Counts up from 0 when scrolled into view |
| `SectionHeader` | `tag`, `title`, `subtitle`, `accent` | Staggered section title block |
| `useIsMobile` | — | Returns `true` when viewport width < 768px |

---

## Getting Started

### Prerequisites
- Node.js 18+
- A React project (Vite, Create React App, Next.js, etc.)

### Installation

1. Install dependencies:

```bash
npm install framer-motion
```

2. Add the Google Fonts import to your `index.html` `<head>` (or it's injected automatically via the `<style>` tag inside the component):

```html
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
```

3. Copy `NexaCore_IT_Website.jsx` into your project's `src/` folder.

4. Import and render the component:

```jsx
// src/main.jsx or src/App.jsx
import FztplWebsite from './NexaCore_IT_Website';

export default function App() {
  return <FztplWebsite />;
}
```

5. Start the dev server:

```bash
npm run dev
```

---

## Customization

### Colors
All colors are defined in a single palette object at the top of the file:

```js
const P = {
  bg:       "#08090d",   // Page background
  bgCard:   "#0f1117",   // Card background (start)
  bgCard2:  "#13161f",   // Card background (end)
  gold:     "#c9a84c",   // Primary accent
  goldSoft: "#e8c97a",   // Light gold highlight
  goldDim:  "#8a6d2f",   // Dark gold (buttons, scrollbar)
  rose:     "#c47fa0",   // Secondary accent
  silver:   "#8899aa",   // Body text
  silverLt: "#b8ccd8",   // Light body text
  white:    "#eef2f8",   // Headings
  muted:    "#3d4758",   // Subdued text
  border:   "#1e2535",   // Card borders
};
```

### Content
All data is defined as constants near the top of the file — easy to swap in real content:

```js
const SERVICES = [ ... ];     // 6 service cards
const STATS    = [ ... ];     // 4 stat counters
const TEAM     = [ ... ];     // Team member cards
const CLIENTS  = [ ... ];     // Ticker logos
const TESTIMONIALS = [ ... ]; // Carousel quotes
```

### Mobile Breakpoint
The `useIsMobile` hook defaults to `768px`. Change it in one place:

```js
const check = () => setM(window.innerWidth < 768); // ← adjust here
```

---

## Browser Support

| Browser | Support |
|---|---|
| Chrome / Edge | ✅ Full |
| Firefox | ✅ Full |
| Safari (iOS & macOS) | ✅ Full (`100svh` + `-webkit-text-size-adjust` handled) |
| Samsung Internet | ✅ Full |

---

## Performance Notes

- All scroll animations use `useInView` with `{ once: true }` — they fire once and never re-run
- Mouse parallax is disabled on mobile to avoid unnecessary event listeners
- Google Fonts are loaded via a single `@import` inside a scoped `<style>` tag — no extra `<link>` needed in the HTML shell
- No external icon libraries — all icons are Unicode characters, zero-weight

---

# ai-initiative-4th-jun
