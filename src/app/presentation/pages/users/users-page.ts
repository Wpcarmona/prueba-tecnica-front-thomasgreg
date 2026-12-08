import { Component, OnInit, inject, signal } from '@angular/core';
import { AuthStore } from '../../../application/auth.store';
import { UserStore } from '../../../application/user.store';
import { User, UserDraft } from '../../../domain/models/user';
import { Alert } from '../../shared/alert';
import { UserForm } from './user-form';

@Component({
  selector: 'app-users-page',
  imports: [Alert, UserForm],
  templateUrl: './users-page.html',
})
export class UsersPage implements OnInit {
  protected readonly store = inject(UserStore);
  private readonly auth = inject(AuthStore);

  protected readonly formOpen = signal(false);
  protected readonly selected = signal<User | null>(null);

  ngOnInit(): void {
    this.store.load();
  }

  protected openForm(user: User | null): void {
    this.selected.set(user);
    this.formOpen.set(true);
  }

  protected closeForm(): void {
    this.formOpen.set(false);
    this.selected.set(null);
  }

  protected async save(draft: UserDraft): Promise<void> {
    const saved = await this.store.save(draft, this.selected()?.id);
    if (saved) {
      this.closeForm();
    }
  }

  protected isCurrentUser(user: User): boolean {
    return user.id === this.auth.user()?.id;
  }

  protected remove(user: User): void {
    if (confirm(`¿Eliminar a ${user.name}?`)) {
      this.store.remove(user.id);
    }
  }
}
