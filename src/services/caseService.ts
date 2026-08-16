import type { CasePatch, CaseRecord } from '../domain/case';
import { CASE_FIXTURES } from '../data/cases';
import { scenarios } from './scenarioController';
let records = CASE_FIXTURES.map(r => ({ ...r, tags: [...r.tags] }));
const clone = (r: CaseRecord) => ({ ...r, tags: [...r.tags] });
const tick = () => Promise.resolve();
export async function listCases() { const controlled = scenarios.take<CaseRecord[]>('list'); if (controlled)
    return (await controlled.promise).map(clone); await tick(); return records.map(clone); }
export async function searchCases(query: string) { const controlled = scenarios.take<CaseRecord[]>('search'); if (controlled)
    return (await controlled.promise).map(clone); await tick(); const q = query.trim().toLowerCase(); return records.filter(r => [r.subject, r.customer, r.email, r.owner, ...r.tags].join(' ').toLowerCase().includes(q)).slice(0, 8).map(clone); }
export async function updateCase(id: string, patch: CasePatch) { const controlled = scenarios.take<CaseRecord>('update'); if (controlled) {
    const value = await controlled.promise;
    records = records.map(r => r.id === id ? clone(value) : r);
    return clone(value);
} await tick(); const current = records.find(r => r.id === id); if (!current)
    throw new Error('Case not found'); const updated = { ...current, ...patch, tags: patch.tags ? [...patch.tags] : current.tags, version: current.version + 1, updatedAt: new Date().toISOString() }; records = records.map(r => r.id === id ? updated : r); return clone(updated); }
export async function bulkUpdate(ids: string[], patch: CasePatch) { const controlled = scenarios.take<{
    succeeded: CaseRecord[];
    failed: {
        id: string;
        message: string;
    }[];
}>('bulk'); if (controlled)
    return controlled.promise; const succeeded: CaseRecord[] = []; for (const id of ids)
    succeeded.push(await updateCase(id, patch)); return { succeeded, failed: [] }; }
export function replaceServiceRecords(next: CaseRecord[]) { records = next.map(clone); }
export function resetService() { records = CASE_FIXTURES.map(clone); }

