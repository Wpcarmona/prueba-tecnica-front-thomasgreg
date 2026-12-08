import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { OrderStore } from '../../../application/order.store';
import { ProductStore } from '../../../application/product.store';
import { Product } from '../../../domain/models/product';
import { NewOrderPage } from './new-order-page';

const products: Product[] = [
  { id: 1, name: 'Laptop', description: '', category: 'Tech', price: 3000, active: true },
  { id: 2, name: 'Mouse', description: '', category: 'Tech', price: 50, active: true },
];

describe('NewOrderPage', () => {
  function createPage() {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: ProductStore, useValue: { products: () => products, search: vi.fn(), loading: () => false, error: () => null } },
        { provide: OrderStore, useValue: { loading: () => false, error: () => null, create: vi.fn(), createRandom: vi.fn() } },
      ],
    });
    return TestBed.createComponent(NewOrderPage).componentInstance as unknown as {
      lines: () => { productId: number; quantity: number }[];
      subtotal: () => number;
      setQuantity: (id: number, event: Event) => void;
    };
  }

  const typed = (value: string) => ({ target: { value } }) as unknown as Event;

  it('has no lines and a zero subtotal at the start', () => {
    const page = createPage();
    expect(page.lines()).toEqual([]);
    expect(page.subtotal()).toBe(0);
  });

  it('calculates the subtotal from the chosen quantities', () => {
    const page = createPage();
    page.setQuantity(1, typed('2'));
    page.setQuantity(2, typed('3'));

    expect(page.lines()).toHaveLength(2);
    expect(page.subtotal()).toBe(2 * 3000 + 3 * 50);
  });

  it('ignores products with quantity zero and negative values', () => {
    const page = createPage();
    page.setQuantity(1, typed('0'));
    page.setQuantity(2, typed('-4'));

    expect(page.lines()).toEqual([]);
  });
});
