import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { OrdersService } from '../services/orders.service';
import { OrderStore } from '../store/order.soter';
import {  map } from 'rxjs';

export const orderStatusesResolver: ResolveFn<string[]> = (route, state) => {
  const orderService = inject(OrdersService);
  const orderStore = inject(OrderStore);
  return orderService.getOrderStatuses().pipe(
    map((result) => {
      const Data = result.data as string[];
      orderStore.orderStatuses.set(Data);
      return Data;
    }),
  );
};
