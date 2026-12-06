# Manzil — property sample template

A real-estate agency site rebuilt as a real Next.js app with its own design system.

## Design system
- **Type:** Bricolage Grotesque for headings, Karla for body, Almarai for Arabic.
- **Palette:** deep forest `#10231d`, sand `#f2ede3`, ochre `#b98a3e`, warm paper `#faf8f4`. No gradients except the hero scrim.
- **Shape:** 6px corners, thin 1px rules, ochre 2px rule above each statistic, small square bullets.
- **Layout:** full-bleed photo hero with an inline three-field search panel; statistics row; listing grid with a bed/bath/size strip under each price; numbered four-step process as a ruled table; area price table; quote row; forest CTA block.
- **Motion:** card lift and border colour on hover only.

## Stack
- Next.js 16 (App Router, Turbopack) + React 19 + TypeScript, no UI library.
- `/en` and `/ar` real routes, RTL through logical properties.
- Theme: `dark` class on `<html>`, persisted as `manzil-theme`, `?theme=dark` supported.
- Static-exportable with `NEXT_OUTPUT=export`; no server actions and no runtime writes, so it builds from the repo alone.

## Pages
Home, listings (sale and rent), six listing pages with facts and an enquiry form, services with fees and FAQ, areas table, how we work, contact, credits. English and Arabic throughout.

## Local
```
npm install
npm run dev
```

Copy lives in `lib/content.ts` as bilingual pairs. Agency, listings, prices and reviews are fictional; photographs are openly licensed and typefaces are SIL OFL.
