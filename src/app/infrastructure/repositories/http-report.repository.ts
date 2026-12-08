import { Injectable, inject } from '@angular/core';
import { Product } from '../../domain/models/product';
import { FrequentCustomer, TopSellingProduct } from '../../domain/models/report';
import { ReportRepository } from '../../domain/ports/report.repository';
import { ApiClient } from '../http/api-client';

@Injectable()
export class HttpReportRepository extends ReportRepository {
  private readonly api = inject(ApiClient);

  activeProducts(): Promise<Product[]> {
    return this.api.get<Product[]>('/reports/active-products');
  }

  topSellingProducts(): Promise<TopSellingProduct[]> {
    return this.api.get<TopSellingProduct[]>('/reports/top-selling-products');
  }

  frequentCustomers(): Promise<FrequentCustomer[]> {
    return this.api.get<FrequentCustomer[]>('/reports/frequent-customers');
  }
}
