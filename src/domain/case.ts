export type CaseStatus = 'new' | 'investigating' | 'waiting' | 'resolved';
export type CasePriority = 'low' | 'medium' | 'high' | 'urgent';
export type CaseRecord = {
    id: string;
    subject: string;
    customer: string;
    email: string;
    status: CaseStatus;
    priority: CasePriority;
    owner: string;
    tags: string[];
    updatedAt: string;
    createdAt: string;
    summary: string;
    version: number;
};
export type CasePatch = Partial<Pick<CaseRecord, 'subject' | 'status' | 'priority' | 'owner' | 'tags' | 'summary'>>;
export const CASE_STATUSES: CaseStatus[] = ['new', 'investigating', 'waiting', 'resolved'];
export const CASE_PRIORITIES: CasePriority[] = ['low', 'medium', 'high', 'urgent'];

