<p align="center">
  <img src="assets/logo.svg" alt="SajedOS logo" width="160" />
</p>

# SajedOS

Amar shob page, kaj ar decision — ek jaygay.

SajedOS is a personal command dashboard for Sajed Rahman: his pages, their
real open items, tasks, decisions, reports and activity — all in one place.
It is a plain static site (HTML, CSS, vanilla JavaScript), no backend and
no build step.

## Features

- **Team Directory** — one card per page with its link, "Page-e ki ache",
  Live / Repo / Showcase status, current open item and recorded-task
  progress, plus Give instruction / Tasks / Details / Chat on every card.
- **Overview strip + Chief of Staff** — live counts computed from the data,
  an "Attention dorkar" panel (due soon, decisions waiting, open work) and
  a quick-instruction box.
- **Search everywhere** — page search, project filters, status filter, and
  a Ctrl/Cmd+K command palette for pages, tasks and decisions.
- **Tabbed page drawer** — Overview / Tasks / Chat / Activity per page.
  Chat and instructions create tasks on the board; they save locally only
  and do not run any external agent or account.
- **Task Board** — To do / Doing / Done columns with priority, due dates,
  filters and drag-and-drop on desktop.
- **Decisions** — pending decisions with waiting time, notes and history.
- **Reports, Activity, Updates, Status** — everything computed from the
  recorded tasks, no invented percentages.
- **Settings** — display name, Bangla+English / English labels, JSON and
  CSV export, and reset back to the page dataset.
- Responsive from 320px to 1440px, with a phone bottom nav. Two colours
  only: deep petrol teal `#063F3E` and soft mint-cream `#EDF5EF`.

## Pages included

| Page | Status | Link |
| --- | --- | --- |
| Portfolio | Live | https://sajed-9qz.pages.dev |
| RONG Winter '26 | Live | https://rong-winter-26.vercel.app/ |
| Dr. Sweetener | Live | https://family-sugar-care.vercel.app/ |
| CadetCheck BD | Live | https://cadetcheck-bd.vercel.app/ |
| InterviewAI | Live | https://interviewai-iota-vert.vercel.app/ |
| joBEE | Repo | https://github.com/sajedrahmanorpo/joBEE_theJobFinder |
| Sajed's Studio | Showcase | https://github.com/sajedrahmanorpo/socialMediaManager |
| GitHub Profile | Live | https://github.com/sajedrahmanorpo |

## Run locally

Open `index.html` directly in a browser, or serve the folder with any
static server:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

## Data & privacy

The dashboard starts from a snapshot of Sajed's pages recorded on
21 Dec 2026 — each card's contents and open items come from that page's
real state at the time. After the first load, everything you change
(tasks, decisions, chat, settings) is stored only in your own browser's
`localStorage`. There is no backend, no account, no tracking and no
external service connected; links simply open the pages above. Use
Settings → Reset to return to the original page dataset, and export
JSON/CSV first if you want to keep your changes.

## License

MIT — see [LICENSE](LICENSE).
