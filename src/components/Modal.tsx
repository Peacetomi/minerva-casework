import { useEffect, useRef, type PropsWithChildren } from 'react';
export function Modal({ title, onClose, children }: {
    title: string;
    onClose: () => void;
} & PropsWithChildren) { const ref = useRef<HTMLDivElement>(null); useEffect(() => { const el = ref.current; const prior = document.activeElement as HTMLElement | null; el?.focus(); return () => {
  if (prior?.isConnected) {
    prior.focus();
  }
}; }, []); return <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget)
    onClose(); }}><div ref={ref} tabIndex={-1} className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><h2 id="modal-title">{title}</h2><button aria-label="Close dialog" onClick={onClose}>×</button></div>{children}</div></div>; }

