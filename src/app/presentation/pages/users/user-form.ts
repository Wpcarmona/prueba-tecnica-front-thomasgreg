import { Component, input, linkedSignal, output } from '@angular/core';
import { email, form, FormField, minLength, required, submit } from '@angular/forms/signals';
import { Role, User, UserDraft } from '../../../domain/models/user';
import { FieldError } from '../../shared/field-error';

function toFormModel(user: User | null): UserDraft {
  if (!user) {
    return { name: '', email: '', password: '', role: 'CUSTOMER', active: true };
  }
  return { name: user.name, email: user.email, password: '', role: user.role, active: user.active };
}

@Component({
  selector: 'app-user-form',
  imports: [FormField, FieldError],
  templateUrl: './user-form.html',
})
export class UserForm {
  readonly user = input<User | null>(null);
  readonly saved = output<UserDraft>();
  readonly cancelled = output<void>();

  protected readonly roles: { value: Role; label: string }[] = [
    { value: 'CUSTOMER', label: 'Cliente' },
    { value: 'ADMIN', label: 'Administrador' },
  ];

  private readonly model = linkedSignal(() => toFormModel(this.user()));

  protected readonly userForm = form(this.model, (path) => {
    required(path.name, { message: 'El nombre es obligatorio' });
    required(path.email, { message: 'El correo es obligatorio' });
    email(path.email, { message: 'El correo no es válido' });
    // Al editar, dejar la contraseña vacía significa conservar la actual
    required(path.password, { when: () => !this.user(), message: 'La contraseña es obligatoria' });
    minLength(path.password, 6, {
      when: ({ value }) => value() !== '',
      message: 'Debe tener al menos 6 caracteres',
    });
  });

  protected onSubmit(event: Event): void {
    event.preventDefault();
    submit(this.userForm, async () => {
      this.saved.emit(this.model());
    });
  }
}
