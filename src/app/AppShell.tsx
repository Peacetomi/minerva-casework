import type { PropsWithChildren } from 'react';
export function AppShell({ children }: PropsWithChildren) { return <div className="app-shell"><header className="topbar"><a className="brand" href="/">Minerva Casework</a><span className="topbar-note">Operations workspace</span></header>{children}</div>; }

