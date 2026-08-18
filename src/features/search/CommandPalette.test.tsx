import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { CommandPalette } from './CommandPalette';
describe('CommandPalette', () => { it('associates search label with input', () => { render(<CommandPalette onClose={() => { }} onOpenCase={() => { }}/>); expect(screen.getByRole('textbox', { name: 'Search all cases' })).toHaveFocus(); }); it('shows scoped results listbox', async () => { render(<CommandPalette onClose={() => { }} onOpenCase={() => { }}/>); await userEvent.type(screen.getByRole('textbox', { name: 'Search all cases' }), 'Northstar'); expect(await screen.findByRole('listbox', { name: 'Search results' })).toBeInTheDocument(); }); it('closes from named button', async () => { const close = vi.fn(); render(<CommandPalette onClose={close} onOpenCase={() => { }}/>); await userEvent.click(screen.getByRole('button', { name: 'Close dialog' })); expect(close).toHaveBeenCalled(); }); });

