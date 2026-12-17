# FocusFlow — Productivity App

A responsive, browser-based productivity application built with **HTML5, CSS3, and vanilla JavaScript**. It helps users organize tasks by category, due date, and completion status.

## Features

- Create tasks with a title, category, optional due date, and notes.
- Read and view all saved tasks.
- Edit existing tasks.
- Delete tasks with a confirmation prompt.
- Mark tasks complete or move them back to active.
- Categories: Work, Personal, and Study.
- Filters: All, Active, and Completed.
- Search tasks by title, notes, or category.
- Automatic browser persistence with `localStorage`.
- Responsive layout for desktop, tablet, and mobile.
- Light and dark themes (theme preference is also saved locally).
- Task overview with total, active, completed, and progress statistics.
- No server, database, build step, or external JavaScript dependencies required.

## Run locally

1. Download or clone this repository.
2. Open the `Task-2-Productivity-App` folder.
3. Double-click `index.html`, or open it with the VS Code Live Server extension.

The app runs directly in a modern browser. Tasks are stored in that browser's local storage on that device.

## Project structure

```text
Task-2-Productivity-App/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Technologies

- HTML5 semantic structure
- CSS3, Flexbox, Grid, and media queries
- JavaScript ES6+
- DOM manipulation and event handling
- Browser `localStorage` API

## Notes

- Data is saved in the browser where the app is used. It does not automatically sync between devices or browsers.
- Clearing the browser's site data may remove locally stored tasks.
- Google Fonts are used for typography when an internet connection is available; system fallbacks are provided.

## Internship task

Created as a standalone implementation of a productivity application brief requiring task CRUD, Work/Personal/Study categories, due dates, completion toggles, All/Active/Completed filters, and persistent browser storage.
