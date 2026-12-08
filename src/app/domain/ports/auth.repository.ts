import { Credentials, RegisterData, Session } from '../models/session';

export abstract class AuthRepository {
  abstract login(credentials: Credentials): Promise<Session>;
  abstract register(data: RegisterData): Promise<void>;
}
