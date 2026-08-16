import type { ActivityItem } from '../domain/activity';
export const ACTIVITY_FIXTURES: ActivityItem[] = Array.from({ length: 80 }, (_, i) => ({ id: `activity-${i + 1}`, caseId: `case-${String((i % 48) + 1).padStart(3, '0')}`, type: (['status', 'priority', 'note', 'assignment'] as const)[i % 4], message: ['Status reviewed', 'Priority adjusted', 'Internal note added', 'Owner changed'][i % 4], actor: ['Amina Yusuf', 'Daniel Cho', 'Priya Shah'][i % 3], createdAt: new Date(Date.UTC(2026, 6, 1 + (i % 20), 9, i % 60)).toISOString() }));

