import { Injectable, inject } from '@angular/core';
import { DiscountWindow } from '../../domain/models/discount-window';
import { SettingsRepository } from '../../domain/ports/settings.repository';
import { ApiClient } from '../http/api-client';

@Injectable()
export class HttpSettingsRepository extends SettingsRepository {
  private readonly api = inject(ApiClient);

  getDiscountWindow(): Promise<DiscountWindow> {
    return this.api.get<DiscountWindow>('/settings/discount-window');
  }

  saveDiscountWindow(window: DiscountWindow): Promise<DiscountWindow> {
    return this.api.put<DiscountWindow>('/settings/discount-window', window);
  }
}
