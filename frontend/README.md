# Frontend (React + Vite + TypeScript)

## Setup

```bash
npm install
npm run dev
```

Dev server: `http://127.0.0.1:5173`

## Build

```bash
npm run build
npm run preview
```

## Environment

Copy `.env.example` to `.env` (optional):

- `VITE_ADMIN_*` — local admin panel login (see example file)
- `VITE_DEV_PUBLIC_URL` — ngrok / public URL for dev (optional)

## Stack

- React 19, React Router, Tailwind CSS 4
- Vite 8

The API lives in `../backend/`; point your future API client to `VITE_API_URL` when you wire the UI to Django.
