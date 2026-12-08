import { Product, ProductDraft, ProductFilter } from '../models/product';

export abstract class ProductRepository {
  abstract search(filter: ProductFilter): Promise<Product[]>;
  abstract create(draft: ProductDraft): Promise<Product>;
  abstract update(id: number, draft: ProductDraft): Promise<Product>;
  abstract delete(id: number): Promise<void>;
}
