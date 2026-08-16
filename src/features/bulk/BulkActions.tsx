import { useState } from 'react';
import { Button } from '../../components/Button';
import type { CasePriority, CaseStatus } from '../../domain/case';
export function BulkActions({ count, onApply }: {
    count: number;
    onApply: (patch: {
        status?: CaseStatus;
        priority?: CasePriority;
    }) => Promise<void>;
}) { const [busy, setBusy] = useState(false); const run = async (patch: {
    status?: CaseStatus;
    priority?: CasePriority;
}) => { setBusy(true); try {
    await onApply(patch);
}
finally {
    setBusy(false);
} }; return <div className="bulk-bar" aria-label="Bulk actions"><span>{count} selected</span><Button disabled={!count || busy} onClick={() => void run({ status: 'investigating' })}>Mark investigating</Button><Button disabled={!count || busy} onClick={() => void run({ priority: 'urgent' })}>Set urgent</Button></div>; }

