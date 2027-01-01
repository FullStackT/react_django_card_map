# Backend: Django REST API

Stores cards and bills in a SQLite database and serves them as JSON to the frontend.
See the [root README](../README.md) for how to run the app.

## Layout

- `manage.py`: Django's command-line tool (`migrate`, `runserver`, ...)
- `bill_tracker_app/`: project settings (`settings.py`) and top-level URLs (`urls.py`)
- `api/`: the app with the real code
  - `models.py`: database tables
  - `serializer.py`: converts models to and from JSON, and validates input
  - `views.py`: handles each API request
  - `urls.py`: maps URLs to views
  - `migrations/`: the history of database changes (commit these!)
- `db.sqlite3`: the database (not in git; created automatically by `migrate`)
- `Dockerfile`, `requirements.txt`: how the backend container is built

## Data model

**Card**
- `last_four`: exactly 4 digits
- `owner`: card holder's name
- `color`: hex color for the card's display, e.g. `#1e3a5f` (default dark blue)

**Bill**
- `company`: e.g. "Netflix"
- `subscriber`: who the bill is for
- `card`: the card it's charged to, or `null` if unassigned. If a card is deleted,
  its bills become unassigned rather than being deleted.

Each **company + subscriber** pair must be unique, so the same company can appear on
several cards only as separate bills with different subscribers.

(`Book` is left over from the tutorial this project started from and isn't used by the app.)

## API endpoints

All under `http://127.0.0.1:8000/api/`.

| Method           | URL             | Does                         |
|------------------|-----------------|------------------------------|
| GET              | `cards/`        | List all cards               |
| POST             | `cards/create/` | Create a card                |
| PUT, DELETE      | `cards/<id>`    | Update or delete a card      |
| GET              | `bills/`        | List all bills               |
| POST             | `bills/create/` | Create a bill                |
| GET, PUT, DELETE | `bills/<id>`    | Get, update or delete a bill |

- The `<id>` URLs have **no trailing slash**.
- `PUT` replaces the whole record, so send every field (e.g. a bill update needs
  `company`, `subscriber` and `card`).
- Invalid data returns `400` with errors as `{"field": ["message"]}`, or
  `{"non_field_errors": [...]}` for errors involving several fields (like a duplicate bill).

## Changing the models

1. Edit `api/models.py`.
2. Create a migration: `python manage.py makemigrations api`
   (with Docker: `docker compose exec backend python manage.py makemigrations api`).
   If you add a required field and existing rows need a value, Django will ask for one.
3. Commit the new file in `api/migrations/` along with your model change.

The migration is applied automatically the next time the backend container starts.

## Development settings

These are fine locally but would need changing before putting this online:
- `DEBUG` is on (detailed error pages).
- `CORS_ALLOW_ALL_ORIGINS = True` lets any website call the API. Needed so the frontend
  (port 5173) can reach the backend (port 8000).

## How this project was set up

```
python -m venv .venv
source .venv/Scripts/activate
pip install django djangorestframework django-cors-headers

cd backend
django-admin startproject myapp
cd myapp
python manage.py startapp api
```

Then: defined models, ran `makemigrations` and `migrate`, and added a serializer in `api/`
to turn models into JSON for the REST API.

Later, the project was flattened from `backend/myapp/` into `backend/`, and the settings
package was renamed from `myapp` to `bill_tracker_app`.
