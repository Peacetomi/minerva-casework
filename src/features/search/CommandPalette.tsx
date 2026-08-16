import { useEffect, useRef, useState } from 'react';
import { Modal } from '../../components/Modal';
import { Spinner } from '../../components/Spinner';
import { useSearchCases } from '../../hooks/useSearchCases';
export function CommandPalette({ onClose, onOpenCase }: {
    onClose: () => void;
    onOpenCase: (id: string) => void;
}) { const [q, setQ] = useState(''); const { results, loading, search } = useSearchCases(); const input = useRef<HTMLInputElement>(null); useEffect(() => { input.current?.focus(); }, []); useEffect(() => { void search(q); }, [q, search]); return <Modal title="Search all cases" onClose={onClose}><label htmlFor="global-case-search">Search all cases</label><input ref={input} id="global-case-search" value={q} onChange={e => setQ(e.target.value)} placeholder="Customer, subject, email, owner…"/>{loading && <Spinner label="Searching cases"/>}<div role="listbox" aria-label="Search results" className="search-results">{results.map(r => <button role="option" aria-selected="false" key={r.id} onClick={() => onOpenCase(r.id)}><strong>{r.subject}</strong><span>{r.customer} · {r.id}</span></button>)}</div>{q && !loading && results.length === 0 && <p>No matching cases.</p>}</Modal>; }

