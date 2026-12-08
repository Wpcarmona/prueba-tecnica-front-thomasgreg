import { Injectable, inject } from '@angular/core';
import { Product, ProductDraft, ProductFilter } from '../../domain/models/product';
import { ProductRepository } from '../../domain/ports/product.repository';
import { ApiClient } from '../http/api-client';

@Injectable()
export class HttpProductRepository extends ProductRepository {
  private readonly api = inject(ApiClient);

  search(filter: ProductFilter): Promise<Product[]> {
    return this.api.get<Product[]>('/products', { ...filter });
  }

  create(draft: ProductDraft): Promise<Product> {
    return this.api.post<Product>('/products', draft);
  }

  update(id: number, draft: ProductDraft): Promise<Product> {
    return this.api.put<Product>(`/products/${id}`, draft);
  }

  delete(id: number): Promise<void> {
    return this.api.delete(`/products/${id}`);
  }
}
