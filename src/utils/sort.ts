import type { CaseRecord } from '../domain/case';
import type { SortDirection, SortKey } from '../domain/view';
const rank = { low: 0, medium: 1, high: 2, urgent: 3, new: 0, investigating: 1, waiting: 2, resolved: 3 } as Record<string, number>;
export function sortCases(rows: CaseRecord[], key: SortKey, direction: SortDirection) { const sign = direction === 'asc' ? 1 : -1; return rows.map((row, index) => ({ row, index })).sort((a, b) => { let c = 0; if (key === 'priority' || key === 'status')
    c = (rank[a.row[key]] ?? 0) - (rank[b.row[key]] ?? 0);
else
    c = String(a.row[key]).localeCompare(String(b.row[key])); return c === 0 ? a.row.id.localeCompare(b.row.id) : c * sign; }).map(x => x.row); }

