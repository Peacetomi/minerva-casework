import type { CasePatch, CaseRecord } from '../domain/case';
export type PendingMutation = {
    id: string;
    caseId: string;
    patch: CasePatch;
};
export type OptimisticState = {
    base: CaseRecord[];
    pending: PendingMutation[];
};
export type OptimisticAction = {
    type: 'replaceBase';
    records: CaseRecord[];
} | {
    type: 'begin';
    mutation: PendingMutation;
} | {
    type: 'commit';
    mutationId: string;
    record: CaseRecord;
} | {
    type: 'fail';
    mutationId: string;
};
export const optimisticInitial: OptimisticState = { base: [], pending: [] };
export function optimisticReducer(state: OptimisticState, a: OptimisticAction): OptimisticState { if (a.type === 'replaceBase')
    return { ...state, base: a.records }; if (a.type === 'begin')
    return { ...state, pending: [...state.pending, a.mutation] }; if (a.type === 'fail')
    return { ...state, pending: state.pending.filter(m => m.id !== a.mutationId) }; const base = state.base.map(r => r.id === a.record.id ? a.record : r); return { base, pending: state.pending.filter(m => m.id !== a.mutationId) }; }
export function selectOptimisticRecords(state: OptimisticState) { return state.base.map(row => state.pending.filter(p => p.caseId === row.id).reduce((acc, p) => ({ ...acc, ...p.patch }), row)); }

