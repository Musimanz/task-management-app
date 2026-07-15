# Synapse | Minimalist Collaboration Planner (Live Preview: https://synapse-eight-wine.vercel.app/)

Synapse is a streamlined, full-stack workspace designed for team synchronization and project coordination. Built with React, Node.js, Express, and MongoDB, it eliminates the noise of traditional project management tools to provide teams with a fast, intuitive, and distraction-free environment for planning collaborative workflows in real-time.

## Features

- **Streamlined Coordination:** Create, organize, and assign collective tasks instantly from a centralized dashboard.
- **Granular Project Controls:** Keep initiatives aligned by tracking properties: title, description, status (Pending, In-Progress, Completed), priority levels, and target due dates.
- **Focused Workspace UI:** A clean, distraction-free minimalist interface engineered to keep teams focused on execution over configuration.
- **Unified Full-Stack Architecture:** Powered by a robust Node/Express REST API utilizing Axios for responsive updates and seamless frontend-backend communication.
- **Persistent Cloud Data:** Backed by MongoDB to ensure team roadmap and sync data are securely preserved.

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
