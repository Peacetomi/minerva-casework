import { BrowserRouter } from 'react-router-dom';
import { AppShell } from './AppShell';
import { WorkspacePage } from '../features/workspace/WorkspacePage';
export function App() { return <BrowserRouter><AppShell><WorkspacePage /></AppShell></BrowserRouter>; }

