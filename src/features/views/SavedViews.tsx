import { useState } from 'react';
import type { SavedView, WorkspaceFilters, SortDirection, SortKey } from '../../domain/view';
import { Button } from '../../components/Button';
export function SavedViews({ views, current, onSave, onApply, onRemove }: {
    views: SavedView[];
    current: {
        filters: WorkspaceFilters;
        sortKey: SortKey;
        sortDirection: SortDirection;
        pageSize: number;
    };
    onSave: (v: SavedView) => void;
    onApply: (v: SavedView) => void;
    onRemove: (id: string) => void;
}) { const [name, setName] = useState(''); return <section className="saved-views" aria-labelledby="saved-views-title"><h2 id="saved-views-title">Saved views</h2><div className="save-view"><label htmlFor="view-name" className="sr-only">View name</label><input id="view-name" placeholder="View name" value={name} onChange={e => setName(e.target.value)}/><Button disabled={!name.trim()} onClick={() => { onSave({ id: `view-${Date.now()}`, name: name.trim(), ...current }); setName(''); }}>Save current</Button></div><div className="view-list">{views.map(v => <div key={v.id}><button onClick={() => onApply(v)}>{v.name}</button><button aria-label={`Delete ${v.name}`} onClick={() => onRemove(v.id)}>×</button></div>)}{views.length === 0 && <p>No saved views yet.</p>}</div></section>; }

