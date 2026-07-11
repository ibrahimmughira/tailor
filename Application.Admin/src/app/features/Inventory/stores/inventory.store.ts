import { Injectable, signal } from '@angular/core';
import { ICategory } from '../interfaces/ICategory';

@Injectable({ providedIn: 'root' })
export class InventoryStore {
  Categories = signal<ICategory[]>([]);
}
