import { signal } from '@angular/core';

// Estado de carga y error que comparten todos los stores
export abstract class BaseStore {
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  // Ejecuta la acción y devuelve true si salió bien
  protected async run(action: () => Promise<void>): Promise<boolean> {
    this.loading.set(true);
    this.error.set(null);
    try {
      await action();
      return true;
    } catch (error) {
      this.error.set(error instanceof Error ? error.message : 'Ocurrió un error inesperado');
      return false;
    } finally {
      this.loading.set(false);
    }
  }
}
