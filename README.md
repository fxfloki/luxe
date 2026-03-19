# LUXE — Premium E-Commerce Platform

A full-featured, production-grade e-commerce platform built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Zustand**.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)
![Zustand](https://img.shields.io/badge/Zustand-state-orange)

## Features

- Product catalog — 16 products, 5 categories, live filtering + search
- Cart drawer — slide-in sidebar, persists via localStorage
- 3-step checkout — Information → Shipping → Payment → Confirmation
- API route — `GET /api/products` with filtering, sorting, caching
- SSG — `generateStaticParams` for all product detail pages
- Wishlist — persistent across sessions
- Fully responsive — mobile-first

## Quick Start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Deploy to Vercel

```bash
npm i -g vercel && vercel
```

## API

```
GET /api/products?category=fashion&sort=price-asc&limit=8
```

## Built by

**Henok Elias** · [github.com/fxfloki](https://github.com/fxfloki)
