# 🏍️ Throttle — India Bike Routes

A beautifully designed React app for discovering and planning motorcycle routes across India.

## Features

- **8 curated routes** across India — Himalayas, coastal roads, deserts, and more
- **Filter by difficulty** (Easy → Extreme), type (Adventure, Coastal, Culture...) and free-text search
- **Detailed route modal** with stats, highlights, elevation profile, waypoints, and permits info
- **Google Maps integration** — opens the route directly in Google Maps
- **Share routes** via native share API or clipboard
- Dark, editorial design with smooth animations

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start

# 3. Opens at http://localhost:3000
```

## Build for Production

```bash
npm run build
```

The `build/` folder is ready to deploy to Vercel, Netlify, or any static host.

## Deploy to Vercel (one command)

```bash
npx vercel --prod
```

## Project Structure

```
src/
├── components/
│   ├── Header.js       — Top nav bar
│   ├── HeroSection.js  — Headline + stats
│   ├── FilterBar.js    — Search + filter chips
│   ├── RouteGrid.js    — Grid of cards
│   ├── RouteCard.js    — Individual card
│   └── RouteModal.js   — Full route detail modal
├── data/
│   └── routes.js       — All route data (add more here!)
├── App.js
├── App.css             — Full design system
└── index.js
```

## Adding New Routes

Edit `src/data/routes.js` and add a new object to the `ROUTES` array following the existing schema. Each route needs:

- `name`, `tagline`, `region`, `difficulty`, `distance`, `duration`, `season`
- `elevation: { min, max }` in metres
- `highlights: []` — array of landmark strings
- `waypoints: [{ name, lat, lng }]` — for the route display + Google Maps
- `tags: []` — from the available tag list
- `color` — accent hex color for the route
- `image` — emoji representing the route
- `roadType`, `fuel`, `permit` — practical info strings

## Tech Stack

- React 18
- CSS (custom design system — no UI library)
- Lucide React (icons)
- Google Fonts (Bebas Neue + DM Sans + JetBrains Mono)
