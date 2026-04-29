# SimShot Photography

> A luxury wedding and portrait photography website built with Next.js, React, and Tailwind CSS.

---

## Overview

A fully responsive, production-grade photography portfolio website for SimShot Photography — a Leicester-based wedding and portrait studio. The site features a cinematic dark aesthetic, editorial masonry gallery, animated custom cursor, and a client enquiry form.

---

## Features

- **Cinematic hero** — full-viewport background with Ken Burns zoom animation and staggered text reveal
- **Asymmetric masonry gallery** — 12-column CSS Grid layout with hover effects and full-screen lightbox
- **Scroll reveal animations** — elements animate into view via IntersectionObserver
- **Custom animated cursor** — gold dot with lagging ring (desktop only, hidden on touch devices)
- **Responsive layout** — fully adapted for mobile with hamburger menu, stacked sections, and touch-friendly gallery
- **Sticky frosted-glass nav** — transparent on load, gains blur backdrop on scroll
- **Service packages** — three pricing tiers with hover shimmer effects
- **Enquiry form** — underline-style inputs ready to connect to a form service
- **Single source of truth** — all content (text, images, prices) managed from one `data/content.js` file

---

## Tech Stack

| Tool | Purpose |
|---|---|
| [Next.js 14](https://nextjs.org/) | React framework & routing |
| [React 18](https://react.dev/) | UI component library |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) | Luxury serif display font |
| [Jost](https://fonts.google.com/specimen/Jost) | Clean sans-serif body font |

---

## Project Structure

```
simshot-nextjs/
├── pages/
│   ├── _app.js           # Global app wrapper
│   └── index.js          # Root page — composes all sections
├── components/
│   ├── Cursor.js          # Animated custom cursor (desktop)
│   ├── Lightbox.js        # Full-screen image overlay
│   ├── Nav.js             # Fixed navigation bar
│   ├── MobileMenu.js      # Full-screen mobile menu overlay
│   ├── Hero.js            # Opening full-viewport section
│   ├── About.js           # Photographer intro & portraits
│   ├── Gallery.js         # Masonry photo grid
│   ├── Services.js        # Pricing package cards
│   ├── Quote.js           # Client testimonial
│   ├── Contact.js         # Enquiry form
│   ├── Footer.js          # Footer with social links
│   └── useReveal.js       # Shared scroll-reveal hook
├── data/
│   └── content.js         # All site content & configuration
├── public/
│   └── images/            # Optimised WebP images
└── styles/
    └── globals.css        # All global styles & design tokens
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/simshot-nextjs.git
cd simshot-nextjs

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## Image Optimisation

All images in `/public/images/` should be:
- Format: **WebP** (approx. 30% smaller than JPEG at equivalent quality)
- Resolution: **2000px** on the longest edge
- Quality: **80–85%**
- Colour space: **sRGB**

Recommended tool: [Squoosh](https://squoosh.app/) — free, browser-based, no install required.

---

## Updating Content

All text, images, prices, and contact details are managed from a single file:

```
data/content.js
```

No need to touch any component files for routine content changes.

---

## Customisation

| What | Where |
|---|---|
| Colours & fonts | `styles/globals.css` → `:root` variables |
| Nav links | `data/content.js` → `NAV_LINKS` |
| Gallery images & layout | `data/content.js` → `GALLERY_ITEMS` |
| Pricing packages | `data/content.js` → `SERVICES` |
| Contact details | `data/content.js` → `CONTACT` |
| Social links | `data/content.js` → `FOOTER` |

---

## Deployment

This project is ready to deploy on [Vercel](https://vercel.com/) — the recommended platform for Next.js:

1. Push your code to GitHub
2. Import the repository at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — click **Deploy**

---

## License

This project is private and proprietary. All photography © SimShot Photography. All rights reserved.
