import { inject, Injectable } from '@angular/core';
import { HttpBaseService } from '@app/core/services';
import { map, Observable } from 'rxjs';
import { IGarmentMeasurement } from '../interfaces/Garment/IGarmentMeasurement';
import { ICreateGarmentMeasurement } from '../interfaces/Garment/ICreateGarmentMeasurement';

@Injectable({
  providedIn: 'root',
})
export class GarmentMeasurementService {
  private readonly http = inject(HttpBaseService);
  private readonly baseUrl = '/GarmentMeasurements';

  private unwrap(response: any): any {
    return response?.data !== undefined ? response.data : response;
  }

  getByCategoryId(categoryId: number): Observable<IGarmentMeasurement> {
    return this.http
      .get<IGarmentMeasurement>(`${this.baseUrl}/${categoryId}`)
      .pipe(map((res) => this.unwrap(res) as IGarmentMeasurement));
  }

  createOrUpdate(dto: ICreateGarmentMeasurement): Observable<IGarmentMeasurement> {
    return this.http
      .post<IGarmentMeasurement>(this.baseUrl, dto)
      .pipe(map((res) => this.unwrap(res) as IGarmentMeasurement));
  }
}
