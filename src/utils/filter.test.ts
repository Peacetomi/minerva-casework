import { describe, expect, it } from 'vitest';
import { filterCases } from './filter';
import { CASE_FIXTURES } from '../data/cases';
import { defaultFilters } from '../domain/view';
describe('filterCases', () => { it('returns all by default', () => expect(filterCases(CASE_FIXTURES, defaultFilters)).toHaveLength(48)); it('matches subject text', () => expect(filterCases(CASE_FIXTURES, { ...defaultFilters, query: 'invoice mismatch' }).every(r => r.subject.includes('Invoice'))).toBe(true)); it('matches customer', () => expect(filterCases(CASE_FIXTURES, { ...defaultFilters, query: 'Northstar' }).length).toBeGreaterThan(0)); it('filters status', () => expect(filterCases(CASE_FIXTURES, { ...defaultFilters, status: 'waiting' }).every(r => r.status === 'waiting')).toBe(true)); it('filters priority', () => expect(filterCases(CASE_FIXTURES, { ...defaultFilters, priority: 'urgent' }).every(r => r.priority === 'urgent')).toBe(true)); it('filters tag', () => expect(filterCases(CASE_FIXTURES, { ...defaultFilters, tag: 'billing' }).every(r => r.tags.includes('billing'))).toBe(true)); });

