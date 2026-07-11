import { inject, input, signal } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { OrdersService } from '../services/orders.service';
import { IOrder } from '../interfaces/IOrder';
import { EMPTY, map, of } from 'rxjs';
import { OrderStore } from '../store/order.soter';
import { IOrderDetails } from '../interfaces/IOrderDetails';

// export const orderByIdResolver: ResolveFn<IOrderDetails> = (route, state) => {
//   //#region Injectors
//   const ordersService = inject(OrdersService);
//   const Id = route.queryParams['Id'];
//   const Order = signal<IOrderDetails>({} as IOrderDetails);
//   const orderStore = inject(OrderStore);
//   //#endregion

//   setInterval(() => {
//     ordersService.getOrderById(Id).subscribe((result) => {
//       const Data = result.data as IOrderDetails;
//       orderStore.Order.set(Data);
//     });
//   }, 2000);

//   return Order();
// };

export const orderByIdResolver: ResolveFn<IOrderDetails> = (route, state) => {
  //#region Injectors
  const ordersService = inject(OrdersService);
  const Id = route.queryParams['Id'];
  const Order = signal<IOrderDetails>({} as IOrderDetails);
  const orderStore = inject(OrderStore);
  //#endregion

  return ordersService.getOrderById(Id).pipe(
    map((result) => {
      const data = result.data as IOrderDetails;
      orderStore.Order.set(data);
      return data;
    }),
  );
};
