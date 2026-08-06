# MVM Cargo Corporate Website

Premium multilingual corporate single-page platform for logistics and grain markets.

Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and next-intl.

## Highlights

- Enterprise-grade frontend architecture with reusable section components
- Deep corporate dark theme with reusable glassmorphism UI primitives
- English and Ukrainian localization with locale-based routing
- Content centralized in locale dictionaries for rapid business updates
- Production-ready build with static generation for supported locales

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript 5
- Tailwind CSS 4
- Framer Motion
- next-intl
- lucide-react

## Quick Start

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Open in browser:

- http://localhost:3000
- http://localhost:3000/en
- http://localhost:3000/ua

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project Structure

```text
.
├── next.config.mjs
├── src
│   ├── app
│   │   ├── [locale]
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components
│   │   ├── Companies.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Network.tsx
│   │   ├── Services.tsx
│   │   ├── Stats.tsx
│   │   └── ui
│   │       └── GlassCard.tsx
│   ├── i18n.ts
│   ├── messages
│   │   ├── en.json
│   │   └── ua.json
│   └── proxy.ts
└── public
```

## Internationalization

- Supported locales: `en`, `ua`
- Default locale: `en`
- Routing and locale detection are configured in `src/proxy.ts`
- Message loading and locale validation are configured in `src/i18n.ts`

### Content Source of Truth

All user-facing content is managed under `HardcodedData` in:

- `src/messages/en.json`
- `src/messages/ua.json`

This includes:

- Navigation labels and links
- Section headings and body text
- CTA labels and URLs
- Placeholder image URLs

## Images and Assets

- Put production assets in `public/images/...`
- Prefer `AVIF` for photo-heavy backgrounds
- Use `WebP` as fallback where needed
- Use `SVG` for logos and icons
- Keep hero and card images optimized per viewport

Example JSON value:

```json
{
	"backgroundImageUrl": "/images/hero/hero-main.avif"
}
```

## Styling and Motion Guidelines

- Reuse the shared glassmorphism class via `GlassCard`
- Keep animations subtle: fade-in, staggered grids, spring hover states
- Preserve responsive behavior for desktop and mobile

## Build and Production Check

```bash
npm run build
npm run start
```

## Git Workflow

1. Create a feature branch
2. Commit logically grouped changes
3. Open a pull request with screenshots for UI changes
4. Keep content updates in `src/messages/*.json`

## License

Proprietary project for MVM Cargo website development.
