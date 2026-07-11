import { inject, Injectable } from '@angular/core';
import { HttpBaseService } from '@app/core/services';
import { IProduct } from '../interfaces/product/IProduct';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly http = inject(HttpBaseService);
  private readonly baseUrl = '/products';

  private unwrap(response: any): any {
    return response?.data !== undefined ? response.data : response;
  }

  getAll(): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(this.baseUrl).pipe(map((res) => this.unwrap(res)));
  }

  getById(id: number): Observable<IProduct> {
    return this.http
      .get<IProduct>(`${this.baseUrl}/${id}`)
      .pipe(map((res) => this.unwrap(res) as IProduct));
  }

  create(dto: IProduct): Observable<IProduct> {
    return this.http
      .post<IProduct>(this.baseUrl, dto)
      .pipe(map((res) => this.unwrap(res) as IProduct));
  }

  update(id: number, dto: IProduct): Observable<IProduct> {
    return this.http
      .put<IProduct>(`${this.baseUrl}/${id}`, dto)
      .pipe(map((res) => this.unwrap(res) as IProduct));
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
