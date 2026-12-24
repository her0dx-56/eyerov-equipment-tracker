# EyeROV Equipment Tracker — Frontend

A responsive React + Vite frontend prototype for the EyeROV equipment tracker assignment. The interface uses a solid warm ivory palette, black typography, Geist Sans and Geist Mono, and no gradients.

## Features

- Add, edit and delete equipment records.
- Update equipment status directly from the table.
- Search by equipment name, type or ID; filter by status.
- Summary counts for total, active, maintenance and inactive equipment.
- Cross-tab live sync in the same browser using `BroadcastChannel` with a `localStorage` fallback.
- Responsive sidebar and layout for smaller screens.
- Demo sign-in UI (local only; not real authentication).
- Persists demo equipment data in browser `localStorage`.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Important integration notes

This repository is **frontend only**. Equipment records are stored in the current browser's local storage. Live updates synchronize tabs in the same browser profile; they are not server-backed WebSocket updates and will not synchronize across different devices. The sign-in screen is a visual demo and does not provide authentication or authorization.

To connect the assignment backend later, replace the local state operations in `src/App.jsx` with API calls, load records from the backend, and subscribe to the backend WebSocket endpoint for status changes.
