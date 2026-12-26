# Mova Haus

Website for Mova Haus, a Pilates studio in Wabp Plaza, Jahi, Abuja.
Built with Next.js (App Router) + React, plain JavaScript and plain CSS.
No Tailwind, no UI libraries.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000

Production build:

```bash
npm run build
npm start
```

## Where things live

- `lib/data.js` — **edit content here**: classes, prices, memberships,
  weekly schedule, benefits and FAQs. Every page reads from this file.
- `app/page.js` — Home
- `app/classes/page.js` — Classes & Schedule
- `app/pricing/page.js` — Pricing & Memberships
- `app/book/page.js` — Booking & Contact (form opens WhatsApp with a
  prefilled message; no backend)
- `app/globals.css` — all styles (brand colours at the top)
- `components/` — Header, Footer, Schedule, Wave divider, Cta
- `public/images/` — photos (Mova Haus's own Instagram session pictures)
  and logo assets

## Brand

- Dark Brown `#472213` · Gray Orange/caramel `#A87148` · Light Orange/cream `#F1EBE3`
- Anton for headlines, Montserrat for body (loaded via `next/font/google`)
- Contact: 0703 922 0290 · Instagram @mova_haus_
