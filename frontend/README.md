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

The API client defaults to **`/api`** (same origin). In dev and `npm run preview`, Vite proxies `/api` → `http://127.0.0.1:8000` (see `vite.config.ts`). Keep Django on port 8000, or set **`VITE_API_URL`** to the full API base (e.g. `http://127.0.0.1:8000/api`) and allow that origin in backend CORS.
