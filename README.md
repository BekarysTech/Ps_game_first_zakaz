# zakaz_ps-site — monorepo

Production-oriented layout: **React (Vite) frontend** and **Django REST API backend**.

```
.
├── frontend/     # React + TypeScript + Vite
├── backend/      # Django + DRF + JWT + PostgreSQL
└── README.md
```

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

See `frontend/README.md` and `backend/README.md` for details.
