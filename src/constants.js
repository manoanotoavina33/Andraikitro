export const CATEGORIES = [
  { id: 'work', label: 'Travail', color: '#FFBE91' },
  { id: 'perso', label: 'Perso', color: '#CFEBFF' },
  { id: 'study', label: 'Études', color: '#FFDDB0' },
  { id: 'health', label: 'Santé', color: '#C9F2D8' },
  { id: 'other', label: 'Autre', color: '#E8DDF7' },
];

export const PRIORITIES = [
  { id: 'high', label: 'Haute', color: '#FF8A5B' },
  { id: 'medium', label: 'Moyenne', color: '#FFC98B' },
  { id: 'low', label: 'Basse', color: '#8FC9E0' },
];

export function getCategory(id) {
  return CATEGORIES.find((c) => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}

export function getPriority(id) {
  return PRIORITIES.find((p) => p.id === id) || PRIORITIES[1];
}
