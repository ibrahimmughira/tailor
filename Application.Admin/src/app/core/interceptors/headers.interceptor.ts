import { HttpInterceptorFn } from '@angular/common/http';

export const headersInterceptor: HttpInterceptorFn = (req, next) => {
  const clonedRequest = req.clone({
    withCredentials: true,
    setHeaders: {
      'Content-Type': 'application/json',
    },
  });
  return next(clonedRequest);
};
