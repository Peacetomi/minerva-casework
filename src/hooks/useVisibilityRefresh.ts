import { useEffect, useRef } from 'react';
export function useVisibilityRefresh(refresh: () => void) { const pending = useRef(false); useEffect(() => { const online = () => { if (document.visibilityState === 'visible')
    refresh();
else
    pending.current = true; }; const visible = () => { if (document.visibilityState === 'visible' && pending.current) {
    pending.current = false;
    refresh();
} }; window.addEventListener('online', online); document.addEventListener('visibilitychange', visible); return () => { window.removeEventListener('online', online); document.removeEventListener('visibilitychange', visible); }; }, [refresh]); }

