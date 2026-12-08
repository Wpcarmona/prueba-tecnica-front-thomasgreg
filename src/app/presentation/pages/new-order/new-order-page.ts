import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { OrderStore } from '../../../application/order.store';
import { ProductStore } from '../../../application/product.store';
import { NewOrderLine } from '../../../domain/models/order';
import { Alert } from '../../shared/alert';

@Component({
  selector: 'app-new-order-page',
  imports: [CurrencyPipe, RouterLink, Alert],
  templateUrl: './new-order-page.html',
})
export class NewOrderPage implements OnInit {
  private readonly router = inject(Router);
  protected readonly products = inject(ProductStore);
  protected readonly orders = inject(OrderStore);

  // Cantidad elegida por producto: { idProducto: cantidad }
  protected readonly quantities = signal<Record<number, number>>({});

  protected readonly lines = computed<NewOrderLine[]>(() =>
    Object.entries(this.quantities())
      .map(([productId, quantity]) => ({ productId: Number(productId), quantity }))
      .filter((line) => line.quantity > 0),
  );

  // Estimado sin descuentos, los descuentos los calcula el servidor al registrar
  protected readonly subtotal = computed(() =>
    this.lines().reduce((sum, line) => {
      const product = this.products.products().find((p) => p.id === line.productId);
      return sum + (product?.price ?? 0) * line.quantity;
    }, 0),
  );

  ngOnInit(): void {
    this.products.search({ onlyActive: true });
  }

  protected quantityOf(productId: number): number {
    return this.quantities()[productId] ?? 0;
  }

  protected setQuantity(productId: number, event: Event): void {
    const value = Number((event.target as HTMLInputElement).value);
    const quantity = Math.max(0, Math.floor(value) || 0);
    this.quantities.update((current) => ({ ...current, [productId]: quantity }));
  }

  protected async createOrder(): Promise<void> {
    if (await this.orders.create(this.lines())) {
      this.router.navigate(['/orders']);
    }
  }

  protected async createRandomOrder(): Promise<void> {
    if (await this.orders.createRandom()) {
      this.router.navigate(['/orders']);
    }
  }
}
