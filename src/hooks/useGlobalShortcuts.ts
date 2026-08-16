import { useEffect } from 'react';
import { isEditableTarget } from '../utils/dom';
export function useGlobalShortcuts(actions: {
    openSearch: () => void;
    refresh: () => void;
    closeTop: () => void;
}) { useEffect(() => { const onKey = (e: KeyboardEvent) => { if (e.isComposing)
    return; if (e.key === 'Escape') {
    actions.closeTop();
    return;
} if (isEditableTarget(e.target))
    return; if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
    e.preventDefault();
    actions.openSearch();
} if (e.key.toLowerCase() === 'r' && !e.metaKey && !e.ctrlKey) {
    e.preventDefault();
    actions.refresh();
} }; document.addEventListener('keydown', onKey); return () => document.removeEventListener('keydown', onKey); }, [actions]); }

