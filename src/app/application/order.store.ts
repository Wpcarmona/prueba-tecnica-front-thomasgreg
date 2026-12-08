import { Injectable, computed, inject, signal } from '@angular/core';
import { NewOrderLine, Order } from '../domain/models/order';
import { OrderRepository } from '../domain/ports/order.repository';
import { BaseStore } from './base-store';

@Injectable({ providedIn: 'root' })
export class OrderStore extends BaseStore {
  private readonly repository = inject(OrderRepository);

  readonly orders = signal<Order[]>([]);
  readonly totalSold = computed(() => this.orders().reduce((sum, order) => sum + order.total, 0));

  load(): Promise<boolean> {
    return this.run(async () => this.orders.set(await this.repository.findAll()));
  }

  create(lines: NewOrderLine[]): Promise<boolean> {
    return this.run(async () => {
      await this.repository.create(lines);
    });
  }

  createRandom(): Promise<boolean> {
    return this.run(async () => {
      await this.repository.createRandom();
    });
  }
}
