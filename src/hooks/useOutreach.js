import { useCallback, useEffect, useMemo, useState } from 'react';
import { CAFES } from '../data/cafes';
import { loadState, saveState, clearState } from '../lib/storage';
function defaultUserState() {
    return { status: 'new', userNotes: '' };
}
export function useOutreach() {
    const [state, setState] = useState(() => loadState());
    // Persist on every change
    useEffect(() => {
        saveState(state);
    }, [state]);
    const getUser = useCallback((id) => {
        return state.cafes[id] || defaultUserState();
    }, [state.cafes]);
    const updateCafe = useCallback((id, partial) => {
        setState(prev => ({
            ...prev,
            cafes: {
                ...prev.cafes,
                [id]: { ...(prev.cafes[id] || defaultUserState()), ...partial },
            },
        }));
    }, []);
    const setStatus = useCallback((id, status) => {
        const isFirstContact = status !== 'new' && !state.cafes[id]?.contactedAt;
        updateCafe(id, {
            status,
            ...(isFirstContact ? { contactedAt: new Date().toISOString() } : {}),
        });
    }, [state.cafes, updateCafe]);
    const setNotes = useCallback((id, userNotes) => {
        updateCafe(id, { userNotes });
    }, [updateCafe]);
    const setTier = useCallback((id, customTier) => {
        updateCafe(id, { customTier });
    }, [updateCafe]);
    const setExcluded = useCallback((id, excluded) => {
        updateCafe(id, { excluded });
    }, [updateCafe]);
    const reset = useCallback(() => {
        if (confirm('Reset all outreach status and notes? This cannot be undone.')) {
            clearState();
            setState({ cafes: {}, version: 1 });
        }
    }, []);
    const enriched = useMemo(() => {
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
