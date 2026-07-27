import React from 'react';
import { getCategory, getPriority } from '../constants.js';

export default function TaskItem({ task, onToggle, onEdit, onDelete, style }) {
  const category = getCategory(task.category);
  const priority = getPriority(task.priority);

  return (
    <div className={`task-card${task.done ? ' task-card--done' : ''}`} style={{ borderLeftColor: priority.color, ...style }}>
      <button
        className={`task-check${task.done ? ' task-check--on' : ''}`}
        style={{ borderColor: priority.color, background: task.done ? priority.color : 'transparent' }}
        onClick={() => onToggle(task)}
        aria-label={task.done ? 'Marquer comme non terminée' : 'Marquer comme terminée'}
      >
        {task.done && '✓'}
      </button>

      <div className="task-card__body" onClick={() => onEdit(task)}>
        <p className="task-card__title">{task.title}</p>
        {task.description && <p className="task-card__description">{task.description}</p>}
        <div className="task-card__meta">
          <span className="pill" style={{ background: category.color }}>{category.label}</span>
          {task.time && <span className="task-card__time">{task.time}</span>}
        </div>
      </div>

      <button className="task-delete" onClick={() => onDelete(task.id)} aria-label="Supprimer">
        ×
      </button>
    </div>
  );
}
