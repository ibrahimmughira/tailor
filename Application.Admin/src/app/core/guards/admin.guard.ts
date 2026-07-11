import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { AuthService } from '@core/services/index';

/**
 * حارس المسار للتحقق من صلاحيات الأدمن
 */
export const adminGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // if (authService.isAdmin()) {
  //   return true;
  // }

  // إعادة التوجيه للصفحة الرئيسية إذا لم يكن أدمن
  router.navigate(['/']);
  return false;
};
