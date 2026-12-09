# Bill Tracker (react_django_card_map)

Track which bills and subscriptions are charged to which of your cards. When you get a
new card (or one expires), you can see at a glance everything that needs updating.

Only the **last 4 digits** and the **card holder's name** are stored, never full card numbers.

## How it's built

| Part     | What it does         | Tech                                  | Folder                         | Runs at               |
|----------|----------------------|---------------------------------------|--------------------------------|-----------------------|
| Backend  | API and database     | Django, Django REST Framework, SQLite | [backend](backend/README.md)   | http://127.0.0.1:8000 |
| Frontend | The web page you use | React, Vite, Bootstrap                | [frontend](frontend/README.md) | http://localhost:5173 |

The frontend loads and saves everything through the backend's API, so **both must be
running**. If the page loads but shows no cards or bills, the backend probably isn't running.

## Running the app

Requires [Docker Desktop](https://www.docker.com/products/docker-desktop/). From the project root:

```
docker compose up --build    # first time, or after a Dockerfile, requirements.txt or package.json change
docker compose up            # every other time
```

Open http://localhost:5173. Stop everything with `Ctrl+C`.

### What `docker compose up` does for you

It starts the **backend** container, then the **frontend** container. Each one runs these
commands from its Dockerfile:

| Container | Building the image (`--build`)    | Starting it                                                                  |
|-----------|-----------------------------------|------------------------------------------------------------------------------|
| backend   | `pip install -r requirements.txt` | `python manage.py migrate`, then `python manage.py runserver 0.0.0.0:8000`   |
| frontend  | `npm install`                     | `npm run dev -- --host`                                                      |

The backend runs `migrate` every time it starts. On a fresh clone, that creates the
database; after pulling changes, it applies any new migrations; otherwise it does nothing.
You never need to set up the database by hand.

Your project folders are shared with the containers, so code changes show up immediately,
with no rebuild needed. Rebuild only when a Dockerfile or the dependencies
(`requirements.txt`, `package.json`) change.

Without Docker, you'd run those same commands yourself in two terminals: the backend ones
in `backend` (inside a Python virtual environment) and the frontend ones in `frontend`.

## Changing the database models

If you edit `backend/api/models.py`, create a migration and commit it along with your change:

```
docker compose exec backend python manage.py makemigrations api
```

It's applied automatically the next time the backend starts (or run
`docker compose exec backend python manage.py migrate` to apply it right away).