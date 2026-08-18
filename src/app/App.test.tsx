import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from './App';
describe('App', () => { it('renders named workspace navigation', async () => { render(<App />); expect(screen.getByRole('navigation', { name: 'Workspace navigation' })).toBeInTheDocument(); expect(await screen.findByText('case-028')).toBeInTheDocument(); }); it('filters cases through associated search input', async () => { render(<App />); const search = screen.getByLabelText('Search cases'); await userEvent.type(search, 'Northstar'); expect(screen.getByText(/matching of/)).toBeInTheDocument(); }); it('opens and closes drawer', async () => { render(<App />); const button = await screen.findByRole('button', { name: /Invoice mismatch/ }); await userEvent.click(button); expect(screen.getByRole('complementary')).toBeInTheDocument(); await userEvent.click(screen.getByRole('button', { name: 'Close case details' })); expect(screen.queryByRole('complementary')).not.toBeInTheDocument(); }); });

