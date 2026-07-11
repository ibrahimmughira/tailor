import { ResolveFn } from '@angular/router';
import { IOrderEditHistory } from '../interfaces/IOrderEditHistory';
import { inject } from '@angular/core';
import { OrdersService } from '../services/orders.service';
import { OrderStore } from '../store/order.soter';
import { map } from 'rxjs';

export const orderChangedHistoryResolver: ResolveFn<IOrderEditHistory[]> = (route, state) => {
  //#region Injectors
  const ordersService = inject(OrdersService);
  const Id = route.queryParams['Id'];
  const orderStore = inject(OrderStore);
  //#endregion

  return ordersService.getHistory(1).pipe(
    map((result) => {
      const data = result.data as IOrderEditHistory[];
      orderStore.orderChangedHistory.set(data);
      return data;
    }),
  );
};
