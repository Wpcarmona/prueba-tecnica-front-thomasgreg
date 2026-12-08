import { Component, OnInit, inject, signal } from '@angular/core';
import { form, FormField, required, submit, validate } from '@angular/forms/signals';
import { SettingsStore } from '../../../application/settings.store';
import { Alert } from '../../shared/alert';
import { FieldError } from '../../shared/field-error';

@Component({
  selector: 'app-settings-page',
  imports: [FormField, FieldError, Alert],
  templateUrl: './settings-page.html',
})
export class SettingsPage implements OnInit {
  protected readonly store = inject(SettingsStore);
  protected readonly saved = signal(false);

  private readonly model = signal({ startsAt: '', endsAt: '' });

  protected readonly windowForm = form(this.model, (path) => {
    required(path.startsAt, { message: 'Indica cuándo empieza' });
    required(path.endsAt, { message: 'Indica cuándo termina' });
    validate(path.endsAt, ({ value, valueOf }) => {
      const startsAt = valueOf(path.startsAt);
      if (value() && startsAt && value() <= startsAt) {
        return { kind: 'range', message: 'Debe ser posterior al inicio' };
      }
      return undefined;
    });
  });

  async ngOnInit(): Promise<void> {
    await this.store.load();
    const current = this.store.discountWindow();
    if (current) {
      this.model.set(current);
    }
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.saved.set(false);
    submit(this.windowForm, async () => {
      this.saved.set(await this.store.save(this.model()));
    });
  }
}
