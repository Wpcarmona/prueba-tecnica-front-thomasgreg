import { Injectable, inject } from '@angular/core';
import { User, UserDraft } from '../../domain/models/user';
import { UserRepository } from '../../domain/ports/user.repository';
import { ApiClient } from '../http/api-client';

@Injectable()
export class HttpUserRepository extends UserRepository {
  private readonly api = inject(ApiClient);

  findAll(): Promise<User[]> {
    return this.api.get<User[]>('/users');
  }

  create(draft: UserDraft): Promise<User> {
    return this.api.post<User>('/users', draft);
  }

  update(id: number, draft: UserDraft): Promise<User> {
    return this.api.put<User>(`/users/${id}`, draft);
  }

  delete(id: number): Promise<void> {
    return this.api.delete(`/users/${id}`);
  }
}
