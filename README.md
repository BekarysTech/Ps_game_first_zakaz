# zakaz_ps-site — monorepo

Production-oriented layout: **React (Vite) frontend** and **Django REST API backend**.

```
.
├── frontend/     # React + TypeScript + Vite (npm install / build only here)
├── backend/      # Django + DRF + JWT + PostgreSQL
└── README.md
```

Install and build the UI **inside `frontend/`** — there is no root `package.json`; running `npm` at the repo root only creates stray `node_modules` / `dist` next to `backend` and `frontend`.

## Quick start

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env        # set DATABASE_URL / secrets
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

API base: `http://127.0.0.1:8000/api/`

**Frontend ↔ backend (local dev)**

1. Run Django: `cd backend && python manage.py runserver` (port **8000**).
2. Run Vite: `cd frontend && npm run dev` (port **5173**).
3. The Vite dev server **proxies** `/api/*` → `http://127.0.0.1:8000`, so the React app uses relative URLs (`/api/...`) without CORS issues.
4. Open **Сауалнамалар / Опросы** in the nav or go to `/polls`. Use **Кіру / Вход** with a Django user (`createsuperuser`) to get JWT and vote.

If you set `VITE_API_URL` to a full backend URL, configure `CORS_ALLOWED_ORIGINS` in `backend/.env`.

See `frontend/README.md` and `backend/README.md` for details.
