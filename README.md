# Premium Portfolio

A sleek, modern developer portfolio built with Next.js 15 and designed for visual impact. Features glassmorphism UI, animated gradient orbs, shimmer text effects, smooth scroll-driven animations, and a fully responsive layout.

## Tech Stack

- **Framework** — Next.js 15 (App Router)
- **Language** — TypeScript
- **Styling** — TailwindCSS v4 + shadcn/ui
- **Animations** — Framer Motion
- **Icons** — Lucide React
- **Font** — Inter + JetBrains Mono (via next/font)

## Features

- Glassmorphism cards with animated gradient border glow on hover
- Animated gradient orbs + floating particles in hero background
- Shimmer text effect on hero name
- Smooth blur-in reveal animations across all sections
- Active navbar link indicator with spring animation
- Custom cursor effect
- Loading screen with animated logo
- Categorized skills grid with icons
- Project cards with image hover zoom + overlay gradient
- Responsive glass navbar with mobile menu
- Minimal footer
- Dark mode by default
- Fully responsive (mobile-first)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project Structure

```
├── app/
│   ├── globals.css          # Theme variables + custom animations
│   ├── layout.tsx           # Root layout with fonts & metadata
│   └── page.tsx             # Main page composition
├── components/
│   ├── about-section.tsx    # About + skills grid
│   ├── contact-section.tsx  # Contact glass card
│   ├── custom-cursor.tsx    # Custom cursor effect
│   ├── footer.tsx           # Minimal footer
│   ├── glass-navbar.tsx     # Glassmorphism navbar with active indicator
│   ├── hero-section.tsx     # Hero with gradient orbs + particles
│   ├── loading-screen.tsx   # Animated loading screen
│   ├── project-card.tsx     # Individual project card
│   ├── project-section.tsx  # Projects grid with skeleton loading
│   ├── section-divider.tsx  # Animated divider between sections
│   ├── skeleton-loader.tsx  # Skeleton placeholder
│   └── ui/                  # shadcn/ui components
├── lib/
│   ├── data.ts              # All portfolio data (personal info, projects)
│   └── utils.ts             # Utility functions
└── public/
    └── profile-picture.png  # Avatar image
```

## Customization

Edit `lib/data.ts` to update personal info, skills, projects, and social links. All content is centralized in one file for easy maintenance.

## Deploy

```bash
npm run build
```

Deploy to [Vercel](https://vercel.com), [Netlify](https://netlify.com), or any platform that supports Next.js.

## License

MIT
