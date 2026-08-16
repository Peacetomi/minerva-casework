import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CaseTable } from './CaseTable';
import { CASE_FIXTURES } from '../../data/cases';
const props = () => ({ rows: CASE_FIXTURES.slice(0, 2), selected: new Set<string>(), onToggle: vi.fn(), onOpen: vi.fn(), sortKey: 'updatedAt' as const, sortDirection: 'desc' as const, onSort: vi.fn() });
describe('CaseTable', () => { it('renders stable case ids', () => { render(<CaseTable {...props()}/>); expect(screen.getByText('case-001')).toBeInTheDocument(); }); it('exposes selection by accessible name', () => { render(<CaseTable {...props()}/>); expect(screen.getByRole('checkbox', { name: /Select Invoice mismatch/ })).toBeInTheDocument(); }); it('toggles selected case', async () => { const p = props(); render(<CaseTable {...p}/>); await userEvent.click(screen.getAllByRole('checkbox')[0]); expect(p.onToggle).toHaveBeenCalledWith('case-001'); }); it('opens by id and opener', async () => { const p = props(); render(<CaseTable {...p}/>); await userEvent.click(screen.getByRole('button', { name: CASE_FIXTURES[0].subject })); expect(p.onOpen.mock.calls[0][0]).toBe('case-001'); expect(p.onOpen.mock.calls[0][1]).toBeInstanceOf(HTMLElement); }); it('sorts by customer', async () => { const p = props(); render(<CaseTable {...p}/>); await userEvent.click(screen.getByRole('button', { name: 'Sort by Customer' })); expect(p.onSort).toHaveBeenCalledWith('customer'); }); });

