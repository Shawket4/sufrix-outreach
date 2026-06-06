import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CafeUserState, OutreachState, Status, Tier } from '../types';
import { CAFES } from '../data/cafes';
import { loadState, saveState, clearState } from '../lib/storage';
import type { Enriched } from '../lib/filters';

function defaultUserState(): CafeUserState {
  return { status: 'new', userNotes: '' };
}

export function useOutreach() {
  const [state, setState] = useState<OutreachState>(() => loadState());

  // Persist on every change
  useEffect(() => {
    saveState(state);
  }, [state]);

  const getUser = useCallback((id: string): CafeUserState => {
    return state.cafes[id] || defaultUserState();
  }, [state.cafes]);

  const updateCafe = useCallback((id: string, partial: Partial<CafeUserState>) => {
    setState(prev => ({
      ...prev,
      cafes: {
        ...prev.cafes,
        [id]: { ...(prev.cafes[id] || defaultUserState()), ...partial },
      },
    }));
  }, []);

  const setStatus = useCallback((id: string, status: Status) => {
    const isFirstContact = status !== 'new' && !state.cafes[id]?.contactedAt;
    updateCafe(id, {
      status,
      ...(isFirstContact ? { contactedAt: new Date().toISOString() } : {}),
    });
  }, [state.cafes, updateCafe]);

  const setNotes = useCallback((id: string, userNotes: string) => {
    updateCafe(id, { userNotes });
  }, [updateCafe]);

  const setTier = useCallback((id: string, customTier: Tier | undefined) => {
    updateCafe(id, { customTier });
  }, [updateCafe]);

  const setExcluded = useCallback((id: string, excluded: boolean) => {
    updateCafe(id, { excluded });
  }, [updateCafe]);

  const reset = useCallback(() => {
    if (confirm('Reset all outreach status and notes? This cannot be undone.')) {
      clearState();
      setState({ cafes: {}, version: 1 });
    }
  }, []);

  const enriched: Enriched[] = useMemo(() => {
    return CAFES.map(c => ({ ...c, user: getUser(c.id) }));
  }, [getUser]);

  return {
    enriched,
    setStatus,
    setNotes,
    setTier,
    setExcluded,
    reset,
  };
}
