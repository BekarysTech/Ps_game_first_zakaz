# Backend (Django + DRF + JWT)

## Stack

- Django 5, Django REST Framework
- Simple JWT (`/api/auth/token/`, `/api/auth/token/refresh/`)
- PostgreSQL when `POSTGRES_*` env vars are set; otherwise **SQLite** (`db.sqlite3`) for quick local runs

## Setup

```bash
python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env               # edit secrets
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

API base: `http://127.0.0.1:8000/api/`

## Auth (JWT)

Obtain tokens:

```http
POST /api/auth/token/
Content-Type: application/json

{"username": "...", "password": "..."}
```

Use header on protected routes:

```http
Authorization: Bearer <access_token>
```

## Polls API

| Method | Path | Notes |
|--------|------|--------|
| GET | `/api/polls/` | List polls visible to the caller (see visibility rules below) |
| POST | `/api/polls/` | Create poll (auth). Body: `title`, `options` (≥2 strings), optional `visible_group_ids` |
| GET | `/api/polls/<id>/` | Detail |
| POST | `/api/polls/<id>/vote/` | Vote (auth). Body: `{"option_id": <int>}` |

**Visibility**

- Poll with **no** `visible_groups` → listed for **everyone** (including anonymous).
- Poll with **groups** → only users who are **members** of at least one of those groups (must be authenticated).
- Superuser sees all polls in list/detail.

**Voting**

- One vote per user per poll (`Vote` unique on `user` + `poll`).
- `votes_count` on `Option` is updated when a vote is stored.

## Groups API

| Method | Path | Notes |
|--------|------|--------|
| GET | `/api/groups/` | Flat list |
| GET | `/api/groups/?tree=1` | Root groups with nested `children` |
| POST | `/api/groups/` | Create (auth) |
| GET/PATCH/DELETE | `/api/groups/<id>/` | Standard |

`Group` has `parent` (self FK) and `members` (M2M to `User`).

## Admin

`http://127.0.0.1:8000/admin/` — manage users, groups, polls, options, votes.
