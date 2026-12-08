import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ApiError } from '../../domain/errors';
import { ApiClient } from './api-client';

describe('ApiClient', () => {
  let api: ApiClient;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(ApiClient);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('sends only the filters that have a value', async () => {
    const result = api.get('/products', { name: 'lap', category: '', minPrice: undefined });

    const request = http.expectOne((r) => r.url === '/api/products');
    expect(request.request.params.keys()).toEqual(['name']);
    request.flush([]);

    await expect(result).resolves.toEqual([]);
  });

  it('turns server errors into ApiError with the server message', async () => {
    const result = api.post('/auth/login', {});

    http.expectOne('/api/auth/login').flush({ message: 'Credenciales inválidas' }, { status: 401, statusText: 'Unauthorized' });

    await expect(result).rejects.toEqual(expect.any(ApiError));
    await expect(result).rejects.toMatchObject({ message: 'Credenciales inválidas', status: 401 });
  });

  it('explains when the server cannot be reached', async () => {
    const result = api.get('/products');

    http.expectOne('/api/products').error(new ProgressEvent('error'));

    await expect(result).rejects.toMatchObject({ message: 'No se pudo conectar con el servidor' });
  });
});
