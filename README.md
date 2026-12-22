# ঘুরে আসি ট্রাভেলস — Ghure Ashi Travel

বাংলাদেশের জনপ্রিয় ভ্রমণ গন্তব্য নিয়ে তৈরি একটি আধুনিক, মোবাইল-রেসপন্সিভ ট্রাভেল এজেন্সি ওয়েবসাইট। কক্সবাজার, সাজেক, সেন্টমার্টিন, বান্দরবান, শ্রীমঙ্গল ও সুন্দরবনের প্যাকেজ, মূল্য, ভ্রমণসূচি, অতিথিদের মতামত এবং অনলাইন বুকিং অনুরোধ ফর্মসহ।

A modern, phone-responsive travel agency website for popular destinations across Bangladesh, built with Next.js (App Router), React and TypeScript.

## Features

- Hero section with real Cox's Bazar photo, trust badges and stats
- Destination cards with real photos, search + category filter, duration and starting price (BDT)
- Bengali / English language toggle (full translation, Bengali default)
- Light / dark theme toggle (choice remembered in localStorage)
- Scroll-reveal animations, sticky glass header, back-to-top button
- Popular tour packages with inclusions
- Sample 3-day itinerary, why-choose-us, testimonials and FAQ
- Interactive booking request form with confirmation state
- Fully responsive, phone-first layout

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## Build for production

```bash
npm run build
npm run start
```

## Photo sources

Destination photos in `public/images/` (SVG files with the photo embedded) were found via image search on 2026-12-22:

- Cox's Bazar & Sajek — Beautiful Bangladesh (beautifulbangladesh.gov.bd)
- Saint Martin — A Walk in the World (awalkintheworld.com)
- Bandarban (Nilgiri) — Ei Somoy (eisomoy.com)
- Sreemangal tea garden — Travel Insighter (travelinsighter.com)
- Sundarbans — Global Nature (globalnature.org)

## Tech stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Plain CSS (no UI framework)
