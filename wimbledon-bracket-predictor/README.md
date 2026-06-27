# Wimbledon 2026 Bracket Predictor

An interactive React app for predicting the Wimbledon 2026 singles draws. Pick a winner in any
match and the pick advances them into the next round automatically; changing an earlier pick
cascades forward and clears any picks that depended on it.

## Features

- Full 128-player single-elimination brackets for both the Men's and Women's draws, switchable
  via tabs, with independent state per draw.
- Click-to-advance picks with automatic cascade-clearing of downstream rounds.
- Live finalist bar and champion badge derived entirely from current picks.
- Quarter (Q1-Q4) divider labels and a Wimbledon-green/purple themed bracket layout with SVG
  connector lines between matches.
- Reset button (with confirmation) to clear all picks for the active draw.

## Getting started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` - start the Vite dev server
- `npm run build` - production build
- `npm run lint` - run oxlint
