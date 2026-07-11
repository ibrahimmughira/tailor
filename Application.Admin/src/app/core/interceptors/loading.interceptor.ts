import { Injectable, inject } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';

/**
 * معترض التحميل
 * يعرض مؤشر التحميل تلقائياً عند إجراء طلبات HTTP
 */
@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  private readonly loadingService = inject(LoadingService);

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    // تجاهل الطلبات التي تحتوي على header خاص لتعطيل التحميل
    if (request.headers.has('X-Skip-Loading')) {
      const newRequest = request.clone({
        headers: request.headers.delete('X-Skip-Loading'),
      });
      return next.handle(newRequest);
    }

    this.loadingService.show();

    return next.handle(request).pipe(
      finalize(() => this.loadingService.hide())
    );
  }
}
