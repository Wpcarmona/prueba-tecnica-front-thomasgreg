import { DiscountWindow } from '../models/discount-window';

export abstract class SettingsRepository {
  abstract getDiscountWindow(): Promise<DiscountWindow>;
  abstract saveDiscountWindow(window: DiscountWindow): Promise<DiscountWindow>;
}
