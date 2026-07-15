# Synapse | Minimalist Collaboration Planner (Live Preview: https://synapse-eight-wine.vercel.app/)

Synapse is a streamlined, full-stack workspace designed for team synchronization and project coordination. Built with React, Node.js, Express, and MongoDB, it eliminates the noise of traditional project management tools to provide teams with a fast, intuitive, and distraction-free environment for planning collaborative workflows in real-time.

## Features

- **Sync Your Team's Focus:** A minimalist collaborative planner designed to organize shared tasks, track progress in real-time, and maintain a seamless workflow.
- **Dispatch Tasks:** Instantly assign work items with specific details, including "What needs to be done?" and detailed **Collaboration Notes**.
- **Synapse Status Stages:** Track the lifecycle of any dispatch across clear, custom collaboration stages:
  - **Backlog**
  - **Active**
  - **Synced**
- **Dynamic Workspace Feed:** A centralized feed to monitor active dispatches, complete with real-time status badges, priority levels, and target due dates.
- **Full CRUD Workspace Operations:** Seamlessly dispatch, edit, update, or delete tasks directly from the feed.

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
