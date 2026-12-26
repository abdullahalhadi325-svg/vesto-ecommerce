# VESTO Menswear E-commerce

Editorial menswear storefront with a working cart, COD checkout and admin.

[![Live Demo](https://img.shields.io/badge/Live-Demo-brightgreen)](https://vesto-ecommerce-demo.vercel.app)
[![CI](https://github.com/abdullahalhadi325-svg/vesto-ecommerce/actions/workflows/ci.yml/badge.svg)](https://github.com/abdullahalhadi325-svg/vesto-ecommerce/actions/workflows/ci.yml)

**Live demo:** https://vesto-ecommerce-demo.vercel.app

> **Concept Project.** This is a portfolio concept demo built by Abdullah Al Hadi.
> All names, numbers and records are sample data stored in your browser
> (localStorage). No real client, revenue or payment is involved.

## Features

- 18 products with real photos, search, category/size/colour/price filters and sorting
- Product size & per-size stock, size guide, wishlist
- Cart with coupon and free-delivery progress
- Cash-on-delivery checkout with district delivery charge
- Order tracking that reflects admin status changes
- Admin: dashboard, orders, products/stock, coupons, banner, customers
- Bangla / English labels, guided tour and Reset Demo

## Tech stack

- React 18 + Vite 5
- Tailwind CSS 4
- Framer Motion
- Mobile-first UI (bottom navigation, bottom sheets), fully usable on desktop

## Run locally

```bash
npm ci
npm run dev
```

## Test & build

```bash
npm test
npm run build
```

## Project structure

```
src/          app source (views, components, lib/calc + lib/data)
tests/        calculation tests (node tests/calc.test.mjs)
docs/         design system notes
public/       static assets
```

## Roadmap

Production version would add a real backend (Supabase/Postgres), authentication,
multi-user sync and payment integration. The current demo keeps data per-browser
behind a data-layer abstraction so that swap stays clean.

## Author

**Abdullah Al Hadi** — founder, developer, marketer.
Portfolio: https://abdullahalhadi.vercel.app

Concept demo by Abdullah Al Hadi. All rights reserved.
