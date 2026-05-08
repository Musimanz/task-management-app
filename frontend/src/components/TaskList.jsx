import React from "react";

function TaskList({ tasks, onEdit, onDelete }) {
  if (!tasks.length) {
    return <p className="empty-state">No tasks yet. Create your first task.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <div className="task-card" key={task._id}>
          <div className="task-card-header">
            <h3>{task.title}</h3>
            <span className={`badge ${task.status}`}>{task.status}</span>
          </div>

          <p>{task.description || 'No description added.'}</p>

          <div className="task-meta">
            <span>Priority: {task.priority}</span>
            <span>
              Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
            </span>
          </div>

          <div className="button-row">
            <button className="secondary" onClick={() => onEdit(task)}>Edit</button>
            <button className="danger" onClick={() => onDelete(task._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
