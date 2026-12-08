import { User, UserDraft } from '../models/user';

export abstract class UserRepository {
  abstract findAll(): Promise<User[]>;
  abstract create(draft: UserDraft): Promise<User>;
  abstract update(id: number, draft: UserDraft): Promise<User>;
  abstract delete(id: number): Promise<void>;
}
