// Unify server WS events (if present) and our client bus
import { clientEventBus } from './bus';
// If you already export serverEventService from '@/shared', import it here:
import { serverEventService as server } from '@/shared'; // adjust if path differs
export type { EntityEvent, EventsMap } from './bus';

export const eventService = {
  on: server?.on ? server.on.bind(server) : clientEventBus.on.bind(clientEventBus),
  off: server?.off ? server.off.bind(server) : clientEventBus.off.bind(clientEventBus),
  emit: server?.emit ? server.emit.bind(server) : clientEventBus.emit.bind(clientEventBus),
};
