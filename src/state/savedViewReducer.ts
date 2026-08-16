import type { SavedView } from '../domain/view';
export type SavedViewAction = {
    type: 'save';
    view: SavedView;
} | {
    type: 'rename';
    id: string;
    name: string;
} | {
    type: 'remove';
    id: string;
};
export function savedViewReducer(state: SavedView[], a: SavedViewAction) { if (a.type === 'save')
    return [...state.filter(v => v.id !== a.view.id), a.view]; if (a.type === 'rename')
    return state.map(v => v.id === a.id ? { ...v, name: a.name } : v); return state.filter(v => v.id !== a.id); }

