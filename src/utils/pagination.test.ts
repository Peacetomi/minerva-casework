import { describe, expect, it } from 'vitest';
import { clampPage, pageSlice } from './pagination';
describe('pagination', () => { it('clamps low', () => expect(clampPage(0, 20, 10)).toBe(1)); it('clamps high', () => expect(clampPage(9, 20, 10)).toBe(2)); it('allows last partial page', () => expect(clampPage(3, 21, 10)).toBe(3)); it('keeps page one for empty results', () => expect(clampPage(7, 0, 10)).toBe(1)); it('slices the requested page', () => expect(pageSlice([1, 2, 3, 4, 5], 2, 2).rows).toEqual([3, 4])); it('reports pages', () => expect(pageSlice([1, 2, 3, 4, 5], 1, 2).totalPages).toBe(3)); });

