import { inject, Injectable } from '@angular/core';
import { HttpBaseService } from '@app/core/services';
import { Observable } from 'rxjs';
import { IComponent } from '../interfaces/IComponent';
import { ICreateComponent } from '../interfaces/ICreateComponent';
import { IPagedResponse } from '@app/core/interfaces/IPagedResponse';
import { IResult } from '@app/core/interfaces/IResult';
import { IUpdateComponent } from '../interfaces/IUpdateComponent';

@Injectable({
  providedIn: 'root',
})
export class ComponentService {
  private readonly http = inject(HttpBaseService);
  private readonly baseUrl = '/components';

  getAll(): Observable<IResult<IComponent>> {
    return this.http.get(this.baseUrl);
  }

  getById(id: number): Observable<IResult<IComponent>> {
    return this.http.get(`${this.baseUrl}/${id}`);
  }

  create(dto: ICreateComponent, file?: File): Observable<IResult<IComponent>> {
    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    }
    formData.append('data', JSON.stringify(dto));
    return this.http.post(this.baseUrl, formData);
  }

  update(id: number, dto: IUpdateComponent, file?: File): Observable<IResult<IComponent>> {
    const formData = new FormData();
    if (file) {
      formData.append('file', file);
    }
    formData.append('data', JSON.stringify(dto));
    return this.http.put(`${this.baseUrl}/${id}`, formData);
  }

  delete(id: number): Observable<IResult<void>> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
