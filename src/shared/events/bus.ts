// A tiny local event bus
export type Handler<T> = (payload: T) => void;

export type EntityEvent = {
  entityId: number;
  entityTypeId: number;
  boardId?: number | null;
};

type EventsMap = {
  'entity:created': EntityEvent;
  'entity:updated': EntityEvent;
  'entity:deleted': EntityEvent;
};

class TinyBus {
  private map = new Map<keyof EventsMap, Set<Handler<any>>>();

  on<K extends keyof EventsMap>(type: K, cb: Handler<EventsMap[K]>) {
    if (!this.map.has(type)) this.map.set(type, new Set());
    this.map.get(type)!.add(cb);
  }

  off(type: keyof EventsMap) {
    this.map.delete(type);
  }

  emit<K extends keyof EventsMap>(type: K, payload: EventsMap[K]) {
    const set = this.map.get(type);
    if (!set) return;
    for (const cb of set) cb(payload);
  }
}

export const clientEventBus = new TinyBus();
export type { EventsMap };
