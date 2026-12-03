# Todo App

A simple Angular todo list to add, complete and delete tasks. Tasks are saved in the browser.

**Live demo:** https://anuragduttaind.github.io/todo-app/

<p align="center">
  <img src="images/screenshot.png" alt="Todo app with three tasks, one marked as done" width="560">
</p>

## Overview

The app keeps the task list in an Angular signal. The user types a task and presses Enter or clicks "Add". A checkbox marks a task as done (strikethrough), and "Delete" removes it. An Angular `effect` saves the list to `localStorage`, so tasks stay after a page reload.

## Features

- Add a task with Enter or the "Add" button. Empty or blank input is ignored.
- Mark a task as done or not done with its checkbox.
- Delete a task, or clear all completed tasks at once.
- Shows how many tasks are left, and a message when the list is empty.
- Saves tasks in `localStorage` and loads them on the next visit.
- State managed with Angular signals (`signal`, `computed`, `effect`) and immutable updates.
- Unit tests with Vitest for adding, toggling, deleting, clearing, form submit and saving.
- GitHub Actions runs the tests on every push and pull request, and deploys to GitHub Pages only when they pass.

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
│       ├── app.ts        # task list state, actions and saving
│       ├── app.html      # form, task list and summary
│       ├── app.css
│       └── app.spec.ts   # unit tests
├── public/favicon.ico
├── images/screenshot.png
├── .github/workflows/deploy.yml  # tests, then GitHub Pages deployment
├── angular.json
└── package.json
```
