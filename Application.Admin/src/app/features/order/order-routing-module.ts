import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { orderByIdResolver } from './resolvers/order-by-id.resolver';
import { orderStatusesResolver } from './resolvers/order-statuses.resolver';
import { orderChangedHistoryResolver } from './resolvers/order-changed-history.resolver';

const routes: Routes = [
  {
    path: 'orders',
    loadComponent: async () =>
      await import('@features/order/pages/index/index.component').then((e) => e.IndexComponent),
  },
  {
    path: 'orders/:Id',
    loadComponent: async () =>
      await import('@features/order/pages/details/details.component').then(
        (e) => e.DetailsComponent,
      ),
    resolve: { Order: orderByIdResolver, OrderStatuses: orderStatusesResolver ,History:orderChangedHistoryResolver},
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrderRoutingModule {}
