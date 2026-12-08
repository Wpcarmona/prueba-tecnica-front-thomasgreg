import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, LOCALE_ID, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { sessionExpiredInterceptor } from './application/session-expired.interceptor';
import { authInterceptor } from './infrastructure/http/auth.interceptor';
import { infrastructureProviders } from './infrastructure/providers';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor, sessionExpiredInterceptor])),
    { provide: LOCALE_ID, useValue: 'es-CO' },
    ...infrastructureProviders,
  ],
};
