import { Injectable, inject, signal } from '@angular/core';
import { Product } from '../domain/models/product';
import { FrequentCustomer, TopSellingProduct } from '../domain/models/report';
import { ReportRepository } from '../domain/ports/report.repository';
import { BaseStore } from './base-store';

@Injectable({ providedIn: 'root' })
export class ReportStore extends BaseStore {
  private readonly repository = inject(ReportRepository);

  readonly activeProducts = signal<Product[]>([]);
  readonly topSelling = signal<TopSellingProduct[]>([]);
  readonly frequentCustomers = signal<FrequentCustomer[]>([]);

  loadAll(): Promise<boolean> {
    return this.run(async () => {
      const [active, top, customers] = await Promise.all([
        this.repository.activeProducts(),
        this.repository.topSellingProducts(),
        this.repository.frequentCustomers(),
      ]);
      this.activeProducts.set(active);
      this.topSelling.set(top);
      this.frequentCustomers.set(customers);
    });
  }
}
