import type { CaseRecord } from '../domain/case';
import type { WorkspaceFilters } from '../domain/view';
export function filterCases(rows: CaseRecord[], f: WorkspaceFilters) { const q = f.query.trim().toLowerCase(); return rows.filter(r => (!q || [r.subject, r.customer, r.email, r.owner, ...r.tags].join(' ').toLowerCase().includes(q)) && (f.status === 'all' || r.status === f.status) && (f.priority === 'all' || r.priority === f.priority) && (f.owner === 'all' || r.owner === f.owner) && (f.tag === 'all' || r.tags.includes(f.tag))); }

