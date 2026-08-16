export type ActivityItem = {
    id: string;
    caseId: string;
    type: 'status' | 'priority' | 'note' | 'assignment';
    message: string;
    actor: string;
    createdAt: string;
};

