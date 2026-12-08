import { Product } from '../models/product';
import { FrequentCustomer, TopSellingProduct } from '../models/report';

export abstract class ReportRepository {
  abstract activeProducts(): Promise<Product[]>;
  abstract topSellingProducts(): Promise<TopSellingProduct[]>;
  abstract frequentCustomers(): Promise<FrequentCustomer[]>;
}
