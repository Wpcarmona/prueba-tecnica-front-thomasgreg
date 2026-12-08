import { Injectable, inject } from '@angular/core';
import { AuditEntry } from '../../domain/models/audit';
import { AuditRepository } from '../../domain/ports/audit.repository';
import { ApiClient } from '../http/api-client';

@Injectable()
export class HttpAuditRepository extends AuditRepository {
  private readonly api = inject(ApiClient);

  findAll(): Promise<AuditEntry[]> {
    return this.api.get<AuditEntry[]>('/audit');
  }
}
