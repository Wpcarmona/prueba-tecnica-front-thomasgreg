import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { AuthStore } from '../../../application/auth.store';
import { ProductStore } from '../../../application/product.store';
import { Product, ProductDraft } from '../../../domain/models/product';
import { Alert } from '../../shared/alert';
import { ProductForm } from './product-form';

@Component({
  selector: 'app-products-page',
  imports: [FormField, CurrencyPipe, Alert, ProductForm],
  templateUrl: './products-page.html',
})
export class ProductsPage implements OnInit {
  protected readonly store = inject(ProductStore);
  protected readonly auth = inject(AuthStore);

  // Filtros de búsqueda
  private readonly filters = signal({
    name: '',
    category: '',
    minPrice: null as number | null,
    maxPrice: null as number | null,
    onlyActive: false,
  });
  protected readonly filterForm = form(this.filters);

  // Formulario de crear / editar
  protected readonly formOpen = signal(false);
  protected readonly selected = signal<Product | null>(null);

  ngOnInit(): void {
    this.store.search();
  }

  protected search(event: Event): void {
    event.preventDefault();
    const { name, category, minPrice, maxPrice, onlyActive } = this.filters();
    this.store.search({
      name,
      category,
      minPrice: minPrice ?? undefined,
      maxPrice: maxPrice ?? undefined,
      onlyActive: onlyActive || undefined,
    });
  }

  protected clearFilters(): void {
    this.filters.set({ name: '', category: '', minPrice: null, maxPrice: null, onlyActive: false });
    this.store.search();
  }

  protected openForm(product: Product | null): void {
    this.selected.set(product);
    this.formOpen.set(true);
  }

  protected closeForm(): void {
    this.formOpen.set(false);
    this.selected.set(null);
  }

  protected async save(draft: ProductDraft): Promise<void> {
    const saved = await this.store.save(draft, this.selected()?.id);
    if (saved) {
      this.closeForm();
    }
  }

  protected remove(product: Product): void {
    if (confirm(`¿Eliminar "${product.name}"?`)) {
      this.store.remove(product.id);
    }
  }
}
