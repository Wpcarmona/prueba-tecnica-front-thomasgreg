import { Component, input, linkedSignal, output } from '@angular/core';
import { form, FormField, min, required, submit } from '@angular/forms/signals';
import { Product, ProductDraft } from '../../../domain/models/product';
import { FieldError } from '../../shared/field-error';

// El precio puede estar vacío mientras se escribe, por eso acepta null
interface ProductFormModel {
  name: string;
  description: string;
  category: string;
  price: number | null;
  active: boolean;
}

function toFormModel(product: Product | null): ProductFormModel {
  if (!product) {
    return { name: '', description: '', category: '', price: null, active: true };
  }
  const { name, description, category, price, active } = product;
  return { name, description, category, price, active };
}

@Component({
  selector: 'app-product-form',
  imports: [FormField, FieldError],
  templateUrl: './product-form.html',
})
export class ProductForm {
  readonly product = input<Product | null>(null);
  readonly saved = output<ProductDraft>();
  readonly cancelled = output<void>();

  // Se reinicia solo cuando cambia el producto que se está editando
  private readonly model = linkedSignal(() => toFormModel(this.product()));

  protected readonly productForm = form(this.model, (path) => {
    required(path.name, { message: 'El nombre es obligatorio' });
    required(path.category, { message: 'La categoría es obligatoria' });
    required(path.price, { message: 'El precio es obligatorio' });
    min(path.price, 1, { message: 'El precio debe ser mayor a 0' });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    submit(this.productForm, async () => {
      const { price, ...rest } = this.model();
      this.saved.emit({ ...rest, price: price ?? 0 });
    });
  }
}
