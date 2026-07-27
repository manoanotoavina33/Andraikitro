import React, { useEffect, useMemo, useState } from 'react';
import DateStrip, { toKey } from './components/DateStrip.jsx';
import TaskItem from './components/TaskItem.jsx';
import TaskModal from './components/TaskModal.jsx';
import { CATEGORIES } from './constants.js';
import { getAllTasks, saveTask, deleteTask } from './db.js';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(toKey(new Date()));
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    getAllTasks().then((t) => {
      setTasks(t);
      setLoaded(true);
    });
  }, []);

  const taskCountByDate = useMemo(() => {
    const map = {};
    for (const t of tasks) {
      if (t.done) continue;
      map[t.dueDate] = (map[t.dueDate] || 0) + 1;
    }
    return map;
  }, [tasks]);

  const visibleTasks = useMemo(() => {
    return tasks
      .filter((t) => t.dueDate === selectedDate)
      .filter((t) => categoryFilter === 'all' || t.category === categoryFilter)
      .sort((a, b) => (a.time || '99:99').localeCompare(b.time || '99:99'));
  }, [tasks, selectedDate, categoryFilter]);

  const doneCount = visibleTasks.filter((t) => t.done).length;

  async function handleSave(task) {
    await saveTask(task);
    setTasks((prev) => {
      const exists = prev.some((t) => t.id === task.id);
      return exists ? prev.map((t) => (t.id === task.id ? task : t)) : [...prev, task];
    });
    setModalOpen(false);
    setEditingTask(null);
  }

  async function handleToggle(task) {
    const updated = { ...task, done: !task.done };
    await saveTask(updated);
    setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
  }

  async function handleDelete(id) {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function openNewTask() {
    setEditingTask(null);
    setModalOpen(true);
  }

  function openEditTask(task) {
    setEditingTask(task);
    setModalOpen(true);
  }

  const prettyDate = new Date(selectedDate + 'T00:00:00').toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="header__eyebrow">Gestionnaire de tâches · by NM </p>
          <h1 className="header__title">Andraikitro</h1>
        </div>
        <div className="header__badge">
          {visibleTasks.length > 0 ? `${doneCount}/${visibleTasks.length}` : '—'}
        </div>
      </header>

      <DateStrip selectedDate={selectedDate} onSelect={setSelectedDate} taskCountByDate={taskCountByDate} />

      <p className="selected-date">{prettyDate}</p>

      <div className="chip-row chip-row--filters">
        <button
          className={`chip chip--outline${categoryFilter === 'all' ? ' chip--active' : ''}`}
          onClick={() => setCategoryFilter('all')}
        >
          Toutes
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={`chip${categoryFilter === c.id ? ' chip--active' : ''}`}
            style={{ background: c.color }}
            onClick={() => setCategoryFilter(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <main className="task-list">
        {!loaded && <p className="empty-state">Chargement…</p>}
        {loaded && visibleTasks.length === 0 && (
          <div className="empty-state">
            <p className="empty-state__title">Rien de prévu</p>
            <p className="empty-state__sub">Ajoute une tâche pour ce jour avec le bouton +</p>
          </div>
        )}
        {visibleTasks.map((task, index) => (
          <TaskItem
            key={task.id}
            task={task}
            style={{ '--task-index': index }}
            onToggle={handleToggle}
            onEdit={openEditTask}
            onDelete={handleDelete}
          />
        ))}
      </main>

      <button className="fab" onClick={openNewTask} aria-label="Ajouter une tâche">
        +
      </button>

      <p className="signature">Développée par Notoavina Manoa</p>

      <TaskModal
        open={modalOpen}
        initialTask={editingTask}
        defaultDate={selectedDate}
        onClose={() => {
          setModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSave}
      />
    </div>
  );
}
