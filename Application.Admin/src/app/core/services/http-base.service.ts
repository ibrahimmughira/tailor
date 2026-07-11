import { DestroyRef, inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { environment } from '@environments/environment';
import { APP_CONSTANTS } from '../constants/app.constants';
import { IResult } from '../interfaces/IResult';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class HttpBaseService<T = null> {
  private http = inject(HttpClient);

  get<override = null>(url: string): Observable<IResult<T | override>> {
    const path = environment.baseUrl + '/' + url;
    return this.http
      .get<IResult<T | override>>(`${environment.baseUrl}${url}`)
      .pipe(timeout(environment.apiTimeout), catchError(this.handleError));
  }

  post<override = null>(url: string, body: unknown): Observable<IResult<T | override>> {
    return this.http
      .post<IResult<T | override>>(`${environment.baseUrl}${url}`, body)
      .pipe(timeout(environment.apiTimeout), catchError(this.handleError));
  }

  put<override = null>(url: string, body: unknown): Observable<IResult<T | override>> {
    return this.http
      .put<IResult<T | override>>(`${environment.baseUrl}${url}`, body)
      .pipe(timeout(environment.apiTimeout), catchError(this.handleError));
  }

  delete<override = null>(url: string): Observable<IResult<T | override>> {
    return this.http
      .delete<IResult<T | override>>(`${environment.baseUrl}${url}`)
      .pipe(timeout(environment.apiTimeout), catchError(this.handleError));
  }

  patch<override = null>(url: string, body: unknown): Observable<IResult<T | override>> {
    return this.http
      .patch<IResult<T | override>>(`${environment.baseUrl}${url}`, body)
      .pipe(timeout(environment.apiTimeout), catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    if (environment.enableLogging) {
      console.error(errorMessage);
    }

    return throwError(() => new Error(errorMessage));
  }
}

export class HttpBaseServiceTwo<T = null> {
  private http = inject(HttpClient);

  // دالة مساعدة داخلية لتطبيق الـ Operators بشكل ديناميكي وموحد
  private applyOperators<R>(source$: Observable<R>, destroyRef?: DestroyRef): Observable<R> {
    let pipeline$ = source$.pipe(
      timeout(environment.apiTimeout),
      catchError(this.handleError)
    );

    // إذا قام المكون بتمرير الـ destroyRef، نربط الـ HTTP request بدورة حياته ديناميكياً
    if (destroyRef) {
      pipeline$ = pipeline$.pipe(takeUntilDestroyed(destroyRef));
    }

    return pipeline$;
  }

  get<override = null>(url: string, destroyRef?: DestroyRef): Observable<IResult<T | override>> {
    // تصحيح: قمت بدمج المسار بشكل صحيح لمنع تكرار الـ slashes
    const fullUrl = `${environment.baseUrl}${url.startsWith('/') ? url : '/' + url}`;

    return this.applyOperators(
      this.http.get<IResult<T | override>>(fullUrl),
      destroyRef
    );
  }

  post<override = null>(url: string, body: unknown, destroyRef?: DestroyRef): Observable<IResult<T | override>> {
    const fullUrl = `${environment.baseUrl}${url.startsWith('/') ? url : '/' + url}`;

    return this.applyOperators(
      this.http.post<IResult<T | override>>(fullUrl, body),
      destroyRef
    );
  }

  put<override = null>(url: string, body: unknown, destroyRef?: DestroyRef): Observable<IResult<T | override>> {
    const fullUrl = `${environment.baseUrl}${url.startsWith('/') ? url : '/' + url}`;

    return this.applyOperators(
      this.http.put<IResult<T | override>>(fullUrl, body),
      destroyRef
    );
  }

  delete<override = null>(url: string, destroyRef?: DestroyRef): Observable<IResult<T | override>> {
    const fullUrl = `${environment.baseUrl}${url.startsWith('/') ? url : '/' + url}`;

    return this.applyOperators(
      this.http.delete<IResult<T | override>>(fullUrl),
      destroyRef
    );
  }

  patch<override = null>(url: string, body: unknown, destroyRef?: DestroyRef): Observable<IResult<T | override>> {
    const fullUrl = `${environment.baseUrl}${url.startsWith('/') ? url : '/' + url}`;

    return this.applyOperators(
      this.http.patch<IResult<T | override>>(fullUrl, body),
      destroyRef
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    if (environment.enableLogging) {
      console.error(errorMessage);
    }

    return throwError(() => new Error(errorMessage));
  }
}
