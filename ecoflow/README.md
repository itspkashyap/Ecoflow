# EcoFlow: Personal Carbon Tracker + Green Kanban Board

Frontend (static website, no build step) for the VIT Bhopal project. Plain HTML, CSS and JavaScript; Tailwind loads from a CDN.

## Run it
Double-click `index.html`, or run `npx serve .` and open the link.

## Folder map
| File | What is inside |
|---|---|
| `index.html` | Page shell: sidebar, top bar, mobile tabs |
| `css/styles.css` | Colours (light and dark), cards, chips |
| `js/data.js` | Menu items, demo Kanban cards, move/add card actions |
| `js/app.js` | Screens: Dashboard, Daily Log, Insights, Badges, Login/Sign-up |
| `js/api.js` | **Backend hand-off.** One function per endpoint, currently unused |

## For the backend person
1. Build the endpoints from report Chapter 13 (`/api/auth/*`, `/api/logs/daily`, `/api/tasks`, `/api/insights/weekly`, `/api/gamification/profile`).
2. In `js/api.js` set `USE_MOCK = false` and `BASE_URL`.
3. Replace the demo data: `tasks` in `js/data.js` with `api.getTasks()`; the **Save log** button in `logp()` with `api.postDailyLog(...)`; the Login/Sign-up buttons in `auth()` with `api.login` / `api.register`.
4. Enable CORS for the frontend origin on the server.

`POST /api/logs/daily` body:
```json
{ "date": "2026-09-17",
  "travel": { "mode": "petrol_car", "distanceKm": 15 },
  "electricity": { "energyKwh": 4 },
  "food": { "dietType": "vegetarian" },
  "waste": { "quantityKg": 1, "disposalMethod": "landfill" } }
```
The report says emission factors live on the server; the factors in `app.js` (`F`) are only for the live preview in the form.

## Teamwork on GitHub
Work on branches (`git checkout -b feature/backend-auth`), open a pull request, merge to `main`.

## Put it online (GitHub Pages)
Repo → Settings → Pages → Source: `main` branch, `/ (root)` → Save. The site appears at `https://<username>.github.io/<repo>/`.
