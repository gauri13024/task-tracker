# Task Tracker — MERN Stack

A full-stack Task Tracker app: React (Vite) frontend, Node.js/Express REST API, MongoDB database.

## Features
- Create, view, update, delete tasks (CRUD)
- Client-side + server-side validation
- Filter by status/priority, search by title, sort by date/priority
- Toast notifications, responsive UI, no page reloads (SPA)
- Clean separation: `backend/` (API) and `frontend/` (React)

## Project Structure
```
task-tracker/
├── backend/
│   ├── models/Task.js
│   ├── routes/tasks.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/ (TaskForm, TaskList, TaskItem, FilterBar, Toast)
    │   ├── App.jsx
    │   ├── api.js
    │   └── index.css
    ├── index.html
    ├── package.json
    └── .env.example
```

See the full step-by-step setup, run, and deploy guide in the chat response — or below.
