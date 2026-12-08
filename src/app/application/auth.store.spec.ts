import { TestBed } from '@angular/core/testing';
import { Session } from '../domain/models/session';
import { AuthRepository } from '../domain/ports/auth.repository';
import { SessionPersistence } from '../domain/ports/session-persistence';
import { ApiError } from '../domain/errors';
import { AuthStore } from './auth.store';

const adminSession: Session = {
  token: 'abc',
  user: { id: 1, name: 'Ana', email: 'ana@test.com', role: 'ADMIN', active: true },
};

describe('AuthStore', () => {
  let saved: Session | null;
  let repository: { login: ReturnType<typeof vi.fn>; register: ReturnType<typeof vi.fn> };

  function createStore(initial: Session | null = null): AuthStore {
    saved = initial;
    repository = { login: vi.fn(), register: vi.fn() };

    TestBed.configureTestingModule({
      providers: [
        { provide: AuthRepository, useValue: repository },
        {
          provide: SessionPersistence,
          useValue: {
            load: () => saved,
            save: (s: Session) => (saved = s),
            clear: () => (saved = null),
          },
        },
      ],
    });
    return TestBed.inject(AuthStore);
  }

  it('starts logged out when there is no saved session', () => {
    const store = createStore();
    expect(store.isLoggedIn()).toBe(false);
    expect(store.isAdmin()).toBe(false);
  });

  it('restores the saved session', () => {
    const store = createStore(adminSession);
    expect(store.isLoggedIn()).toBe(true);
    expect(store.user()?.name).toBe('Ana');
  });

  it('logs in and persists the session', async () => {
    const store = createStore();
    repository.login.mockResolvedValue(adminSession);

    const ok = await store.login({ email: 'ana@test.com', password: '123456' });

    expect(ok).toBe(true);
    expect(store.isAdmin()).toBe(true);
    expect(saved).toEqual(adminSession);
  });

  it('keeps the error message when login fails', async () => {
    const store = createStore();
    repository.login.mockRejectedValue(new ApiError('Credenciales inválidas', 401));

    const ok = await store.login({ email: 'x@test.com', password: 'mala' });

    expect(ok).toBe(false);
    expect(store.isLoggedIn()).toBe(false);
    expect(store.error()).toBe('Credenciales inválidas');
    expect(store.loading()).toBe(false);
  });

  it('clears the session on logout', () => {
    const store = createStore(adminSession);
    store.logout();
    expect(store.isLoggedIn()).toBe(false);
    expect(saved).toBeNull();
  });
});
