import { Injectable, inject, signal } from '@angular/core';
import { AuditEntry } from '../domain/models/audit';
import { AuditRepository } from '../domain/ports/audit.repository';
import { BaseStore } from './base-store';

@Injectable({ providedIn: 'root' })
export class AuditStore extends BaseStore {
  private readonly repository = inject(AuditRepository);

  readonly entries = signal<AuditEntry[]>([]);

  load(): Promise<boolean> {
    return this.run(async () => this.entries.set(await this.repository.findAll()));
  }
}
