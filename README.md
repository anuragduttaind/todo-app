# Todo App

A simple Angular todo list to add, complete and delete tasks.

<p align="center">
  <img src="images/screenshot.png" alt="Todo app with three tasks, one marked as done" width="560">
</p>
## Overview

The app keeps the task list in an Angular signal. The user types a task and clicks "Add". Clicking a task marks it as done (strikethrough), and "Delete" removes it. Tasks are kept in memory only, so they reset when the page reloads.

## Features

- Add a task. Empty or blank input is ignored.
- Mark a task as done or not done by clicking it.
- Delete a task.
- State managed with Angular signals and immutable updates.
- Unit tests with Vitest for adding, toggling and deleting tasks.

## Run locally

Requirements: Node.js 22.22 or later.

```bash
git clone https://github.com/anuragduttaind/todo-app.git
cd todo-app
npm ci
npm start      # http://localhost:4200
npm test       # unit tests (Vitest)
npm run build  # production build in dist/
```

## Tech stack

Angular 22 (standalone components, signals, `@for` control flow), TypeScript, CSS, Vitest.

## Project structure

```
.
├── src/
│   ├── index.html
│   ├── main.ts
│   └── app/
│       ├── app.ts        # task list state and actions
│       ├── app.html      # input, button and task list
│       ├── app.css
│       └── app.spec.ts   # unit tests
├── public/favicon.ico
├── images/screenshot.png
├── .github/workflows/deploy.yml  # GitHub Pages deployment
├── angular.json
└── package.json
```

## License

MIT
