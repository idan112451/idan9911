# AGENTS.md

## Cursor Cloud specific instructions

This is the **Lev Echad (לב אחד)** community-support app — a small monorepo with two services:

- `server/` — Express API (in-memory store) on **port 4000**. Exposes `GET /api/requests` and `POST /api/requests`. Data is in-memory only and resets on restart.
- `client/` — React + Vite dev frontend on **port 3000**. Vite proxies `/api` → `http://localhost:4000` (see `client/vite.config.js`), so the client must reach the server on port 4000.

### Running

- Dependencies are installed across all three locations by the startup update script (`npm install` at root + `npm install --prefix client && npm install --prefix server`, available via `npm run install:all`).
- Run both services together from the repo root with `npm run dev` (uses `concurrently`). Run individually with `npm run server` and `npm run client`.
- The dev servers are long-running; start them in a tmux session, not a blocking foreground call.

### Build / lint / test

- Build the client with `npm run build --prefix client` (Vite production build).
- There is **no lint config and no test suite** in this repo. Don't assume `npm test`/`npm run lint` exist.

### Notes

- The UI is Hebrew/RTL. The homepage buttons ("אני צריך עזרה" / "אני רוצה לעזור") are currently presentational; the request create/list flow lives in the API and can be exercised directly (e.g. `curl -X POST localhost:3000/api/requests -H 'Content-Type: application/json' -d '{"type":"help","text":"...","region":"...","urgency":"high"}'`).
