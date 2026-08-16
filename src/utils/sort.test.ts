import { describe, expect, it } from 'vitest';
import { sortCases } from './sort';
import { CASE_FIXTURES } from '../data/cases';
describe('sortCases', () => { it('sorts priority ascending', () => expect(sortCases(CASE_FIXTURES, 'priority', 'asc')[0].priority).toBe('low')); it('sorts priority descending', () => expect(sortCases(CASE_FIXTURES, 'priority', 'desc')[0].priority).toBe('urgent')); it('sorts customers', () => { const rows = sortCases(CASE_FIXTURES, 'customer', 'asc'); expect(rows[0].customer.localeCompare(rows.at(-1)!.customer)).toBeLessThanOrEqual(0); }); it('uses stable ids as tie breaker', () => { const a = { ...CASE_FIXTURES[0], id: 'case-b', customer: 'Same' }; const b = { ...CASE_FIXTURES[1], id: 'case-a', customer: 'Same' }; expect(sortCases([a, b], 'customer', 'asc').map(x => x.id)).toEqual(['case-a', 'case-b']); }); });

