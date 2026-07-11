import { Injectable, signal, computed } from '@angular/core';

/**
 * خدمة التحميل
 * تدير حالة التحميل العامة للتطبيق
 */
@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  private readonly loadingCount$ = signal(0);

  readonly isLoading = computed(() => this.loadingCount$() > 0);

  /**
   * بدء التحميل
   */
  show(): void {
    this.loadingCount$.update((count) => count + 1);
  }

  /**
   * إيقاف التحميل
   */
  hide(): void {
    this.loadingCount$.update((count) => Math.max(0, count - 1));
  }

  /**
   * إعادة تعيين حالة التحميل
   */
  reset(): void {
    this.loadingCount$.set(0);
  }
}
