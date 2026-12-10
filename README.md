# MENING KUNIM — Professional Daily Planner

**MENING KUNIM** is a premium, minimalistic daily productivity web application inspired by Apple design philosophy. Built entirely with vanilla HTML5, CSS3 and JavaScript — no frameworks, no backend required.

## Features

- **Dashboard** — Personalized greeting, daily progress, quick task add, today's schedule
- **Task Management** — Create, edit, delete, complete tasks with priority, category, date & time
- **Interactive Calendar** — Month / Week / Day views with task indicators
- **Statistics** — Real data charts (Chart.js): daily activity, completion rates
- **Pomodoro Timer** — Focus 25 / Short 5 / Long 15 min with accurate timestamp-based timing & notifications
- **Habits Tracker** — Daily habits, streaks, progress (one completion per day)
- **Smart Planner** — Rule-based daily schedule generator (no API needed)
- **Reminders** — Local notifications via Notification API
- **Multi-language** — O'zbek · English · Русский
- **Dark / Light Mode** — Persisted preference
- **Profile** — Name, avatar upload, stats
- **Data** — LocalStorage + JSON export / import / clear
- **Responsive** — Desktop sidebar · Mobile bottom navigation · Tablet optimized

## Tech Stack

- HTML5
- CSS3 (custom properties, responsive, themes, animations)
- Vanilla JavaScript (modular ES5-style IIFEs)
- LocalStorage
- Chart.js 4 (CDN)
- Browser Notification API

## Project Structure

```
MENING-KUNIM/
├── index.html
├── README.md
├── assets/
│   ├── images/
│   ├── icons/
│   └── sounds/
├── css/
│   ├── style.css
│   ├── responsive.css
│   ├── animations.css
│   └── themes.css
└── js/
    ├── app.js
    ├── tasks.js
    ├── calendar.js
    ├── statistics.js
    ├── pomodoro.js
    ├── reminders.js
    ├── habits.js
    ├── ai-planner.js
    ├── profile.js
    ├── languages.js
    ├── storage.js
    └── settings.js
```

## How to Run

1. Extract the ZIP archive.
2. Open `index.html` in a modern browser (Chrome, Firefox, Safari, Edge).
3. For best experience use a local server:

```bash
# Python
python -m http.server 8080

# Node (npx)
npx serve .
```

Then open `http://localhost:8080`.

> Note: Some browsers restrict Notification API and certain features on `file://` protocol. A local server is recommended.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Data Privacy

All data stays in your browser's LocalStorage. Nothing is sent to any server. Use Export/Import for backups.

## License

MIT — free to use, modify and distribute.
