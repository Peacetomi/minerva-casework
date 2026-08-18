export function unique<T>(values: T[]): T[] { return [...new Set(values)]; }
export function toggleInSet<T>(source: Set<T>, value: T): Set<T> { const next = new Set(source); if (next.has(value)) {
    next.delete(value);
} else {
    next.add(value);
} return next; }
export function intersectSet<T>(source: Set<T>, valid: Iterable<T>): Set<T> { const allowed = new Set(valid); return new Set([...source].filter(v => allowed.has(v))); }

