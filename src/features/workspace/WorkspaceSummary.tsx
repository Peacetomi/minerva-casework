export function WorkspaceSummary({ visible, total, selected, pending }: {
    visible: number;
    total: number;
    selected: number;
    pending: number;
}) { return <div className="summary-strip"><span><strong>{visible}</strong> matching of {total}</span><span><strong>{selected}</strong> selected</span><span><strong>{pending}</strong> pending changes</span></div>; }

