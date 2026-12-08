import { Routes } from '@angular/router';
import { adminGuard, authGuard, guestGuard } from './presentation/guards/auth.guards';
import { Shell } from './presentation/layout/shell';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./presentation/pages/login/login-page').then((m) => m.LoginPage),
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./presentation/pages/register/register-page').then((m) => m.RegisterPage),
  },
  {
    path: '',
    component: Shell,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'products' },
      {
        path: 'products',
        loadComponent: () =>
          import('./presentation/pages/products/products-page').then((m) => m.ProductsPage),
      },
      {
        path: 'orders',
        loadComponent: () =>
          import('./presentation/pages/orders/orders-page').then((m) => m.OrdersPage),
      },
      {
        path: 'orders/new',
        loadComponent: () =>
          import('./presentation/pages/new-order/new-order-page').then((m) => m.NewOrderPage),
      },
      {
        path: 'inventory',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./presentation/pages/inventory/inventory-page').then((m) => m.InventoryPage),
      },
      {
        path: 'users',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./presentation/pages/users/users-page').then((m) => m.UsersPage),
      },
      {
        path: 'reports',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./presentation/pages/reports/reports-page').then((m) => m.ReportsPage),
      },
      {
        path: 'audit',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./presentation/pages/audit/audit-page').then((m) => m.AuditPage),
      },
      {
        path: 'settings',
        canActivate: [adminGuard],
        loadComponent: () =>
          import('./presentation/pages/settings/settings-page').then((m) => m.SettingsPage),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
