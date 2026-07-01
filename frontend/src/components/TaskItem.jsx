import React from 'react';

function formatDate(dateStr) {
  if (!dateStr) return 'No due date';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function TaskItem({ task, onEdit, onDelete, onToggleStatus }) {
  return (
    <div className={`task-card priority-${task.priority} status-${task.status}`}>
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`badge badge-${task.priority}`}>{task.priority}</span>
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-meta">
        <span className="task-due">📅 {formatDate(task.dueDate)}</span>
        <span className={`badge badge-status status-${task.status}`}>
          {task.status.replace('-', ' ')}
        </span>
      </div>

      <div className="task-actions">
        <button className="btn btn-small btn-toggle" onClick={() => onToggleStatus(task)}>
          {task.status === 'completed' ? 'Mark Pending' : 'Mark Complete'}
        </button>
        <button className="btn btn-small btn-edit" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button className="btn btn-small btn-delete" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
