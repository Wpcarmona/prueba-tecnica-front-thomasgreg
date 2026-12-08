import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';
import { ApiError } from '../../domain/errors';
import { API_URL } from './api-url';

type Params = Record<string, string | number | boolean | undefined>;

// Envuelve HttpClient para trabajar con promesas y errores propios del dominio
@Injectable({ providedIn: 'root' })
export class ApiClient {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = inject(API_URL);

  get<T>(path: string, params: Params = {}): Promise<T> {
    return this.send(this.http.get<T>(this.url(path), { params: this.cleanParams(params) }));
  }

  post<T>(path: string, body: unknown = {}): Promise<T> {
    return this.send(this.http.post<T>(this.url(path), body));
  }

  put<T>(path: string, body: unknown): Promise<T> {
    return this.send(this.http.put<T>(this.url(path), body));
  }

  delete(path: string): Promise<void> {
    return this.send(this.http.delete<void>(this.url(path)));
  }

  private url(path: string): string {
    return `${this.baseUrl}${path}`;
  }

  // Los filtros vacíos no deben viajar en la URL
  private cleanParams(params: Params): Record<string, string | number | boolean> {
    const clean: Record<string, string | number | boolean> = {};
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== '') {
        clean[key] = value;
      }
    }
    return clean;
  }

  private async send<T>(request: Observable<T>): Promise<T> {
    try {
      return await firstValueFrom(request);
    } catch (error) {
      throw this.toApiError(error);
    }
  }

  private toApiError(error: unknown): ApiError {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return new ApiError('No se pudo conectar con el servidor', 0);
      }
      const message = error.error?.message ?? 'Ocurrió un error inesperado';
      return new ApiError(message, error.status);
    }
    return new ApiError('Ocurrió un error inesperado', -1);
  }
}
