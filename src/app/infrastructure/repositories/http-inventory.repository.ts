import { Injectable, inject } from '@angular/core';
import { InventoryItem } from '../../domain/models/inventory';
import { InventoryRepository } from '../../domain/ports/inventory.repository';
import { ApiClient } from '../http/api-client';

@Injectable()
export class HttpInventoryRepository extends InventoryRepository {
  private readonly api = inject(ApiClient);

  findAll(): Promise<InventoryItem[]> {
    return this.api.get<InventoryItem[]>('/inventory');
  }

  updateQuantity(productId: number, quantity: number): Promise<InventoryItem> {
    return this.api.put<InventoryItem>(`/inventory/${productId}`, { quantity });
  }
}
