import { Component, inject, input, signal } from '@angular/core';
import { email, form, FormField, required, submit } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { AuthStore } from '../../../application/auth.store';
import { Alert } from '../../shared/alert';
import { FieldError } from '../../shared/field-error';

@Component({
  selector: 'app-login-page',
  imports: [FormField, FieldError, Alert, RouterLink],
  templateUrl: './login-page.html',
})
export class LoginPage {
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthStore);

  // Llega como query param (?registered=true) gracias a withComponentInputBinding
  readonly registered = input<string>();

  private readonly model = signal({ email: '', password: '' });

  protected readonly loginForm = form(this.model, (path) => {
    required(path.email, { message: 'Ingresa tu correo' });
    email(path.email, { message: 'El correo no es válido' });
    required(path.password, { message: 'Ingresa tu contraseña' });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    submit(this.loginForm, async () => {
      const ok = await this.auth.login(this.model());
      if (ok) {
        this.router.navigateByUrl('/');
      }
    });
  }
}
