import { Injectable, inject } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { NotificationService } from '../services/notification.service';
import { AuthService } from '@core/services/index';

/**
 * معترض الأخطاء
 * يعالج أخطاء HTTP ويعرض إشعارات مناسبة
 */
@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  private readonly router = inject(Router);
  private readonly notificationService = inject(NotificationService);
  private readonly authService = inject(AuthService);

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        this.handleError(error);
        return throwError(() => error);
      }),
    );
  }

  private handleError(error: HttpErrorResponse): void {
    switch (error.status) {
      case 401:
        this.handleUnauthorized();
        break;
      case 403:
        this.handleForbidden();
        break;
      case 404:
        this.handleNotFound();
        break;
      case 500:
      case 502:
      case 503:
        this.handleServerError();
        break;
      case 0:
        this.handleNetworkError();
        break;
      default:
        this.handleGenericError(error);
    }
  }

  private handleUnauthorized(): void {
    this.authService.logout();
    this.notificationService.error('انتهت جلستك. يرجى تسجيل الدخول مرة أخرى');
    this.router.navigate(['/']);
  }

  private handleForbidden(): void {
    this.notificationService.error('ليس لديك صلاحية للوصول إلى هذا المورد');
  }

  private handleNotFound(): void {
    this.notificationService.warning('المورد المطلوب غير موجود');
  }

  private handleServerError(): void {
    this.notificationService.error('حدث خطأ في الخادم. يرجى المحاولة لاحقاً');
  }

  private handleNetworkError(): void {
    this.notificationService.error('فشل الاتصال بالخادم. تحقق من اتصالك بالإنترنت');
  }

  private handleGenericError(error: HttpErrorResponse): void {
    const message = error.error?.message || error.message || 'حدث خطأ غير متوقع';
    this.notificationService.error(message);
  }
}
