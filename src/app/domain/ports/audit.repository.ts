import { AuditEntry } from '../models/audit';

export abstract class AuditRepository {
  abstract findAll(): Promise<AuditEntry[]>;
}
