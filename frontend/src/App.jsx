
import React, { useEffect, useState } from "react";
import axios from "axios";
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { createTask, deleteTask, getTasks, updateTask } from './services/api';
import './styles.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await getTasks();
      setTasks(response.data);
    } catch (error) {
      alert('Failed to load tasks. Check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleSubmit = async (taskData) => {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, taskData);
        setEditingTask(null);
      } else {
        await createTask(taskData);
      }
      await loadTasks();
    } catch (error) {
      alert(error.response?.data?.message || 'Task operation failed');
    }
  };

  const handleDelete = async (id) => {
    const confirmed = confirm('Are you sure you want to delete this task?');
    if (!confirmed) return;

    try {
      await deleteTask(id);
      await loadTasks();
    } catch (error) {
      alert('Failed to delete task');
    }
  };

  return (
    <main className="app">
      <section className="hero">
        <div>
          <p className="hero-label">TASK WORKSPACE</p>
          <h1>Manage your tasks with clarity</h1>
          <p>
            Organize daily work, track progress, and keep every task in one clean dashboard.
          </p>
        </div>
      </section>

      <section className="dashboard">
        <TaskForm
          onSubmit={handleSubmit}
          editingTask={editingTask}
          onCancel={() => setEditingTask(null)}
        />

        <div className="tasks-panel">
          <div className="panel-header">
            <h2>Your Tasks</h2>
            <button className="secondary" onClick={loadTasks}>Refresh</button>
          </div>

          {loading ? (
            <p className="empty-state">Loading tasks...</p>
          ) : (
            <TaskList tasks={tasks} onEdit={setEditingTask} onDelete={handleDelete} />
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
