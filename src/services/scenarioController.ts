import { deferred, type Deferred } from '../utils/deferred';
export type ScenarioKind = 'list' | 'search' | 'update' | 'bulk';
export class ScenarioController {
    private queues = new Map<ScenarioKind, Deferred<unknown>[]>();
    deferNext<T>(kind: ScenarioKind) { const d = deferred<T>(); const q = this.queues.get(kind) ?? []; q.push(d as Deferred<unknown>); this.queues.set(kind, q); return d; }
    take<T>(kind: ScenarioKind) { const q = this.queues.get(kind); return (q?.shift() as Deferred<T> | undefined); }
    reset() { this.queues.clear(); }
}
export const scenarios = new ScenarioController();

