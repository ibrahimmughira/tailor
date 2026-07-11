import { Injectable, signal } from '@angular/core';
import { ITailor } from '@app/core/interfaces/ITailor';

@Injectable({
  providedIn: 'root',
})
export class TailorStore {
  Tailors = signal<ITailor[] | null>(null);
}
