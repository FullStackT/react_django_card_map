# Frontend: React + Vite

The web page for the bill tracker. It loads and saves all data through the
[backend API](../backend/README.md). See the [root README](../README.md) for how to run the app.

## Files (`src/`)

**Page**
- `App.jsx`: the main page. Holds all the data (cards, bills) and decides which pop-up is open.
- `Card.jsx`: one card, with the bills charged to it.
- `Bill.jsx`: one bill row, with its Edit / Assign / Change card / Remove controls.

**Pop-ups**
- `Modal.jsx`: the shared pop-up frame (closes on Escape, the X, or clicking outside).
- `BillFormModal.jsx`: add a bill, or edit one.
- `AddCardModal.jsx`: add a card.
- `ConfirmModal.jsx`: "Are you sure?" before removing or moving a bill.

**Other**
- `api.js`: the backend address (`API_URL`) and helpers for sending data (`postJSON`, `putJSON`).
- `App.css`: the app's styles. Bootstrap is loaded from a CDN in `index.html`.
- `App_OLD.jsx`: an older version kept for reference; not used.

## How data flows

`App.jsx` is the only component that fetches or stores data. It passes data down to
`Card` and `Bill` as props, along with functions like `onEdit` and `onRequestMove`.
When you click something, the component calls that function, and `App` does the
work (talks to the API, updates its state), and React redraws the page.

## Commands

Run inside `frontend/` (Docker runs `npm install` and `npm run dev` for you):

- `npm install`: install dependencies
- `npm run dev`: start the dev server at http://localhost:5173 (reloads on save)
- `npm run build`: create a production build in `dist/`
- `npm run lint`: check the code with Oxlint

## How this project was set up

```
npm create vite@latest frontend -- --template react
```

Then removed the template's demo content from `App.jsx`.
