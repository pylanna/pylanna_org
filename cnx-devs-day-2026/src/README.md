# CNX Devs Day 2026 slide generators

These scripts build the three Session decks in the folder above, in two forms:

- `*.pptx`: editable PowerPoint decks with speaker notes, for the presenter
- `*.html`: interactive versions for participants, one self-contained file per Session

| Session | PowerPoint generator | HTML content |
|---|---|---|
| Designing DB for AI Memory Layer | `deck_memory.js` | `html/memory.html`, `html/memory.js` |
| Cloud Solution 101 | `deck_cloud.js` | `html/cloud.html`, `html/cloud.js` |
| Grafana and Friends (LGTM and Beyond) | `deck_grafana.js` | `html/grafana.html`, `html/grafana.js` |

## Build

Needs Node.js 20 or newer.

```bash
cd cnx-devs-day-2026/src
npm install
npm run build
```

`npm run pptx` rebuilds only the PowerPoint decks; `npm run html` rebuilds only the HTML pages.

## Where to change things

- **Challenge Questions**: `quizzes.js`. Both the decks and the HTML pages read from it, so edit a question once.
- **Slide content**: the `deck_*.js` file for PowerPoint, and `html/<deck>.html` for the HTML version. The two are separate, so a content change usually goes in both.
- **Colours, fonts and layouts**: `lib.js` for PowerPoint, `html/engine.css` for HTML.
- **HTML behaviour** (navigation, quiz scoring, tabs, step-throughs, sorting games): `html/engine.js`. Demos that belong to one Session live in `html/<deck>.js`.

Logos are read from `public/` in the website repo.

## Publishing the HTML

`npm run html` also writes `publish/<deck>.html`, a version without the `<html>` and `<head>` wrapper for publishing as a claude.ai artifact. The standalone files in the folder above work offline and can be hosted anywhere.

Each participant's Challenge answers are saved only in their own browser. Nothing is sent anywhere.
