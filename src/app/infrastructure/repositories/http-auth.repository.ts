import { Injectable, inject } from '@angular/core';
import { Credentials, RegisterData, Session } from '../../domain/models/session';
import { AuthRepository } from '../../domain/ports/auth.repository';
import { ApiClient } from '../http/api-client';

@Injectable()
export class HttpAuthRepository extends AuthRepository {
  private readonly api = inject(ApiClient);

  login(credentials: Credentials): Promise<Session> {
    return this.api.post<Session>('/auth/login', credentials);
  }

  register(data: RegisterData): Promise<void> {
    return this.api.post<void>('/auth/register', data);
  }
}
