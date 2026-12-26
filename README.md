<div align="center">

<img src="docs/banner.png" alt="VESTO Menswear" width="100%">

# VESTO Menswear

**Editorial e-commerce with COD checkout** · পাঞ্জাবি থেকে ব্লেজার, সব এক দোকানে

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open-2ea44f?style=for-the-badge)](https://vesto-ecommerce-demo.vercel.app)
[![CI](https://github.com/abdullahalhadi325-svg/vesto-ecommerce/actions/workflows/ci.yml/badge.svg)](https://github.com/abdullahalhadi325-svg/vesto-ecommerce/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/abdullahalhadi325-svg/vesto-ecommerce?style=for-the-badge)](https://github.com/abdullahalhadi325-svg/vesto-ecommerce/releases)
![React](https://img.shields.io/badge/React-Vite-61dafb?style=for-the-badge&logo=react&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Concept](https://img.shields.io/badge/Concept_Project-Sample_Data-f59e0b?style=for-the-badge)

</div>

> **Honest label:** this is a concept project by Abdullah Al Hadi with sample data stored in your browser. It is not a live client system, and that honesty is part of the offer.

## Screenshots

<div align="center"><img src="docs/screenshots/mobile-home.webp" width="260" alt="mobile-home"> | <img src="docs/screenshots/mobile-shop.webp" width="260" alt="mobile-shop"> | <img src="docs/screenshots/desktop-home.webp" width="260" alt="desktop-home"></div>

## Why this exists

A menswear seller needs more than a Facebook page: real filtering, size-wise stock, coupon, COD checkout and order tracking customers can follow.

## Features

| | |
|---|---|
| ✅ | 18 products with real menswear photography |
| ✅ | Search, category, size, colour and price filters with sorting |
| ✅ | Size-wise stock, size guide and wishlist |
| ✅ | Cart, coupon and free-delivery progress |
| ✅ | COD checkout with district delivery charge |
| ✅ | Order tracking that reflects admin status, plus full admin |

## Try the guided tour

1. Filter panjabi, size L
2. Add to cart, apply VESTO10
3. Checkout with cash on delivery
4. Open admin and mark the order shipped
5. Track the order as customer

Open the [live demo](https://vesto-ecommerce-demo.vercel.app) — no password, pick a role and start. Use **Reset Demo** any time to restore sample data.

## Tech stack

React · Vite · Tailwind CSS · Framer Motion · localStorage data layer · GitHub Actions CI and release builds · Vercel hosting

## Architecture

```mermaid
flowchart LR
  UI[Mobile-first UI] --> Store[Shared store]
  Store --> Calc[Calculation helpers]
  Store --> LS[(localStorage)]
  Calc --> Reports[Dashboard and reports]
  Store -. production .-> API[Supabase / REST API]
```

## API and data

Calculation helpers cover cart subtotal, coupon discount, district delivery (Dhaka ৳60, outside ৳120, free from ৳3,000 after discount) and order totals. State persists in a localStorage data layer; admin and storefront share one store.

There are **no fake HTTP endpoints** in this demo. Production path: replace the data layer with Supabase tables and row-level security, real authentication, and server-side validation, keeping the same calculation helpers. See [API and Data](wiki/API-and-Data.md) in the wiki pages prepared with this repo.

## Getting started

```bash
git clone https://github.com/abdullahalhadi325-svg/vesto-ecommerce.git
cd vesto-ecommerce
npm ci
npm run dev
```

## Testing

```bash
npm test   # 11 calculation test groups
npm run build
```

CI runs tests and build on every push; releases attach a built `dist` zip.

## Project structure

```text
src/          UI, views and components
src/lib/      data layer, seed data, calculation helpers
tests/        calculation tests
docs/         design system, banner, screenshots
.github/      CI and release workflows
```

## Roadmap

- [ ] Supabase backend with authentication and row-level security
- [ ] Multi-device sync and audit log
- [ ] Production deployment guide

## Author

**Abdullah Al Hadi** — founder, developer and marketer from Bangladesh.
[Portfolio](https://abdullahalhadi.vercel.app) · [GitHub](https://github.com/abdullahalhadi325-svg)

## Licence

No licence file: copyright retained by Abdullah Al Hadi. Ask before reuse.

<div align="center"><sub>Designed & Developed by Abdullah Al Hadi</sub></div>
