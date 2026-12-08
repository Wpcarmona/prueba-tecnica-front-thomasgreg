import { Component, input } from '@angular/core';

@Component({
  selector: 'app-alert',
  template: `
    @if (message()) {
      <div class="mb-4 rounded-md border px-4 py-3 text-sm" [class]="styles[type()]">
        {{ message() }}
      </div>
    }
  `,
})
export class Alert {
  readonly message = input<string | null>(null);
  readonly type = input<'error' | 'success'>('error');

  protected readonly styles = {
    error: 'border-red-200 bg-red-50 text-red-700',
    success: 'border-green-200 bg-green-50 text-green-700',
  };
}
