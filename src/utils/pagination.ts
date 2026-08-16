export function clampPage(page: number, total: number, pageSize: number) { const max = Math.max(1, Math.ceil(total / pageSize)); return Math.min(Math.max(1, page), max); }
export function pageSlice<T>(rows: T[], page: number, pageSize: number) { const safe = clampPage(page, rows.length, pageSize); const start = (safe - 1) * pageSize; return { page: safe, totalPages: Math.max(1, Math.ceil(rows.length / pageSize)), rows: rows.slice(start, start + pageSize) }; }

