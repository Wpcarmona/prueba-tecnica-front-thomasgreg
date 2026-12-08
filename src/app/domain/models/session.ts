import { User } from './user';

export interface Credentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface Session {
  token: string;
  user: User;
}
