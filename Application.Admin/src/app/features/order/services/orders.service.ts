import { Observable } from 'rxjs';
import { inject, Injectable, input, signal } from '@angular/core';
import { IOrder } from '../interfaces/IOrder';
import { HttpBaseService } from '@app/core/services';
import { IResult } from '@app/core/interfaces/IResult';
import { IOrderDetails } from '../interfaces/IOrderDetails';
import { IUpdateOrder } from '../interfaces/IUpdateOrder';
import { IOrderEditHistory } from '../interfaces/IOrderEditHistory';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  //#region injectors
  httpService = inject(HttpBaseService);
  //#endregion

  //#region  Signals
  private orders = signal<IOrder[]>([]);
  readonly ordersList = this.orders.asReadonly();
  private Url: string = '/Orders';
  //#endregion

  //#endregion methods
  getOrderById(id: number): Observable<IResult<IOrderDetails>> {
    return this.httpService.get(this.Url + '/' + 1);
  }

  getOrderStatuses(): Observable<IResult<string[]>> {
    return this.httpService.get('/Enums/order-statuses');
  }
  adminUpdateOrder(orderId: number, dto: IUpdateOrder): Observable<IResult> {
    return this.httpService.put<IResult>(`${this.Url}/${orderId}`, dto);
  }
  getHistory(orderId: number): Observable<IResult<IOrderEditHistory[]>> {
    return this.httpService.get<IOrderEditHistory[]>( `${this.Url}/${orderId}/history`);
  }
}
