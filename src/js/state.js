/**
 * State management via localStorage.
 * Single source of truth for user progress.
 */
const STORAGE_KEY = 'study-dashboard-v1';

const DEFAULT_STATE = {
  completedDays: [],
  expandedDays: [],
  startDate: null,
  lastActiveDate: null,
};

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_STATE, ...parsed };
    }
  } catch (e) {
    console.warn('Failed to load state:', e);
  }
  return { ...DEFAULT_STATE, startDate: new Date().toISOString() };
}

function save(state) {
  state.lastActiveDate = new Date().toISOString();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = load();
if (!state.startDate) {
  state.startDate = new Date().toISOString();
  save(state);
}

export function getState() {
  return state;
}

export function isDayCompleted(day) {
  return state.completedDays.includes(day);
}

export function toggleDayCompleted(day) {
  const idx = state.completedDays.indexOf(day);
  if (idx === -1) {
    state.completedDays.push(day);
  } else {
    state.completedDays.splice(idx, 1);
  }
  save(state);
  return isDayCompleted(day);
}

export function isDayExpanded(day) {
  return state.expandedDays.includes(day);
}

export function toggleDayExpanded(day) {
  const idx = state.expandedDays.indexOf(day);
  if (idx === -1) {
    state.expandedDays.push(day);
  } else {
    state.expandedDays.splice(idx, 1);
  }
  save(state);
}

export function expandAll(days) {
  state.expandedDays = [...new Set([...state.expandedDays, ...days])];
  save(state);
}

export function collapseAll() {
  state.expandedDays = [];
  save(state);
}

export function getCompletedCount() {
  return state.completedDays.length;
}

export function getCompletedProblems(roadmap) {
  let count = 0;
  roadmap.forEach(d => {
    if (state.completedDays.includes(d.day)) {
      count += d.problems.length;
    }
  });
  return count;
}

export function getTotalProblems(roadmap) {
  return roadmap.reduce((s, d) => s + d.problems.length, 0);
}

export function getStreak() {
  const sorted = [...state.completedDays].sort((a, b) => a - b);
  if (sorted.length === 0) return 0;
  let streak = 1;
  for (let i = sorted.length - 1; i > 0; i--) {
    if (sorted[i] === sorted[i - 1] + 1) streak++;
    else break;
  }
  return streak;
}

export function getCurrentPhase(phases, roadmap) {
  const maxDay = state.completedDays.length > 0 ? Math.max(...state.completedDays) : 0;
  const phase = phases.find(p => maxDay >= p.days[0] && maxDay <= p.days[1]);
  return phase ? phase.name : phases[0].name;
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  state = { ...DEFAULT_STATE, startDate: new Date().toISOString() };
  save(state);
}
