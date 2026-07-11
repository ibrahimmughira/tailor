import { inject, Injectable } from '@angular/core';
import { HttpBaseService } from '@app/core/services';
import { Observable } from 'rxjs';
import { IUpdateCategory } from '../interfaces/IUpdateCategory';
import { ICategory } from '../interfaces/ICategory';
import { IPagedResponse } from '@app/core/interfaces/IPagedResponse';
import { ICreateCategory } from '../interfaces/ICreateCategory';
import { IResult } from '@app/core/interfaces/IResult';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private readonly http = inject(HttpBaseService);
  private readonly baseUrl = '/categories';

  getPaged(
    pageNumber: number,
    pageSize: number,
    search?: string,
  ): Observable<IResult<ICategory>> {
    let url = `${this.baseUrl}?pageNumber=${pageNumber}&pageSize=${pageSize}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    return this.http.get(url);
  }
  getAll(): Observable<IResult<ICategory>> {
    return this.http.get<ICategory|ICategory[]>(this.baseUrl);
  }
  getById(id: number): Observable<IResult<ICategory>> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  create(dto: ICreateCategory): Observable<IResult<ICategory>> {
    return this.http.post(this.baseUrl, dto);
  }

  update(id: number, dto: IUpdateCategory): Observable<IResult<ICategory>> {
    return this.http.put(`${this.baseUrl}/${id}`, dto);
  }

  delete(id: number): Observable<IResult<void>> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
