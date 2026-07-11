import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { HttpBaseService } from '@core/services/http-base.service';
import {
  ICreateGarmentAttribute,
  IGarmentAttribute,
} from '../interfaces/Garment/IGarmentAttribute';

@Injectable({
  providedIn: 'root',
})
export class GarmentAttributeService {
  private http = inject(HttpBaseService);
  private base = '/GarmentAttributes';

  private unwrap(res: any): any {
    return res?.data !== undefined ? res.data : res;
  }

  getByCategory(categoryId: number): Observable<IGarmentAttribute[]> {
    return this.http
      .get<IGarmentAttribute[]>(`${this.base}/category/${categoryId}`)
      .pipe(map((r) => this.unwrap(r)));
  }

  getById(id: number): Observable<IGarmentAttribute> {
    return this.http
      .get<IGarmentAttribute>(`${this.base}/${id}`)
      .pipe(map((r) => this.unwrap(r) as IGarmentAttribute));
  }

  create(dto: ICreateGarmentAttribute, imageFiles: (File | null)[]): Observable<IGarmentAttribute> {
    const formData = new FormData();
    formData.append('data', JSON.stringify(dto));
    imageFiles.forEach((file, index) => {
      if (file) {
        formData.append('optionImages', file, file.name); // يمكن إرسال المفتاح multiple
      }
    });
    return this.http
      .post<IGarmentAttribute>(this.base, formData)
      .pipe(map((res) => this.unwrap(res) as IGarmentAttribute));
  }

  update(id: number, dto: ICreateGarmentAttribute): Observable<IGarmentAttribute> {
    return this.http
      .put<IGarmentAttribute>(`${this.base}/${id}`, dto)
      .pipe(map((r) => this.unwrap(r) as IGarmentAttribute));
  }

  delete(id: number): Observable<any> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
