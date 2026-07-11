import { inject, Injectable, signal } from '@angular/core';
import { IResult } from '@app/core/interfaces/IResult';
import { ITailor } from '@app/core/interfaces/ITailor';
import { HttpBaseService } from '@app/core/services';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TailorService {
  //#region Injections
  HttpBase = inject(HttpBaseService);
  //#endregion

  //#region Signals
  //#endregion

  //#region  Methods
  getTailors(): Observable<IResult<ITailor>> {
    return this.HttpBase.get('/Tailors');
  }
  //#endregion
}
