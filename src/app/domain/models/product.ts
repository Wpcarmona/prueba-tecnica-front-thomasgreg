export interface Product {
  id: number;
  name: string;
  description: string;
  category: string;
  price: number;
  active: boolean;
}

export type ProductDraft = Omit<Product, 'id'>;

export interface ProductFilter {
  name?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  onlyActive?: boolean;
}
