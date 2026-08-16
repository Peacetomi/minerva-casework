import { ACTIVITY_FIXTURES } from '../../data/activity';
export function ActivityPanel({ caseId }: {
    caseId: string | null;
}) { const rows = caseId ? ACTIVITY_FIXTURES.filter(x => x.caseId === caseId).slice(0, 5) : ACTIVITY_FIXTURES.slice(0, 8); return <section className="activity" aria-labelledby="activity-title"><h2 id="activity-title">Recent activity</h2>{rows.map(x => <article key={x.id}><strong>{x.message}</strong><span>{x.actor}</span><time dateTime={x.createdAt}>{new Date(x.createdAt).toLocaleDateString()}</time></article>)}</section>; }

