import { Injectable, computed, inject, signal } from '@angular/core';
import { Product, ProductDraft, ProductFilter } from '../domain/models/product';
import { ProductRepository } from '../domain/ports/product.repository';
import { BaseStore } from './base-store';

@Injectable({ providedIn: 'root' })
export class ProductStore extends BaseStore {
  private readonly repository = inject(ProductRepository);
  private lastFilter: ProductFilter = {};

  readonly products = signal<Product[]>([]);
  readonly activeCount = computed(() => this.products().filter((p) => p.active).length);

  search(filter: ProductFilter = {}): Promise<boolean> {
    this.lastFilter = filter;
    return this.run(async () => this.products.set(await this.repository.search(filter)));
  }

  async save(draft: ProductDraft, id?: number): Promise<boolean> {
    const saved = await this.run(async () => {
      if (id === undefined) {
        await this.repository.create(draft);
      } else {
        await this.repository.update(id, draft);
      }
    });
    if (saved) {
      await this.search(this.lastFilter);
    }
    return saved;
  }

  async remove(id: number): Promise<void> {
    const removed = await this.run(() => this.repository.delete(id));
    if (removed) {
      await this.search(this.lastFilter);
    }
  }
}
