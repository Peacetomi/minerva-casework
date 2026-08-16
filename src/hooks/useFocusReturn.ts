import { useCallback, useRef } from 'react';
import { focusIfPossible } from '../utils/dom';
export function useFocusReturn() { const opener = useRef<HTMLElement | null>(null); const capture = useCallback((node?: HTMLElement | null) => { opener.current = node ?? document.activeElement as HTMLElement | null; }, []); const restore = useCallback((fallback?: HTMLElement | null) => { if (!focusIfPossible(opener.current))
    focusIfPossible(fallback); }, []); return { capture, restore }; }

