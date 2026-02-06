# F1 Live — Circuit Tracker & Championship Standings

An interactive Next.js app for Formula 1 fans featuring a dark-themed world map with all 2026 season circuits and full championship standings with season progression charts.

## Pages

### 🗺️ Circuits

Interactive Leaflet map displaying all 23 Grand Prix circuits with GPS markers, a sidebar race calendar, and fly-to animations on click.

![Circuits Page](public/pages/circuits.png)

### 🏆 Standings

Driver and Constructor championship tables with season-long point progression charts powered by Recharts.

![Standings Page](public/pages/standings.png)

## Features

- **Interactive Map** — Dark CARTO basemap with custom F1-branded markers at each circuit's GPS coordinates
- **Race Calendar** — Sidebar listing all 23 rounds with live countdown status (completed, upcoming, in X days)
- **Circuit Details** — Click any circuit to fly-to on the map and view date, laps, length, and GPS info
- **Driver Standings** — Full 20-driver table with points, wins, podiums, and team color indicators
- **Constructor Standings** — 10-team table with points gap to leader and proportional points bars
- **Season Progression** — Interactive line charts showing cumulative points after each round
- **Navigation** — Seamless switching between Circuits and Standings views

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4**
- **React-Leaflet / Leaflet** for mapping
- **Recharts** for season progression charts
- **CARTO Dark** basemap tiles

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
├── app/
│   ├── globals.css            # Global styles + Leaflet overrides
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Circuits page (map + sidebar + detail card)
│   └── standings/
│       └── page.tsx           # Standings page (tables + progression chart)
├── components/
│   ├── CircuitMap.tsx         # Leaflet map with markers (client-only)
│   ├── CircuitList.tsx        # Sidebar race calendar list
│   └── StandingsChart.tsx     # Recharts season progression line chart
└── data/
    ├── circuits.ts            # 2026 F1 circuit GPS data
    └── standings.ts           # Driver & constructor standings + progression
```
