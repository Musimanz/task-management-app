# Task Management App

A full-stack task management application built with React, HTML, CSS, Node.js, Express, and MongoDB.

## Features

- Create tasks
- View all tasks
- Update task title, description, status, priority, and due date
- Delete tasks
- Track task status: pending, in-progress, completed
- Frontend-backend integration using Axios
- REST API with Express and MongoDB

## Project Structure

```text
task-management-app/
  backend/
    config/
      db.js
    models/
      Task.js
    routes/
      taskRoutes.js
    .env.example
    package.json
    server.js
  frontend/
    src/
      components/
        TaskForm.jsx
        TaskList.jsx
      services/
        api.js
      App.jsx
      main.jsx
      styles.css
    index.html
    package.json
```

## Requirements

Install these first:

- Node.js
- MongoDB Community Server, or MongoDB Atlas
- npm

## Backend Setup

Open terminal in the `backend` folder:

```bash
cd backend
npm install
```

Create a `.env` file by copying `.env.example`:

```bash
cp .env.example .env
```

For local MongoDB, keep this value:

```env
MONGO_URI=mongodb://127.0.0.1:27017/task_management_app
PORT=5000
```

Run backend:

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

## Frontend Setup

Open another terminal in the `frontend` folder:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Example Task JSON

```json
{
  "title": "Complete assignment",
  "description": "Finish the MERN task app",
  "status": "pending",
  "priority": "high",
  "dueDate": "2026-05-15"
}
```

## Resume Description

Task Management App - Built a full-stack task management application using React, HTML, CSS, Node.js, Express, and MongoDB that allows users to create, update, delete, and track tasks utilizing frontend-backend integration and CRUD operations.
