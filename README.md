# NovaWatch Pro — Premium Product Landing Page

> A pixel-perfect, production-quality product landing page built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript**. No frameworks. No dependencies. Just clean, fast, beautiful code.

---

## 🖥️ Live Preview

Open `index.html` directly in any modern browser, or serve it locally:

```bash
# Using Python (built-in)
python -m http.server 8080

# Using Node.js live-server
npx live-server
```

---

## ✨ Features

### Design System
- **Apple-España + Nothing-inspired** dark luxury aesthetic
- CSS custom properties (design tokens) for colors, typography, spacing, and radii
- **Glassmorphism** cards with `backdrop-filter: blur`
- Ambient radial glow effects
- Premium hover animations and micro-interactions
- Alternating dark/light section rhythm

### Sections (10)
| # | Section | Description |
|---|---------|-------------|
| 1 | **Navigation** | Sticky pill navbar, mobile hamburger drawer, active link highlighting |
| 2 | **Hero** | Full-viewport product showcase, floating watch animation, floating stat badges |
| 3 | **Features** | 6-card glassmorphism grid with 3D tilt on hover |
| 4 | **Specifications** | Orbiting ring animation + spec cards |
| 5 | **Gallery** | 3-column image grid with zoom & glow overlays |
| 6 | **Reviews** | 3 testimonial cards with avatars and star ratings |
| 7 | **Pricing** | 3-tier cards (Basic / Pro / Ultra) with a "Most Popular" featured card |
| 8 | **FAQ** | Accessible accordion with smooth height animation |
| 9 | **Newsletter** | Email form with validation and toast notification |
| 10 | **Footer** | Brand, links, social icons, contact info, copyright |

### JavaScript Features
- ⏳ **Loading screen** with minimum display time for premium feel
- 📊 **Scroll progress bar** — gradient indicator at page top
- 📌 **Sticky navbar** — glass effect activates on scroll
- 🍔 **Mobile hamburger menu** — animated open/close drawer
- 🔵 **Active nav links** — updates as you scroll through sections
- 🔢 **Counter animations** — numbers count up with easing when in viewport
- 🪗 **FAQ accordion** — smooth max-height animation, keyboard accessible
- 🔔 **Toast notifications** — newsletter subscribe + pricing cart events
- ⬆️ **Back-to-top button** — appears after 400px scroll
- 🖱️ **Hero cursor parallax** — watch follows mouse subtly
- 🎠 **Card 3D tilt** — feature cards tilt on mouse move (desktop)
- ⚡ **Performance** — animations paused when off-screen, passive scroll listeners

---

## 📁 Folder Structure

```
product-landing-page/
├── index.html          # Semantic HTML5 document
├── style.css           # Full CSS with custom properties
├── script.js           # Vanilla JavaScript (~400 lines)
├── README.md           # This file
└── images/
    ├── hero-watch.png  # Hero product image
    ├── gallery1.jpg    # Lifestyle shot
    ├── gallery2.jpg    # Detail/macro shot
    ├── gallery3.jpg    # On-wrist lifestyle
    ├── user1.jpg       # Review author 1
    └── user2.jpg       # Review author 2
```

---

## 🎨 Design Tokens

All design decisions live in CSS custom properties at `:root` in `style.css`:

```css
/* Key Colors */
--color-pure-black:   #000000   /* Hero canvas */
--color-obsidian:     #1d1d1f   /* Card surfaces */
--color-apple-blue:   #0071e3   /* Primary CTA */
--color-halo-blue:    #2997ff   /* Links, accents */
--color-iris-violet:  #8668ff   /* Gradient accent */
--color-signal-orange:#f56900   /* Section eyebrows */

/* Border Radii */
--radius-full: 980px   /* Pill nav, buttons */
--radius-lg:   28px    /* Cards */
--radius-xl:   36px    /* Buttons */
```

---

## 📐 Responsive Breakpoints

| Breakpoint | Description |
|------------|-------------|
| `> 1024px` | Full desktop layout, 3-column grids |
| `≤ 1024px` | Tablet — stacked hero, 2-column features |
| `≤ 768px`  | Mobile — hamburger nav, single columns |
| `≤ 480px`  | Small mobile — stacked CTA buttons |

---

## ♿ Accessibility

- Semantic HTML5 landmarks (`<nav>`, `<main>`, `<footer>`, `<article>`, `<section>`)
- `aria-label`, `aria-expanded`, `aria-controls`, `role` attributes throughout
- Keyboard navigation for FAQ accordion (Arrow keys, Home, End)
- `:focus-visible` outlines for keyboard users
- `prefers-reduced-motion` respected via CSS transitions
- `alt` text on all images
- `aria-live="polite"` on toast for screen reader announcements

---

## 🚀 Performance

- No external JS dependencies (zero KB JS overhead)
- `loading="lazy"` on all below-fold images
- `IntersectionObserver` for reveal animations (no scroll event spam)
- Passive scroll event listeners (`{ passive: true }`)
- Floating animations paused when elements are off-screen
- `requestAnimationFrame` for cursor parallax effect
- Google Fonts loaded with `preconnect` hints

---

## 🛠️ Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |
| IE 11 | ❌ Not supported |

---

## 📄 License

MIT License — free to use, modify, and distribute for personal and commercial projects.

---

## 👨‍💻 Built With

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, Grid, Flexbox, animations
- **Vanilla JS** — ES6+, IntersectionObserver, requestAnimationFrame
- **Poppins** — Google Fonts (400, 500, 600, 700, 800)

---

*NovaWatch Pro Landing Page — A portfolio-grade frontend project.*
