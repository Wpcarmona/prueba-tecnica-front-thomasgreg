import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthStore } from '../../application/auth.store';

interface NavLink {
  label: string;
  path: string;
  adminOnly: boolean;
}

const NAV_LINKS: NavLink[] = [
  { label: 'Productos', path: '/products', adminOnly: false },
  { label: 'Pedidos', path: '/orders', adminOnly: false },
  { label: 'Inventario', path: '/inventory', adminOnly: true },
  { label: 'Usuarios', path: '/users', adminOnly: true },
  { label: 'Reportes', path: '/reports', adminOnly: true },
  { label: 'Auditoría', path: '/audit', adminOnly: true },
  { label: 'Descuentos', path: '/settings', adminOnly: true },
];

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell.html',
})
export class Shell {
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthStore);

  protected readonly links = computed(() =>
    NAV_LINKS.filter((link) => !link.adminOnly || this.auth.isAdmin()),
  );

  protected logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
