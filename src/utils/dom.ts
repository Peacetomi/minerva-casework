export function isEditableTarget(target: EventTarget | null) { if (!(target instanceof HTMLElement))
    return false; const tag = target.tagName.toLowerCase(); return target.isContentEditable || tag === 'input' || tag === 'textarea' || tag === 'select'; }
export function focusIfPossible(node: HTMLElement | null | undefined) { if (node && document.contains(node)) {
    node.focus();
    return true;
} return false; }

