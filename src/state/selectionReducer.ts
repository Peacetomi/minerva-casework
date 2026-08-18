export type SelectionState = {
    ids: Set<string>;
    anchorId: string | null;
};
export type SelectionAction = {
    type: 'toggle';
    id: string;
} | {
    type: 'set';
    ids: Iterable<string>;
} | {
    type: 'clear';
} | {
    type: 'prune';
    validIds: Iterable<string>;
};
export const initialSelection: SelectionState = { ids: new Set(), anchorId: null };
export function selectionReducer(state: SelectionState, action: SelectionAction): SelectionState { switch (action.type) {
    case 'toggle': {
        const ids = new Set(state.ids);
        if (ids.has(action.id)) {
    ids.delete(action.id);
} else {
    ids.add(action.id);
}
        return { ids, anchorId: action.id };
    }
    case 'set': return { ids: new Set(action.ids), anchorId: null };
    case 'clear': return initialSelection;
    case 'prune': {
        const valid = new Set(action.validIds);
        return { ids: new Set([...state.ids].filter(id => valid.has(id))), anchorId: state.anchorId && valid.has(state.anchorId) ? state.anchorId : null };
    }
} }

