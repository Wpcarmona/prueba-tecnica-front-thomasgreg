import { Injectable, inject, signal } from '@angular/core';
import { User, UserDraft } from '../domain/models/user';
import { UserRepository } from '../domain/ports/user.repository';
import { BaseStore } from './base-store';

@Injectable({ providedIn: 'root' })
export class UserStore extends BaseStore {
  private readonly repository = inject(UserRepository);

  readonly users = signal<User[]>([]);

  load(): Promise<boolean> {
    return this.run(async () => this.users.set(await this.repository.findAll()));
  }

  async save(draft: UserDraft, id?: number): Promise<boolean> {
    const saved = await this.run(async () => {
      if (id === undefined) {
        await this.repository.create(draft);
      } else {
        await this.repository.update(id, draft);
      }
    });
    if (saved) {
      await this.load();
    }
    return saved;
  }

  async remove(id: number): Promise<void> {
    const removed = await this.run(() => this.repository.delete(id));
    if (removed) {
      await this.load();
    }
  }
}
