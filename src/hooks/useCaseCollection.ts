import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import type { CasePatch, CaseRecord } from '../domain/case';
import { listCases, updateCase } from '../services/caseService';
import { optimisticInitial, optimisticReducer, selectOptimisticRecords } from '../state/optimisticReducer';
export function useCaseCollection() { const [state, dispatch] = useReducer(optimisticReducer, optimisticInitial); const [loading, setLoading] = useState(true); const [error, setError] = useState<string | null>(null); const requestRef = useRef(0); const refresh = useCallback(async () => { const request = ++requestRef.current; setLoading(true); setError(null); try {
    const rows = await listCases();
    if (request === requestRef.current)
        dispatch({ type: 'replaceBase', records: rows });
}
catch (e) {
    if (request === requestRef.current)
        setError(e instanceof Error ? e.message : 'Unable to load cases');
}
finally {
    if (request === requestRef.current)
        setLoading(false);
} }, []); useEffect(() => { void refresh(); }, [refresh]); const mutate = useCallback(async (id: string, patch: CasePatch) => { const mutationId = `mutation-${Date.now()}-${Math.random()}`; dispatch({ type: 'begin', mutation: { id: mutationId, caseId: id, patch } }); try {
    const record = await updateCase(id, patch);
    dispatch({ type: 'commit', mutationId, record });
    return record;
}
catch (e) {
    dispatch({ type: 'fail', mutationId });
    throw e;
} }, []); const records = useMemo(() => selectOptimisticRecords(state), [state]); return { records, loading, error, refresh, mutate, pending: state.pending }; }

