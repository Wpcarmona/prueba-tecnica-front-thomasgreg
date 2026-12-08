import { Injectable, inject, signal } from '@angular/core';
import { InventoryItem } from '../domain/models/inventory';
import { InventoryRepository } from '../domain/ports/inventory.repository';
import { BaseStore } from './base-store';

@Injectable({ providedIn: 'root' })
export class InventoryStore extends BaseStore {
  private readonly repository = inject(InventoryRepository);

  readonly items = signal<InventoryItem[]>([]);

  load(): Promise<boolean> {
    return this.run(async () => this.items.set(await this.repository.findAll()));
  }

  updateQuantity(productId: number, quantity: number): Promise<boolean> {
    return this.run(async () => {
      const updated = await this.repository.updateQuantity(productId, quantity);
      this.items.update((items) => items.map((i) => (i.productId === productId ? updated : i)));
    });
  }
}
