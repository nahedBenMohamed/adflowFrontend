// src/lib/event-bus.ts
type Handler<T = any> = (payload: T) => void;

class SimpleEventBus {
  private listeners = new Map<string, Set<Handler>>();

  on<T>(event: string, handler: Handler<T>) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event)!.add(handler as Handler);
  }

  off(event: string, handler?: Handler) {
    const set = this.listeners.get(event);
    if (!set) return;
    if (handler) set.delete(handler);
    else set.clear();
  }

  emit<T>(event: string, payload: T) {
    const set = this.listeners.get(event);
    if (!set) return;
    for (const h of set) h(payload);
  }
}

// Singleton with no imports → no cycles
export const eventBus = new SimpleEventBus();
export type { Handler as EventHandler };

