const KEY = 'sufrix.outreach.state.v1';
export function loadState() {
    if (typeof window === 'undefined')
        return { cafes: {}, version: 1 };
    try {
        const raw = localStorage.getItem(KEY);
        if (!raw)
            return { cafes: {}, version: 1 };
        const parsed = JSON.parse(raw);
        if (parsed?.version !== 1)
            return { cafes: {}, version: 1 };
        return parsed;
    }
    catch {
        return { cafes: {}, version: 1 };
    }
}
export function saveState(state) {
    try {
        localStorage.setItem(KEY, JSON.stringify(state));
    }
    catch (err) {
        console.warn('[storage] save failed:', err);
    }
}
export function clearState() {
    try {
        localStorage.removeItem(KEY);
    }
    catch (err) {
        console.warn('[storage] clear failed:', err);
    }
}
