import { Injectable, inject, signal } from '@angular/core';
import { DiscountWindow } from '../domain/models/discount-window';
import { SettingsRepository } from '../domain/ports/settings.repository';
import { BaseStore } from './base-store';

@Injectable({ providedIn: 'root' })
export class SettingsStore extends BaseStore {
  private readonly repository = inject(SettingsRepository);

  readonly discountWindow = signal<DiscountWindow | null>(null);

  load(): Promise<boolean> {
    return this.run(async () => this.discountWindow.set(await this.repository.getDiscountWindow()));
  }

  save(window: DiscountWindow): Promise<boolean> {
    return this.run(async () => this.discountWindow.set(await this.repository.saveDiscountWindow(window)));
  }
}
