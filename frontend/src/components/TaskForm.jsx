import React from "react";
import { useEffect, useState } from 'react';

const defaultForm = {
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
  dueDate: ''
};

function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [formData, setFormData] = useState(defaultForm);

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || '',
        description: editingTask.description || '',
        status: editingTask.status || 'pending',
        priority: editingTask.priority || 'medium',
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : ''
      });
    } else {
      setFormData(defaultForm);
    }
  }, [editingTask]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      alert('Task title is required');
      return;
    }

    onSubmit({
      ...formData,
      dueDate: formData.dueDate || null
    });

    if (!editingTask) {
      setFormData(defaultForm);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editingTask ? 'Update Task' : 'Dispatch Task'}</h2>

      <input
        type="text"
        name="title"
        placeholder="What needs to be done?"
        value={formData.title}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Collaboration notes..."
        value={formData.description}
        onChange={handleChange}
      />

      <div className="form-row">
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="pending">Backlog</option>
          <option value="in-progress">Active</option>
          <option value="completed">Synced</option>
        </select>

        <select name="priority" value={formData.priority} onChange={handleChange}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <input
        type="date"
        name="dueDate"
        value={formData.dueDate}
        onChange={handleChange}
      />

      <div className="button-row">
        <button type="submit">{editingTask ? 'Save Changes' : 'Dispatch'}</button>
        {editingTask && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
