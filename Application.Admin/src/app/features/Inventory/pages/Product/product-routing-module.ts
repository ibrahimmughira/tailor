import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@features/Inventory/pages/Product/product-list/product-list.component').then(
        (m) => m.ProductListComponent,
      ),
  },
  {
    path: 'create',
    loadComponent: () =>
      import('@features/Inventory/pages/Product/product-form/product-form.component').then(
        (m) => m.ProductFormComponent,
      ),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('@features/Inventory/pages/Product/product-form/product-form.component').then(
        (m) => m.ProductFormComponent,
      ),
    resolve: {
      product: () =>
        import('@features/Inventory/resolvers/product.resolver').then((m) => m.productResolver),
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductRoutingModule {}
