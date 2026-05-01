# 🏗 BuildPro Construction Website

A production-ready, **multi-language construction company website** built with **Next.js 15**, **Tailwind CSS v4**, **Framer Motion**, and **next-themes**. Designed to showcase construction work and convert new customers through a polished quote-request flow.

![BuildPro Hero](public/hero-modern.png)

---

## ✨ Features

- **Google/Stripe-level UI** — editorial typography, animated scroll effects, glassmorphism, bento grids
- **Multi-language (i18n)** — English 🇬🇧 & Swedish 🇸🇪 with middleware-based locale detection
- **Dark / Light mode** — system-aware theme toggle powered by `next-themes`
- **Framer Motion animations** — parallax hero, `CountUp` on scroll, staggered reveals, floating badges
- **Marquee strip** — scrolling certification ticker (pauses on hover)
- **Customer quote form** — full validation, loading state, success confirmation
- **Figma design-token push** — script to sync color, spacing, typography & radius variables to Figma via REST API
- **Fully responsive** — mobile navbar with animated hamburger + overlay menu
- **SEO-ready** — metadata, semantic HTML, optimised `next/image`

---

## 🗂 Project Structure

```
buildpro-construction/
├── app/
│   ├── [lang]/                   # i18n route segment
│   │   ├── layout.js             # Root layout — loads dict, wraps ThemeProvider
│   │   ├── page.jsx              # Homepage (Server Component)
│   │   ├── HomeClient.jsx        # Homepage UI (Client Component)
│   │   ├── about/page.jsx        # About page
│   │   ├── services/page.jsx     # Services page
│   │   ├── projects/page.jsx     # Projects portfolio
│   │   └── contact/page.jsx      # Contact / quote form
│   ├── components/
│   │   ├── Navbar.jsx            # Sticky nav, mobile menu, theme + lang toggle
│   │   ├── Footer.jsx            # Footer with links & certifications
│   │   └── theme-provider.jsx    # next-themes wrapper
│   └── globals.css               # Tailwind v4 design system + custom utilities
├── dictionaries/
│   ├── en.json                   # English content
│   └── sv.json                   # Swedish content
├── lib/
│   └── dictionary.js             # Server-only dictionary loader
├── middleware.js                 # Locale detection + redirect
├── scripts/
│   └── push-to-figma.mjs        # Figma Variables API push script
├── figma/
│   └── tokens.json               # Exported design tokens (Token Studio format)
└── public/
    ├── hero-modern.png
    ├── why_choose_us_modern.png
    └── cta_banner_modern.png
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ — [nodejs.org](https://nodejs.org)
- **npm** 9+ (bundled with Node)

### 1 — Clone & Install

```bash
git clone https://github.com/4010424ali/buildpro-construction.git
cd buildpro-construction
npm install
```

### 2 — Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The middleware auto-redirects `/` → `/sv` (default locale).

### 3 — Build for Production

```bash
npm run build
npm start
```

> **Tip:** If you see an `originalFactory.call` error after switching bundlers, clear the cache:
> ```bash
> rm -rf .next && npm run dev
> ```

---

## 🌍 Internationalisation (i18n)

Language is driven by the `[lang]` URL segment.

| URL | Language |
|-----|----------|
| `/en` | English |
| `/sv` | Swedish (default) |

### How it works

1. **`middleware.js`** — intercepts requests with no locale prefix, redirects based on `Accept-Language` header (falls back to `sv`).
2. **`lib/dictionary.js`** — server-only loader that dynamically imports the matching JSON.
3. **`[lang]/layout.js`** — async Server Component that fetches the dictionary and passes it as props to `<Navbar>` and page components.
4. **`[lang]/page.jsx`** — passes `dict` + `lang` down to `<HomeClient>` (Client Component).

### Adding a New Language

1. Create `dictionaries/de.json` (copy `en.json` and translate all values).
2. Add `"de"` to the `locales` array in `middleware.js`.
3. Register the import in `lib/dictionary.js`:
   ```js
   de: () => import('../dictionaries/de.json').then(m => m.default),
   ```
4. Add the button in `Navbar.jsx`:
   ```jsx
   {['en', 'sv', 'de'].map((l) => ( ... ))}
   ```

---

## 🎨 Design System

Built on **Tailwind CSS v4** with CSS custom properties for full light/dark mode support.

### Brand Color Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--color-orange` | `#F4520A` | Primary brand, CTAs, active states |
| `--color-orange-dark` | `#D94408` | Hover states |
| `--color-orange-light` | `#F97316` | Subtle accents |

### Semantic Tokens (light / dark)

| Token | Light | Dark |
|-------|-------|------|
| `background` | `#FCFCFC` | `#0A0A0C` |
| `card` | `#FFFFFF` | `#18181B` |
| `muted-foreground` | `#71717A` | `#71717A` |
| `border` | `#E4E4E7` | `#27272A` |

### Custom Utility Classes

| Class | Description |
|-------|-------------|
| `.glass` | Glassmorphism with `backdrop-blur` + border |
| `.glass-dark` | Dark-only glass for overlays and floating cards |
| `.glass-orange` | Orange-tinted glass |
| `.text-gradient-orange` | Gradient text orange → amber |
| `.text-gradient-white` | Gradient white → translucent |
| `.marquee-track` | Infinite horizontal scroll animation |
| `.marquee-pause:hover` | Pauses marquee on pointer hover |
| `.editorial-num` | Giant outlined number (01, 02…) |
| `.divider-orange` | 48×3 px orange rule for section labels |

### Typography

| Variable | Font | Weights | Usage |
|----------|------|---------|-------|
| `--font-heading` | Plus Jakarta Sans | 400–800 | All headings |
| `--font-body` | Inter | 400–600 | Body, labels |

---

## 📄 Pages

### `/[lang]` — Homepage
| Section | Description |
|---------|-------------|
| **Hero** | Parallax background image, animated ping badge, gradient headline, floating stat card, scroll indicator |
| **Marquee** | Infinite scrolling certification strip, pauses on hover |
| **Services** | Sticky label column + numbered editorial list, icon morphs orange on hover |
| **Stats bento** | `CountUp` numbers animate from zero on scroll, orange accent card |
| **Why Us** | Split layout with real photo, two floating animated badges |
| **Process** | 4 connected steps with connector lines |
| **Testimonials** | Star ratings, large decorative quote glyph |
| **CTA** | Full-bleed background, ambient orange glow, dual action buttons |

### `/[lang]/services` — Services
Alternating split layout (image left/right + text) for 6 service types with feature tags and individual CTAs.

### `/[lang]/projects` — Portfolio
Full-bleed project cards with location, year, area, and value metadata. Featured cards span 2 columns in a 3-column grid.

### `/[lang]/about` — About
Company origin story, core values grid (6 cards), milestone timeline, leadership team grid with photos.

### `/[lang]/contact` — Contact & Quote Form
| Field | Validation |
|-------|------------|
| First / Last name | Required |
| Email | Required, valid format |
| Phone | Required |
| Company | Optional |
| Service type | Required (select) |
| Budget range | Optional (select) |
| Timeline | Optional (select) |
| Project description | Required (textarea) |

Includes inline error messages, animated loading spinner, and a success screen on submission.

---

## 🖼 Figma Integration

Syncs the full design system to a Figma file as **Variable Collections**.

### Setup

1. Create a [Figma Personal Access Token](https://www.figma.com/settings) → *Account Settings → Personal access tokens*
2. Create a blank Figma file; copy the key from its URL:
   ```
   https://figma.com/file/XXXXXXXXXXXXXXXX/your-file-name
                           ^^^^^^^^^^^^^^^^  ← FILE_KEY
   ```

### Run the push script

```bash
FIGMA_TOKEN=your_token FIGMA_FILE_KEY=your_file_key node scripts/push-to-figma.mjs
```

### What gets created in Figma

| Collection | Contents |
|------------|----------|
| 🎨 Colors | 18 tokens — Light + Dark modes (brand, bg, text, border, semantic, overlay) |
| 📐 Spacing | 16 steps — 4 px → 128 px |
| 🔤 Typography | 13 font-size steps — 12 px → 120 px |
| ⬜ Radius | 6 border-radius tokens |

Also exports `figma/tokens.json` for import via **Token Studio** plugin.

### Import via Token Studio (for component styles)

1. Figma → Plugins → search **Token Studio**
2. Load `figma/tokens.json` to apply component and text styles

---

## 🛠 Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| [Next.js](https://nextjs.org) | 15.4 | React framework, App Router, i18n routing |
| [React](https://react.dev) | 19 | UI library |
| [Tailwind CSS](https://tailwindcss.com) | 4.x | Utility-first CSS |
| [Framer Motion](https://www.framer.com/motion) | 12.x | Animations |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4 | Dark/light mode |
| [Lucide React](https://lucide.dev) | latest | Icons |
| [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | latest | Conditional classnames |

---

## 📜 Available Scripts

```bash
npm run dev      # Start dev server on localhost:3000
npm run build    # Production build
npm start        # Serve production build
npm run lint     # ESLint
```

---

## 🤝 Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit: `git commit -m "Add your feature"`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📃 License

MIT — free for personal and commercial use.

---

<p align="center">
  Built with Next.js 15 · Tailwind CSS v4 · Framer Motion
</p>
