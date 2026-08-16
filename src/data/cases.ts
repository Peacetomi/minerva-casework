import type { CaseRecord } from '../domain/case';
const subjects = ['Invoice mismatch after renewal', 'Cannot invite finance reviewer', 'Webhook deliveries delayed', 'Export contains duplicate rows', 'SAML login loops after redirect', 'Usage totals differ from dashboard', 'Unable to archive workspace', 'Billing contact update failed', 'CSV import rejects valid headers', 'Audit log missing actor', 'Notification rules not firing', 'API token unexpectedly expired'];
const customers = ['Northstar Labs', 'Cedar Health', 'Veridian Foods', 'Hearthline', 'Orbit Works', 'Solace Finance', 'Pine & Co', 'Aster School', 'Kite Systems', 'Mosaic Group'];
const owners = ['Amina Yusuf', 'Daniel Cho', 'Priya Shah', 'Luis Ortega', 'Unassigned'];
const tags = ['billing', 'security', 'api', 'data', 'access', 'notifications', 'enterprise'];
const statuses: CaseRecord['status'][] = ['new', 'investigating', 'waiting', 'resolved'];
const priorities: CaseRecord['priority'][] = ['low', 'medium', 'high', 'urgent'];
export const CASE_FIXTURES: CaseRecord[] = Array.from({ length: 48 }, (_, i) => ({ id: `case-${String(i + 1).padStart(3, '0')}`, subject: subjects[i % subjects.length], customer: customers[(i * 3) % customers.length], email: `ops${i + 1}@example.test`, status: statuses[i % statuses.length], priority: priorities[(i * 3) % priorities.length], owner: owners[(i * 2) % owners.length], tags: [tags[i % tags.length], ...(i % 5 === 0 ? [tags[(i + 2) % tags.length]] : [])], createdAt: new Date(Date.UTC(2025, 0, 1 + i)).toISOString(), updatedAt: new Date(Date.UTC(2026, 5, 1 + (i % 28), 12, i)).toISOString(), summary: `Case ${i + 1} documents a customer-reported workflow problem requiring coordination across support and product operations.`, version: 1 }));

