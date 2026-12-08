import { InventoryItem } from '../models/inventory';

export abstract class InventoryRepository {
  abstract findAll(): Promise<InventoryItem[]>;
  abstract updateQuantity(productId: number, quantity: number): Promise<InventoryItem>;
}
