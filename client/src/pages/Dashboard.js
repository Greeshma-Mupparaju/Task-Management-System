import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const normalizeTask = (task) => ({
  id: task._id || task.id,
  title: task.title,
  description: task.description || '',
  done: task.status === 'completed',
  status: task.status || 'todo',
  priority: task.priority ? task.priority.charAt(0).toUpperCase() + task.priority.slice(1) : 'Medium',
  dueDate: task.dueDate || '',
});

const priorityRank = { High: 3, Medium: 2, Low: 1 };

function Dashboard({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('profile')) || { name: 'Yoda', email: '' };
    } catch {
      return { name: 'Yoda', email: '' };
    }
  });
  const [profileForm, setProfileForm] = useState(profile);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileSaved, setProfileSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [sortBy, setSortBy] = useState('created');
  const [editingTask, setEditingTask] = useState(null);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((task) => task.done).length;
    const pending = total - completed;
    return { total, completed, pending };
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    const filtered = tasks.filter((task) => (
      (statusFilter === 'all' || task.status === statusFilter) &&
      (priorityFilter === 'all' || task.priority === priorityFilter)
    ));

    return [...filtered].sort((first, second) => {
      if (sortBy === 'priority') return priorityRank[second.priority] - priorityRank[first.priority];
      if (sortBy === 'dueDate') return (first.dueDate || '9999').localeCompare(second.dueDate || '9999');
      return 0;
    });
  }, [tasks, statusFilter, priorityFilter, sortBy]);

  const showFeedback = (message) => {
    setFeedback(message);
    window.setTimeout(() => setFeedback(''), 2500);
  };

  useEffect(() => {
    const token = localStorage.getItem('jwt');
    if (!token) return;

    const loadTasks = async () => {
      try {
        const response = await fetch(`${API_URL}/api/tasks`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || 'Failed to load tasks');
        }

        setTasks((data.data || []).map(normalizeTask));
      } catch (err) {
        setError(err.message);
      }
    };

    loadTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setError('');
    setLoading(true);

    try {
      const token = localStorage.getItem('jwt');
      const response = await fetch(`${API_URL}/api/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: title.trim(),
          description: '',
          status: 'todo',
          priority: priority.toLowerCase(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to create task');
      }

      setTasks((prev) => [normalizeTask(data.data), ...prev]);
      setTitle('');
      setPriority('Medium');
      showFeedback('Task added successfully.');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleTask = async (id) => {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    const nextStatus = task.done ? 'todo' : 'completed';
    const token = localStorage.getItem('jwt');

    try {
      const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to update task');
      }

      setTasks((prev) =>
        prev.map((item) => (item.id === id ? normalizeTask(data.data) : item))
      );
      showFeedback('Task status updated.');
    } catch (err) {
      setError(err.message);
    }
  };

  const changePriority = async (id, nextPriority) => {
    const token = localStorage.getItem('jwt');

    try {
      const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ priority: nextPriority.toLowerCase() }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to update priority');
      }

      setTasks((prev) =>
        prev.map((item) => (item.id === id ? normalizeTask(data.data) : item))
      );
      showFeedback('Priority updated.');
    } catch (err) {
      setError(err.message);
    }
  };

  const saveTask = async (e) => {
    e.preventDefault();
    if (!editingTask.title.trim()) return;

    try {
      const token = localStorage.getItem('jwt');
      const response = await fetch(`${API_URL}/api/tasks/${editingTask.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          title: editingTask.title.trim(),
          description: editingTask.description,
          status: editingTask.status,
          priority: editingTask.priority.toLowerCase(),
          dueDate: editingTask.dueDate || null,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to update task');
      setTasks((prev) => prev.map((item) => (item.id === editingTask.id ? normalizeTask(data.data) : item)));
      setEditingTask(null);
      showFeedback('Task updated successfully.');
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm('Remove this task?')) return;
    const token = localStorage.getItem('jwt');

    try {
      const response = await fetch(`${API_URL}/api/tasks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete task');
      }

      setTasks((prev) => prev.filter((task) => task.id !== id));
      showFeedback('Task removed.');
    } catch (err) {
      setError(err.message);
    }
  };

  const openProfile = () => {
    setProfileForm(profile);
    setProfileSaved(false);
    setProfileOpen(true);
  };

  const saveProfile = (e) => {
    e.preventDefault();
    const nextProfile = {
      name: profileForm.name.trim() || 'Yoda',
      email: profileForm.email.trim(),
    };
    localStorage.setItem('profile', JSON.stringify(nextProfile));
    setProfile(nextProfile);
    setProfileForm(nextProfile);
    setProfileSaved(true);
    setProfileOpen(false);
  };

  const focusNewTask = () => {
    const taskInput = document.getElementById('new-task-title');
    taskInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    taskInput?.focus();
  };

  return (
    <main className="dashboard-page">
      <header className="topbar">
        <Link className="brand" to="/dashboard" onClick={focusNewTask} aria-label="Add a new task"><span className="brand-mark">+</span> Taskflow</Link>
        <div className="user-area">
          <button className="profile-trigger" onClick={openProfile} aria-label="Open profile settings">
            <span className="user-badge">{profile.name.charAt(0).toUpperCase()}</span>
            <span className="profile-name">{profile.name}</span>
          </button>
          <button className="logout-button" onClick={onLogout}>Log out</button>
        </div>
      </header>

      <section className="dashboard-main">
        <div className="dashboard-heading">
          <div>
            <p className="eyebrow">Your workspace</p>
            <h1>Good morning.</h1>
            <p>Here is what is on your plate today.</p>
          </div>
          <span className="date-note">● Live task list</span>
        </div>

        <div className="stats-grid">
          <div className="stat-card"><span className="stat-label">Total tasks</span><strong className="stat-number">{stats.total}</strong></div>
          <div className="stat-card"><span className="stat-label">Completed</span><strong className="stat-number">{stats.completed}</strong></div>
          <div className="stat-card"><span className="stat-label">Still to do</span><strong className="stat-number">{stats.pending}</strong></div>
        </div>

        {error && <div className="dashboard-error">{error}</div>}
        {feedback && <div className="dashboard-feedback" role="status">{feedback}</div>}

        <div className="dashboard-layout">
          <section className="panel add-panel">
            <h2>Add a task</h2>
            <p className="panel-intro">What would make today feel a little more complete?</p>
            <form onSubmit={addTask} className="task-form">
              <input
                id="new-task-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Outline project brief"
                aria-label="New task title"
              />
              <select value={priority} onChange={(e) => setPriority(e.target.value)} aria-label="Task priority">
                <option value="Low">Low priority</option>
                <option value="Medium">Medium priority</option>
                <option value="High">High priority</option>
              </select>
              <button className="primary-button" type="submit" disabled={loading}>
                {loading ? 'Saving task...' : 'Add task'}
              </button>
            </form>
          </section>

          <section className="panel task-panel">
            <div className="task-panel-header">
              <h2>Task list</h2>
              <span className="task-count">{stats.pending} open</span>
            </div>
            <div className="task-filters">
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} aria-label="Filter by status">
                <option value="all">All statuses</option>
                <option value="todo">To do</option>
                <option value="in-progress">In progress</option>
                <option value="completed">Completed</option>
              </select>
              <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)} aria-label="Filter by priority">
                <option value="all">All priorities</option>
                <option value="High">High priority</option>
                <option value="Medium">Medium priority</option>
                <option value="Low">Low priority</option>
              </select>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort tasks">
                <option value="created">Newest</option>
                <option value="priority">Priority</option>
                <option value="dueDate">Due date</option>
              </select>
            </div>
            {visibleTasks.length === 0 ? (
              <div className="empty-state">Your list is clear. Add a task to get started.</div>
            ) : (
              <ul className="task-list">
                {visibleTasks.map((task) => (
                  <li className="task-item" key={task.id}>
                    {editingTask?.id === task.id ? (
                      <form className="edit-task-form" onSubmit={saveTask}>
                        <input value={editingTask.title} onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })} aria-label="Task title" />
                        <input value={editingTask.description} onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })} placeholder="Description" aria-label="Task description" />
                        <div className="edit-task-row">
                          <select value={editingTask.status} onChange={(e) => setEditingTask({ ...editingTask, status: e.target.value })} aria-label="Task status">
                            <option value="todo">To do</option><option value="in-progress">In progress</option><option value="completed">Completed</option>
                          </select>
                          <select value={editingTask.priority} onChange={(e) => setEditingTask({ ...editingTask, priority: e.target.value })} aria-label="Task priority">
                            <option value="Low">Low</option><option value="Medium">Medium</option><option value="High">High</option>
                          </select>
                          <input type="date" value={editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : ''} onChange={(e) => setEditingTask({ ...editingTask, dueDate: e.target.value })} aria-label="Task due date" />
                        </div>
                        <div className="edit-actions"><button className="primary-button" type="submit">Save</button><button className="secondary-button" type="button" onClick={() => setEditingTask(null)}>Cancel</button></div>
                      </form>
                    ) : (
                      <>
                        <div className="task-info">
                          <input className="task-check" type="checkbox" checked={task.done} onChange={() => toggleTask(task.id)} aria-label={`Mark ${task.title} complete`} />
                          <div><span className={`task-title${task.done ? ' done' : ''}`}>{task.title}</span>{task.dueDate && <small className={`due-date${!task.done && new Date(task.dueDate) < new Date() ? ' overdue' : ''}`}>{new Date(task.dueDate).toLocaleDateString()}</small>}</div>
                        </div>
                        <div className="task-meta">
                          <select className={`priority-select ${task.priority.toLowerCase()}`} value={task.priority} onChange={(e) => changePriority(task.id, e.target.value)} aria-label={`Change priority for ${task.title}`}>
                            <option value="Low">Low</option><option value="Medium">Medium</option><option value="High">High</option>
                          </select>
                          <button className="edit-button" onClick={() => setEditingTask({ ...task })}>Edit</button>
                          <button className="delete-button" onClick={() => deleteTask(task.id)}>Remove</button>
                        </div>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </section>

      {profileOpen && (
        <div className="modal-backdrop" role="presentation" onClick={() => setProfileOpen(false)}>
          <section className="profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-title" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="eyebrow">Account settings</p>
                <h2 id="profile-title">Edit your profile</h2>
              </div>
              <button className="modal-close" onClick={() => setProfileOpen(false)} aria-label="Close profile settings">×</button>
            </div>
            <p className="panel-intro">Keep your personal details up to date.</p>
            <form onSubmit={saveProfile}>
              <div className="field">
                <label htmlFor="profile-name">Name</label>
                <input id="profile-name" type="text" value={profileForm.name} onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} />
              </div>
              <div className="field">
                <label htmlFor="profile-email">Email address</label>
                <input id="profile-email" type="email" value={profileForm.email} onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} />
              </div>
              {profileSaved && <p className="profile-success">Profile saved.</p>}
              <div className="modal-actions">
                <button className="secondary-button" type="button" onClick={() => setProfileOpen(false)}>Cancel</button>
                <button className="primary-button" type="submit">Save changes</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

export default Dashboard;
