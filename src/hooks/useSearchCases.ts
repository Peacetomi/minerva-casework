import { useCallback, useRef, useState } from 'react';
import type { CaseRecord } from '../domain/case';
import { searchCases } from '../services/caseService';
export function useSearchCases() { const [results, setResults] = useState<CaseRecord[]>([]); const [loading, setLoading] = useState(false); const owner = useRef(0); const search = useCallback(async (query: string) => { const token = ++owner.current; if (!query.trim()) {
    setResults([]);
    setLoading(false);
    return;
} setLoading(true); try {
    const rows = await searchCases(query);
    if (token === owner.current)
        setResults(rows);
}
finally {
    if (token === owner.current)
        setLoading(false);
} }, []); return { results, loading, search }; }

