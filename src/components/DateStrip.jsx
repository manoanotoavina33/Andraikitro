import React, { useMemo, useRef } from 'react';

const DAY_LABELS = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

function toKey(date) {
  return date.toISOString().slice(0, 10);
}

export default function DateStrip({ selectedDate, onSelect, taskCountByDate }) {
  const pointerStart = useRef(null);
  const days = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const arr = [];
    for (let i = -2; i <= 11; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      arr.push(d);
    }
    return arr;
  }, []);

  function handlePointerDown(event) {
    pointerStart.current = { x: event.clientX, y: event.clientY };
  }

  function handlePointerUp(event) {
    if (!pointerStart.current) return;
    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;
    pointerStart.current = null;

    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) < Math.abs(deltaY)) return;

    const nextDate = new Date(`${selectedDate}T00:00:00`);
    nextDate.setDate(nextDate.getDate() + (deltaX < 0 ? 1 : -1));
    onSelect(toKey(nextDate));
  }

  return (
    <div
      className="date-strip"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => { pointerStart.current = null; }}
      aria-label="Sélectionner une date"
    >
      {days.map((d) => {
        const key = toKey(d);
        const isSelected = key === selectedDate;
        const count = taskCountByDate[key] || 0;
        return (
          <button
            key={key}
            className={`date-pill${isSelected ? ' date-pill--active' : ''}`}
            onClick={() => onSelect(key)}
          >
            <span className="date-pill__dow">{DAY_LABELS[d.getDay()]}</span>
            <span className="date-pill__num">{d.getDate()}</span>
            {count > 0 && <span className="date-pill__dot" />}
          </button>
        );
      })}
    </div>
  );
}

export { toKey };
