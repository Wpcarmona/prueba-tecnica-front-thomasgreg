export interface AuditEntry {
  id: number;
  actor: string;
  action: string;
  entity: string;
  entityId: number | null;
  createdAt: string;
}
