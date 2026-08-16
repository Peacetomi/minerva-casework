import type { CaseRecord } from '../../domain/case';
import type { SortDirection, SortKey } from '../../domain/view';
import { Badge } from '../../components/Badge';
export function CaseTable({ rows, selected, onToggle, onOpen, sortKey, sortDirection, onSort }: {
    rows: CaseRecord[];
    selected: Set<string>;
    onToggle: (id: string) => void;
    onOpen: (id: string, opener: HTMLElement) => void;
    sortKey: SortKey;
    sortDirection: SortDirection;
    onSort: (key: SortKey) => void;
}) { const head = (label: string, key: SortKey) => <button className="sort-button" onClick={() => onSort(key)} aria-label={`Sort by ${label}`}>{label}{sortKey === key ? sortDirection === 'asc' ? ' ↑' : ' ↓' : ''}</button>; return <div className="table-wrap"><table><thead><tr><th><span className="sr-only">Select</span></th><th>Case</th><th>{head('Customer', 'customer')}</th><th>{head('Status', 'status')}</th><th>{head('Priority', 'priority')}</th><th>Owner</th><th>{head('Updated', 'updatedAt')}</th></tr></thead><tbody>{rows.map(row => <tr key={row.id} data-selected={selected.has(row.id) || undefined}><td><input type="checkbox" aria-label={`Select ${row.subject}`} checked={selected.has(row.id)} onChange={() => onToggle(row.id)}/></td><td><button className="case-link" onClick={e => onOpen(row.id, e.currentTarget)}>{row.subject}</button><small>{row.id}</small></td><td>{row.customer}</td><td><Badge>{row.status}</Badge></td><td><Badge>{row.priority}</Badge></td><td>{row.owner}</td><td>{new Date(row.updatedAt).toLocaleDateString()}</td></tr>)}</tbody></table>{rows.length === 0 && <p className="empty">No cases match these filters.</p>}</div>; }

