# Pixie Table 🪄

**Reservation Magic** — a Disney park dining reservation watcher. Pixie Table lets
you queue up hard-to-book restaurants, watches for openings, and alerts you the
moment a table matching your dates, times, and party size becomes available.

This is currently a front-end prototype built with Next.js, running on mocked
data (see [`lib/data.ts`](lib/data.ts)) — no live reservation API is wired up yet.

## Features

- **Dashboard** — overview of active searches and recent activity
- **New search** — set up a watch for a restaurant with dates, time window,
  party size, and optional auto-booking
- **Restaurants** — browse dining locations across the parks
- **Alerts** — notifications when a search finds or books a table
- **Settings** — app preferences

## Tech stack

- [Next.js 15](https://nextjs.org/) (App Router) + React 19
- TypeScript
- Tailwind CSS
- [Phosphor Icons](https://phosphoricons.com/)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Scripts

| Command         | Description              |
| ---------------- | ------------------------ |
| `npm run dev`    | Start the dev server     |
| `npm run build`  | Build for production     |
| `npm run start`  | Run the production build |
| `npm run lint`   | Lint the codebase        |

## Project structure

```
app/            Next.js app router entry (layout, page)
components/     UI components and screens
contexts/       App-wide state (AppContext)
lib/            Types, mock data, and utilities
```
