import type { CasePriority, CaseStatus } from './case';
export type SortKey = 'updatedAt' | 'priority' | 'status' | 'customer';
export type SortDirection = 'asc' | 'desc';
export type WorkspaceFilters = {
    query: string;
    status: 'all' | CaseStatus;
    priority: 'all' | CasePriority;
    owner: string;
    tag: string;
};
export type SavedView = {
    id: string;
    name: string;
    filters: WorkspaceFilters;
    sortKey: SortKey;
    sortDirection: SortDirection;
    pageSize: number;
};
export const defaultFilters: WorkspaceFilters = { query: '', status: 'all', priority: 'all', owner: 'all', tag: 'all' };

