import { Injectable, computed, inject, signal } from '@angular/core';
import { Credentials, RegisterData, Session } from '../domain/models/session';
import { AuthRepository } from '../domain/ports/auth.repository';
import { SessionPersistence } from '../domain/ports/session-persistence';
import { BaseStore } from './base-store';

@Injectable({ providedIn: 'root' })
export class AuthStore extends BaseStore {
  private readonly repository = inject(AuthRepository);
  private readonly persistence = inject(SessionPersistence);

  private readonly session = signal<Session | null>(this.persistence.load());

  readonly user = computed(() => this.session()?.user ?? null);
  readonly isLoggedIn = computed(() => this.session() !== null);
  readonly isAdmin = computed(() => this.user()?.role === 'ADMIN');

  login(credentials: Credentials): Promise<boolean> {
    return this.run(async () => {
      const session = await this.repository.login(credentials);
      this.persistence.save(session);
      this.session.set(session);
    });
  }

  register(data: RegisterData): Promise<boolean> {
    return this.run(() => this.repository.register(data));
  }

  logout(): void {
    this.persistence.clear();
    this.session.set(null);
  }
}
