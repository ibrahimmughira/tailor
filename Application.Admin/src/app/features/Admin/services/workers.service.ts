import { inject, Injectable } from '@angular/core';
import { IResult } from '@app/core/interfaces/IResult';
import { Observable } from 'rxjs';
import { ICreateWorker, IUpdateWorker, IWorker, WorkerType } from '../interface/IWorker';
import { HttpBaseService } from '@app/core/services';
import { IActivateAccount } from '../interface/IActivateAccount';
import { WorkerModel } from '../models/Worker.model';
import { IWorkerResetPassword } from '../interface/IWorkerResetPassword';
import { WorkerResetPasswordModel } from '../models/WorderResetPassword.model';

@Injectable({
  providedIn: 'root',
})
export class WorkersService {
  //#region Injections
  http = inject(HttpBaseService);
  //#endregion

  private Url = '/workers';

  //#region  Methods
  getWorkers(type?: WorkerType): Observable<IResult<IWorker[]>> {
    if (type) this.Url += `?type=${type}`;
    return this.http.get(this.Url);
  }

  getWorker(userId: string): Observable<IResult<IWorker>> {
    return this.http.get(this.Url + `/${userId}`);
  }

  createWorker(dto: WorkerModel): Observable<IResult<IWorker>> {
    return this.http.post(this.Url, dto);
  }

  updateWorker(userId: string, dto: IUpdateWorker): Observable<IResult> {
    return this.http.put(`/${userId}`, dto);
  }

  deleteWorker(userId: string): Observable<IResult> {
    return this.http.delete(`/${userId}`);
  }
  checkEmail(Email: string): Observable<IResult<string>> {
    return this.http.post<string>(this.Url + '/check-email', { Email: Email });
  }
  resetWorkerPassword(Model: WorkerResetPasswordModel): Observable<IResult<IActivateAccount>> {
    return this.http.post(this.Url + `/reset-password`, Model);
  }
  activate(data: IActivateAccount): Observable<IResult<null>> {
    return this.http.post(this.Url + '/activate', data);
  }
  generateResetPin(userId: string): Observable<IResult<string>> {
    return this.http.post(this.Url + '/activate', userId);
  }
  //#endregion
}
