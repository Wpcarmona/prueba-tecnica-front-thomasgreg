import { Component, inject, signal } from '@angular/core';
import { email, form, FormField, minLength, required, submit } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../../application/auth.store';
import { Alert } from '../../shared/alert';
import { FieldError } from '../../shared/field-error';

@Component({
  selector: 'app-register-page',
  imports: [FormField, FieldError, Alert, RouterLink],
  templateUrl: './register-page.html',
})
export class RegisterPage {
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthStore);

  private readonly model = signal({ name: '', email: '', password: '' });

  protected readonly registerForm = form(this.model, (path) => {
    required(path.name, { message: 'Ingresa tu nombre' });
    required(path.email, { message: 'Ingresa tu correo' });
    email(path.email, { message: 'El correo no es válido' });
    required(path.password, { message: 'Ingresa una contraseña' });
    minLength(path.password, 6, { message: 'Debe tener al menos 6 caracteres' });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    submit(this.registerForm, async () => {
      const ok = await this.auth.register(this.model());
      if (ok) {
        this.router.navigate(['/login'], { queryParams: { registered: true } });
      }
    });
  }
}
