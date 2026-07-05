# 80-Day Interview Prep Dashboard

Interactive analytics dashboard for tracking your 80-day study plan targeting 30 LPA at product companies.

## Quick Start

```bash
# Development (with hot-reload)
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

Open `http://localhost:3000` in your browser.

## For Production / Offline Use

After `npm run build`, the `dist/` folder contains a self-contained static site.
Serve it with any static file server:

```bash
npx serve dist
# or
python3 -m http.server -d dist 8080
```

## Features

- **80-day roadmap** — day-by-day study plan with code, concepts, and interview Q&A
- **Progress tracking** — checkboxes persist to localStorage
- **Analytics charts** — weekly progress, phase completion, study time
- **Pattern cheat sheet** — 10 coding patterns + 8 system design patterns
- **30 LPA breakdown** — salary structure, negotiation tips, target companies
- **Interview Q&A bank** — all questions from the roadmap, searchable

## Project Structure

```
src/
├── css/
│   ├── variables.css    # Design tokens (colors, spacing)
│   ├── base.css         # Reset, typography, scrollbar
│   ├── layout.css       # Header, tabs, main, toast
│   └── components.css   # Cards, tags, buttons, study items
├── js/
│   ├── main.js          # App entry, tab routing, rendering
│   ├── state.js         # localStorage state management
│   ├── roadmap.js       # 80-day plan data, patterns, salary
│   └── utils.js         # DOM helpers, syntax highlighting
└── index.html           # Shell HTML
```
