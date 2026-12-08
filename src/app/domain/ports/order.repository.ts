import { NewOrderLine, Order } from '../models/order';

export abstract class OrderRepository {
  abstract findAll(): Promise<Order[]>;
  abstract create(lines: NewOrderLine[]): Promise<Order>;
  abstract createRandom(): Promise<Order>;
}
