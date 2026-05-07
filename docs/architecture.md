# M-Swasth Website — Architecture & Design Document

## Overview

M-Swasth is a static marketing website for M-Swasth Solutions Private Limited, a digital healthcare service provider. Built with Next.js (static export), React, TypeScript, and Tailwind CSS.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (static export) |
| Language | TypeScript (strict mode) |
| UI | React 19 |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion, CSS keyframes |
| Icons | Lucide React |
| Testing | Vitest + React Testing Library |
| Linting | ESLint (Next.js config) |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (fonts, metadata)
│   ├── page.tsx            # Homepage (assembles all sections)
│   ├── globals.css         # Tailwind config + custom CSS vars
│   ├── blog/page.tsx       # Blog listing page
│   ├── contact/page.tsx    # Contact page with form + map
│   ├── privacy-policy/     # Legal policy pages
│   ├── terms-and-conditions/
│   ├── refund-policy/
│   ├── return-policy/
│   ├── shipping-policy/
│   └── grievance-redressal-policy/
├── components/             # Reusable UI components
│   ├── Navbar.tsx          # Responsive nav with mobile menu
│   ├── Hero.tsx            # Hero banner image
│   ├── About.tsx           # About section image
│   ├── WhoWeAre.tsx        # Who We Are section image
│   ├── Services.tsx        # Services section image
│   ├── Testimonials.tsx    # Auto-scrolling testimonial cards
│   ├── EmpoweringHealth.tsx# Empowering Health section image
│   ├── Leaders.tsx         # Leadership team with flip cards
│   ├── FAQ.tsx             # Accordion FAQ
│   ├── Contact.tsx         # Homepage contact form section
│   ├── ContactForm.tsx     # Reusable contact form (client)
│   ├── Blog.tsx            # Homepage blog preview (3 posts)
│   ├── Footer.tsx          # Site footer with links + socials
│   └── __tests__/          # Component tests
├── data/
│   ├── blog-posts.ts       # Single source of truth for blog data
│   └── __tests__/          # Data module tests
└── test/
    ├── setup.ts            # Vitest setup (jest-dom matchers)
    └── mocks.tsx           # Next.js + icon mocks for testing
```

## Design Decisions

### 1. Static Export
- `output: "export"` in next.config.ts for CDN/static hosting
- `images.unoptimized: true` required for static export
- No server-side features (no API routes, no SSR)

### 2. Component Responsibility
- Each component = one visual section of the page
- Components are pure UI — no business logic
- Data is co-located in component files or extracted to `src/data/` when shared

### 3. Form Handling
- Contact forms use `mailto:` links (no backend)
- Forms have proper validation (`required` attributes)
- Forms provide user feedback (submitting/success/error states)
- Labels are properly associated with inputs via `htmlFor`/`id`

### 4. Navigation
- `next/link` for page routes (`/`, `/blog`, `/contact`)
- Native `<a>` for hash anchors (`#about`, `#services`, `#team`)
- Mobile menu toggles with React state

### 5. Styling
- Tailwind CSS with custom CSS variables for brand colors
- Custom animations defined in globals.css
- Responsive design: mobile-first with `sm:`, `md:`, `lg:` breakpoints

### 6. Testing Strategy
- Vitest as test runner (fast, Vite-native)
- React Testing Library for component tests
- Mocks for next/image, next/link, lucide-react
- Tests verify: rendering, user interactions, data integrity, accessibility

## SEO
- Root metadata in `layout.tsx`
- Page-specific metadata on every sub-page via `export const metadata`
- Semantic HTML (`<header>`, `<main>`, `<footer>`, `<section>`, `<article>`)
- Proper alt text on images

## Accessibility
- Form labels linked to inputs via `htmlFor`/`id`
- Aria labels on icon buttons and social links
- Semantic heading hierarchy
- Keyboard-accessible FAQ accordion
