import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { componentResolver } from './resolvers/component.resolver';
import { categoriesResolver } from './resolvers/categories.resolver';

const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@features/Inventory/pages/index/index.component').then((m) => m.IndexComponent),
  },
  {
    path: 'components',
    loadComponent: () =>
      import('@features/Inventory/pages/Component/component-list/component-list.component').then(
        (m) => m.ComponentListComponent,
      ),
  },
  {
    path: 'components/create',
    loadComponent: () =>
      import('@features/Inventory/pages/Component/create/create.component').then(
        (m) => m.CreateComponent,
      ),
    resolve: {
      categories: categoriesResolver,
    },
  },
  {
    path: 'components/:id',
    loadComponent: () =>
      import('@features/Inventory/pages/Component/edit/edit.component').then(
        (m) => m.EditComponent,
      ),
    resolve: {
      component: componentResolver,
      categories: categoriesResolver,
    },
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('@features/Inventory/pages/category-list/category-list.component').then(
        (m) => m.CategoryListComponent,
      ),
  },
  {
    path: 'categories/create',
    loadComponent: () =>
      import('@features/Inventory/components/category-form/category-form-create/category-form-create.component').then(
        (m) => m.CategoryFormCreateComponent,
      ),
  },
  {
    path: 'garmentMeasurement',
    loadComponent: () =>
      import('@features/Inventory/pages/Garment/garment-measurement/garment-measurement.component').then(
        (m) => m.GarmentMeasurementComponent,
      ),
    resolve: {
      categories: categoriesResolver,
    },
  },
  {
    path: 'garmentAttributes',
    loadComponent: () =>
      import('@features/Inventory/pages/Garment/garment-attributes/garment-attributes.component').then(
        (m) => m.GarmentAttributesComponent,
      ),
    resolve: {
      component: componentResolver,
      categories: categoriesResolver,
    },
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InventoryRoutingModule {}
