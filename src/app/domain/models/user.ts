export type Role = 'ADMIN' | 'CUSTOMER';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  active: boolean;
}

export interface UserDraft {
  name: string;
  email: string;
  password: string;
  role: Role;
  active: boolean;
}
