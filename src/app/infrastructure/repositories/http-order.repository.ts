import { Injectable, inject } from '@angular/core';
import { NewOrderLine, Order } from '../../domain/models/order';
import { OrderRepository } from '../../domain/ports/order.repository';
import { ApiClient } from '../http/api-client';

@Injectable()
export class HttpOrderRepository extends OrderRepository {
  private readonly api = inject(ApiClient);

  findAll(): Promise<Order[]> {
    return this.api.get<Order[]>('/orders');
  }

  create(lines: NewOrderLine[]): Promise<Order> {
    return this.api.post<Order>('/orders', { items: lines });
  }

  createRandom(): Promise<Order> {
    return this.api.post<Order>('/orders/random');
  }
}
