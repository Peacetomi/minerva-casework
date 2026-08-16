import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useSearchCases } from './useSearchCases';
import { scenarios } from '../services/scenarioController';
import { CASE_FIXTURES } from '../data/cases';
describe('useSearchCases', () => { it('clears blank query', async () => { const { result } = renderHook(() => useSearchCases()); await act(() => result.current.search('')); expect(result.current.results).toEqual([]); }); it('keeps newer results when older resolves last', async () => { const older = scenarios.deferNext<typeof CASE_FIXTURES>('search'); const newer = scenarios.deferNext<typeof CASE_FIXTURES>('search'); const { result } = renderHook(() => useSearchCases()); let p1: Promise<void>, p2: Promise<void>; act(() => { p1 = result.current.search('old'); p2 = result.current.search('new'); }); newer.resolve(CASE_FIXTURES.slice(4, 5)); await act(() => p2!); expect(result.current.results[0].id).toBe(CASE_FIXTURES[4].id); older.resolve(CASE_FIXTURES.slice(0, 1)); await act(() => p1!); expect(result.current.results[0].id).toBe(CASE_FIXTURES[4].id); }); });

