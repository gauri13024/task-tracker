import React, { useState, useEffect, useCallback } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import FilterBar from './components/FilterBar.jsx';
import Toast from './components/Toast.jsx';
import { getTasks, createTask, updateTask, deleteTask } from './api.js';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingTask, setEditingTask] = useState(null);
  const [toast, setToast] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    sortBy: 'createdAt',
    order: 'desc',
  });

  const showToast = (message, type = 'success') => setToast({ message, type });

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.status) params.status = filters.status;
      if (filters.priority) params.priority = filters.priority;
      params.sortBy = filters.sortBy;
      params.order = filters.order;

      const res = await getTasks(params);
      setTasks(res.data);
    } catch (err) {
      showToast('Failed to load tasks. Is the backend running?', 'error');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(fetchTasks, 300); // debounce for search typing
    return () => clearTimeout(timer);
  }, [fetchTasks]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      if (editingTask) {
        await updateTask(editingTask._id, formData);
        showToast('Task updated successfully');
        setEditingTask(null);
      } else {
        await createTask(formData);
        showToast('Task created successfully');
      }
      fetchTasks();
    } catch (err) {
      const msg = err.response?.data?.message || 'Something went wrong';
      showToast(msg, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await deleteTask(id);
      showToast('Task deleted');
      fetchTasks();
    } catch (err) {
      showToast('Failed to delete task', 'error');
    }
  };

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      await updateTask(task._id, { ...task, status: newStatus });
      fetchTasks();
    } catch (err) {
      showToast('Failed to update status', 'error');
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === 'completed').length,
    pending: tasks.filter((t) => t.status !== 'completed').length,
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📝 Task Tracker</h1>
        <div className="stats">
          <span>Total: {stats.total}</span>
          <span>Pending: {stats.pending}</span>
          <span>Completed: {stats.completed}</span>
        </div>
      </header>

      <main className="app-main">
        <TaskForm
          onSubmit={handleCreateOrUpdate}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />

        <FilterBar filters={filters} onChange={setFilters} />

        <TaskList
          tasks={tasks}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />
      </main>

      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}

export default App;
