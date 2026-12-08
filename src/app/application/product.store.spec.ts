import { TestBed } from '@angular/core/testing';
import { Product } from '../domain/models/product';
import { ProductRepository } from '../domain/ports/product.repository';
import { ProductStore } from './product.store';

const laptop: Product = { id: 1, name: 'Laptop', description: '', category: 'Tech', price: 3000, active: true };
const mouse: Product = { id: 2, name: 'Mouse', description: '', category: 'Tech', price: 50, active: false };

describe('ProductStore', () => {
  let store: ProductStore;
  let repository: Record<'search' | 'create' | 'update' | 'delete', ReturnType<typeof vi.fn>>;

  beforeEach(() => {
    repository = {
      search: vi.fn().mockResolvedValue([laptop, mouse]),
      create: vi.fn().mockResolvedValue(laptop),
      update: vi.fn().mockResolvedValue(laptop),
      delete: vi.fn().mockResolvedValue(undefined),
    };
    TestBed.configureTestingModule({
      providers: [{ provide: ProductRepository, useValue: repository }],
    });
    store = TestBed.inject(ProductStore);
  });

  it('loads products and counts the active ones', async () => {
    await store.search();
    expect(store.products()).toHaveLength(2);
    expect(store.activeCount()).toBe(1);
  });

  it('creates when there is no id and reloads with the last filter', async () => {
    await store.search({ name: 'lap' });
    await store.save({ name: 'Nuevo', description: '', category: 'Tech', price: 10, active: true });

    expect(repository.create).toHaveBeenCalledOnce();
    expect(repository.update).not.toHaveBeenCalled();
    expect(repository.search).toHaveBeenLastCalledWith({ name: 'lap' });
  });

  it('updates when an id is given', async () => {
    await store.save({ name: 'Laptop', description: '', category: 'Tech', price: 10, active: true }, 1);
    expect(repository.update).toHaveBeenCalledWith(1, expect.objectContaining({ name: 'Laptop' }));
  });

  it('does not reload if saving fails', async () => {
    repository.create.mockRejectedValue(new Error('Nombre repetido'));

    const ok = await store.save({ name: 'X', description: '', category: 'Tech', price: 10, active: true });

    expect(ok).toBe(false);
    expect(store.error()).toBe('Nombre repetido');
    expect(repository.search).not.toHaveBeenCalled();
  });

  it('removes a product and reloads the list', async () => {
    await store.remove(1);
    expect(repository.delete).toHaveBeenCalledWith(1);
    expect(repository.search).toHaveBeenCalled();
  });
});
