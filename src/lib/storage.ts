import type { OutreachState } from '../types';

const KEY = 'sufrix.outreach.state.v1';

export function loadState(): OutreachState {
  if (typeof window === 'undefined') return { cafes: {}, version: 1 };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { cafes: {}, version: 1 };
    const parsed = JSON.parse(raw) as OutreachState;
    if (parsed?.version !== 1) return { cafes: {}, version: 1 };
    return parsed;
  } catch {
    return { cafes: {}, version: 1 };
  }
}

export function saveState(state: OutreachState): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('[storage] save failed:', err);
  }
}

export function clearState(): void {
  try {
    localStorage.removeItem(KEY);
  } catch (err) {
    console.warn('[storage] clear failed:', err);
  }
}
