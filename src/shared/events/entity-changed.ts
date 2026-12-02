export type EntityChangeOp = 'create' | 'update' | 'delete' | 'move';

export type EntityChangedPayload = {
  op: EntityChangeOp;
  entityTypeId: number;
  boardId?: number | null;
  entityId: number;
};

export const ENTITY_CHANGED_EVT = 'entity:changed';

export function emitEntityChanged(p: EntityChangedPayload) {
  window.dispatchEvent(new CustomEvent<EntityChangedPayload>(ENTITY_CHANGED_EVT, { detail: p }));
}
