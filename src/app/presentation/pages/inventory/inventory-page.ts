import { Component, OnInit, inject, signal } from '@angular/core';
import { InventoryStore } from '../../../application/inventory.store';
import { InventoryItem } from '../../../domain/models/inventory';
import { Alert } from '../../shared/alert';

@Component({
  selector: 'app-inventory-page',
  imports: [Alert],
  templateUrl: './inventory-page.html',
})
export class InventoryPage implements OnInit {
  protected readonly store = inject(InventoryStore);

  // Cantidades que el usuario ha escrito pero todavía no guarda
  private readonly edits = signal<Record<number, number>>({});

  ngOnInit(): void {
    this.store.load();
  }

  protected quantityOf(item: InventoryItem): number {
    return this.edits()[item.productId] ?? item.quantity;
  }

  protected isDirty(item: InventoryItem): boolean {
    return this.quantityOf(item) !== item.quantity;
  }

  protected edit(item: InventoryItem, event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    this.edits.update((current) => ({ ...current, [item.productId]: Math.max(0, value || 0) }));
  }

  protected async save(item: InventoryItem): Promise<void> {
    const saved = await this.store.updateQuantity(item.productId, this.quantityOf(item));
    if (saved) {
      this.edits.update(({ [item.productId]: _, ...rest }) => rest);
    }
  }
}
