import React from 'react';
import TaskItem from './TaskItem.jsx';

function TaskList({ tasks, loading, onEdit, onDelete, onToggleStatus }) {
  if (loading) {
    return <p className="empty-state">Loading tasks...</p>;
  }

  if (!tasks || tasks.length === 0) {
    return <p className="empty-state">No tasks found. Add one above to get started!</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleStatus={onToggleStatus}
        />
      ))}
    </div>
  );
}

export default TaskList;
