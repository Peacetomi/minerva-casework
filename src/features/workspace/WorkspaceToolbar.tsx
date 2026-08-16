import type { WorkspaceFilters } from '../../domain/view';
import { CASE_PRIORITIES, CASE_STATUSES } from '../../domain/case';
import { Button } from '../../components/Button';
export function WorkspaceToolbar({ filters, onFilters, onRefresh, onSearch }: {
    filters: WorkspaceFilters;
    onFilters: (f: WorkspaceFilters) => void;
    onRefresh: () => void;
    onSearch: () => void;
}) { return <section className="toolbar" aria-label="Case controls"><div><label htmlFor="case-filter-search" className="sr-only">Search cases</label><input id="case-filter-search" value={filters.query} placeholder="Filter cases" onChange={e => onFilters({ ...filters, query: e.target.value })}/></div><label>Status<select value={filters.status} onChange={e => onFilters({ ...filters, status: e.target.value as WorkspaceFilters['status'] })}><option value="all">All</option>{CASE_STATUSES.map(x => <option key={x}>{x}</option>)}</select></label><label>Priority<select value={filters.priority} onChange={e => onFilters({ ...filters, priority: e.target.value as WorkspaceFilters['priority'] })}><option value="all">All</option>{CASE_PRIORITIES.map(x => <option key={x}>{x}</option>)}</select></label><Button onClick={onRefresh}>Refresh</Button><Button onClick={onSearch}>Command search <kbd>/</kbd></Button></section>; }

