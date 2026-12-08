import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { SessionPersistence } from '../../domain/ports/session-persistence';

// Agrega el token a cada petición cuando hay sesión iniciada
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const session = inject(SessionPersistence).load();
  if (!session) {
    return next(req);
  }
  const withToken = req.clone({ setHeaders: { Authorization: `Bearer ${session.token}` } });
  return next(withToken);
};
