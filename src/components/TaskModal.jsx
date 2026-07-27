import React, { useState, useEffect } from 'react';
import { CATEGORIES, PRIORITIES } from '../constants.js';

export default function TaskModal({ open, initialTask, defaultDate, onClose, onSave }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [priority, setPriority] = useState(PRIORITIES[1].id);
  const [dueDate, setDueDate] = useState(defaultDate);
  const [time, setTime] = useState('');

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title);
      setDescription(initialTask.description || '');
      setCategory(initialTask.category);
      setPriority(initialTask.priority);
      setDueDate(initialTask.dueDate);
      setTime(initialTask.time || '');
    } else {
      setTitle('');
      setDescription('');
      setCategory(CATEGORIES[0].id);
      setPriority(PRIORITIES[1].id);
      setDueDate(defaultDate);
      setTime('');
    }
  }, [initialTask, defaultDate, open]);

  if (!open) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({
      id: initialTask ? initialTask.id : crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate,
      time,
      done: initialTask ? initialTask.done : false,
    });
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <h2 className="modal__title">{initialTask ? 'Modifier la tâche' : 'Nouvelle tâche'}</h2>

        <label className="field-label">Nom de la tâche</label>
        <input
          className="input"
          placeholder="Ex : Developper un site web"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />

        <label className="field-label" htmlFor="task-description">Détail de la tâche</label>
        <textarea
          id="task-description"
          className="input input--textarea"
          placeholder="Ajoute une note ou les étapes à réaliser…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="3"
        />

        <div className="field-row">
          <div>
            <label className="field-label">Date</label>
            <input className="input" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
          <div>
            <label className="field-label">Heure (optionnel)</label>
            <input className="input" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
        </div>

        <label className="field-label">Catégorie</label>
        <div className="chip-row">
          {CATEGORIES.map((c) => (
            <button
              type="button"
              key={c.id}
              className={`chip${category === c.id ? ' chip--active' : ''}`}
              style={{ background: c.color }}
              onClick={() => setCategory(c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <label className="field-label">Priorité</label>
        <div className="chip-row">
          {PRIORITIES.map((p) => (
            <button
              type="button"
              key={p.id}
              className={`chip${priority === p.id ? ' chip--active' : ''}`}
              style={{ background: p.color }}
              onClick={() => setPriority(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="modal__actions">
          <button type="button" className="btn btn--ghost" onClick={onClose}>Annuler</button>
          <button type="submit" className="btn btn--primary">
            {initialTask ? 'Enregistrer' : 'Créer la tâche'}
          </button>
        </div>
      </form>
    </div>
  );
}
