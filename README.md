# Film Explorer

A React + TypeScript app that fetches Studio Ghibli films from a public API and displays them with search, decade filtering, a detail modal, and contextual stats.

**Live:** https://film-explorer.olatunjiolabinjo55.workers.dev

## Features

- Fetches 22 Studio Ghibli films from the Ghibli API
- Three UI states: loading, error (with Retry button), and data
- Film cards with image, title, director, and release year
- View Details opens a modal with image, title, description, director, producer, year, running time, and RT score
- Modal closes via button or overlay click; content click doesn't close
- Search by film title (case-insensitive, partial match)
- Filter by decade: All / 1980s / 1990s / 2000s / 2010s
- Search + filter combine (AND)
- Stats: total films, total running time, distinct decades
- "X of Y" stats appear when a filter or search is active
- Responsive layout

## Tech Stack

- React 19
- TypeScript
- Vite

## Getting Started

```bash
npm install
npm run dev

src/
├── App.tsx               Renders Dashboard inside a page wrapper
├── App.css               All styles
├── index.css             (empty)
├── types/
│   └── index.ts          Film, DecadeFilter
└── components/
    ├── Dashboard.tsx     Owns films, loading, error, search, decadeFilter, selectedFilm
    ├── FilmList.tsx      Renders FilmCards
    ├── FilmCard.tsx      Image + title + director + year + View Details button
    ├── FilmModal.tsx     Detail modal with overlay close
    ├── FilterBar.tsx     Search input + decade buttons
    

    