import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    title: 'Tailor | Admin',
    loadComponent: async () =>
      await import('@layouts/admin/admin-layout').then((e) => e.AdminLayoutComponent),
    loadChildren: async () =>
      await import('@features/order/order-routing-module').then((e) => e.OrderRoutingModule),
    canMatch: [authGuard],
  },
  {
    path: '',
    title: 'Tailor',
    loadComponent: async () =>
      await import('@layouts/auth-layout/auth-layout.component').then((e) => e.AuthLayoutComponent),
    loadChildren: async () =>
      await import('@features/auth/auth-routing-module').then((e) => e.AuthRoutingModule),
    // canMatch: [guestGuard],
  },
  {
    path: '',
    title: 'Tailor | Admin',
    loadComponent: async () =>
      await import('@layouts/admin/admin-layout').then((e) => e.AdminLayoutComponent),
    loadChildren: async () =>
      await import('@features/Inventory/inventory-routing-module').then(
        (e) => e.InventoryRoutingModule,
      ),
    canMatch: [authGuard],
    // data: { roles: [ROLES.BUYER] },
    // canMatch: [authGuard, roleGuard],
  },

  {
    title: '',
    path: 'Dashboard',
    loadChildren: () =>
      import('@features/Admin/admin-routing-module').then((m) => m.AdminRoutingModule),
    loadComponent: async () =>
      await import('@layouts/admin/admin-layout').then((e) => e.AdminLayoutComponent),
    canMatch: [authGuard],
  },
];
