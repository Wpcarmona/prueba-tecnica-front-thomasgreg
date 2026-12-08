import { Component, computed, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';

@Component({
  selector: 'app-field-error',
  template: `
    @if (state().touched() && state().invalid()) {
      <p class="mt-1 text-xs text-red-600">{{ state().errors()[0]?.message }}</p>
    }
  `,
})
export class FieldError {
  readonly field = input.required<FieldTree<unknown>>();

  protected readonly state = computed(() => this.field()());
}
