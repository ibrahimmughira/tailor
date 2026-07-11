import { Injectable, signal } from '@angular/core';
import { IOrder } from '../interfaces/IOrder';
import { IOrderDetails } from '../interfaces/IOrderDetails';
import { IOrderEditHistory } from '../interfaces/IOrderEditHistory';

@Injectable({ providedIn: 'root' })
export class OrderStore {
  readonly Order = signal<IOrderDetails | null>(null);
  readonly orderStatuses = signal<string[] | null>(null);
  readonly orderChangedHistory = signal<IOrderEditHistory[] | null>(null);
}
