export type Announcement = {
    id: number;
    message: string;
};
export function announcementReducer(state: Announcement, action: {
    type: 'announce';
    message: string;
} | {
    type: 'clear';
}): Announcement { return action.type === 'clear' ? { id: state.id, message: '' } : { id: state.id + 1, message: action.message }; }

