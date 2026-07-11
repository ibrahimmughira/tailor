// src/app/features/Inventory/stores/garment-measurement.store.ts
import { Injectable, signal, inject } from '@angular/core';
import { finalize } from 'rxjs';
import { GarmentMeasurementService } from '../services/garment-measurement.service';
import { IGarmentMeasurement } from '../interfaces/Garment/IGarmentMeasurement';
import { ICreateGarmentMeasurement } from '../interfaces/Garment/ICreateGarmentMeasurement';

@Injectable({ providedIn: 'root' })
export class GarmentMeasurementStore {
  private readonly service = inject(GarmentMeasurementService);
  private readonly state = signal<{ entity: IGarmentMeasurement | null; loading: boolean }>({
    entity: null,
    loading: false,
  });

  readonly entity = this.state().entity;
  readonly loading = this.state().loading;

  loadByCategory(categoryId: number) {
    this.state.update(s => ({ ...s, loading: true }));
    this.service.getByCategoryId(categoryId)
      .pipe(finalize(() => this.state.update(s => ({ ...s, loading: false }))))
      .subscribe(entity => this.state.update(s => ({ ...s, entity })));
  }

  save(dto: ICreateGarmentMeasurement) {
    this.state.update(s => ({ ...s, loading: true }));
    return this.service.createOrUpdate(dto).pipe(
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }
}
