import { inject, Injectable } from '@angular/core';
import { catchError, finalize, Observable, of, tap } from 'rxjs';
import { Router } from '@angular/router';
import { HttpBaseService } from '@app/core/services';
import { ToastService } from '@app/core/services/Toast.service';
import { UserStoreService } from '@app/core/stores/user-store.service';
import { IResult } from '@app/core/interfaces/IResult';
import { LoginModel } from '../models/login.model';
import { IUser } from '@app/core/interfaces/IUser';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  //#region Props
  private http = inject(HttpBaseService);
  private router = inject(Router);
  private toast = inject(ToastService);
  private userStore = inject(UserStoreService);
  //#endregion

  //#region  Methods
  login(command: LoginModel): Observable<IResult<IUser>> {
    return this.http.post('/Auth/login', command).pipe(
      tap((result) => {
        if (result.status) {
          const User = result.data as IUser;
          this.userStore.currentUser.set(User);
          this.toast.success({ summary: result.message });
        }
      }),
      catchError((e) => {
        this.toast.error({ summary: e.error.message });
        return of({ status: false } as IResult<IUser>);
      }),
    );
  }
  register(command: any): Observable<IResult<any>> {
    return this.http.post('auth/register', command);
  }

  logout(): void {
    this.http.post('auth/logout', {}).subscribe({
      next: (result) => {
        if (result.status) {
          this.userStore.currentUser.set(null);
          this.toast.success({ data: result.message });
        }
      },
      complete: () => {
        this.userStore.isInitialized.set(true);
      },
    });
  }
  //#endregion

  //#region  Help Methods
  checkAuthStatus(): Observable<IResult<IUser>> {
    return this.http.get('/Auth/me').pipe(
      tap((res) => {
        if (res.status && res.data) {
          const user = res.data as IUser;
          this.userStore.currentUser.set(user);
        }
      }),
      catchError((e) => {
        this.userStore.currentUser.set(null);
        return of({ status: false } as IResult<IUser>);
      }),
      finalize(() => this.userStore.isInitialized.set(true)), // تأكيد انتهاء العملية دائماً
    );
  }
  //#endregion
}
