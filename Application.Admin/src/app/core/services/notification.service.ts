import { Injectable, signal, computed } from '@angular/core';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

/**
 * خدمة الإشعارات
 * توفر نظام إشعارات مركزي للتطبيق
 */
@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  private readonly notifications$ = signal<Notification[]>([]);
  private readonly defaultDuration = 5000;

  readonly notifications = computed(() => this.notifications$());

  /**
   * عرض إشعار نجاح
   */
  success(message: string, duration = this.defaultDuration): void {
    this.show('success', message, duration);
  }

  /**
   * عرض إشعار خطأ
   */
  error(message: string, duration = this.defaultDuration): void {
    this.show('error', message, duration);
  }

  /**
   * عرض إشعار تحذير
   */
  warning(message: string, duration = this.defaultDuration): void {
    this.show('warning', message, duration);
  }

  /**
   * عرض إشعار معلومات
   */
  info(message: string, duration = this.defaultDuration): void {
    this.show('info', message, duration);
  }

  /**
   * عرض إشعار
   */
  private show(
    type: Notification['type'],
    message: string,
    duration: number
  ): void {
    const id = this.generateId();
    const notification: Notification = { id, type, message, duration };

    this.notifications$.update((notifications) => [
      ...notifications,
      notification,
    ]);

    if (duration > 0) {
      setTimeout(() => this.remove(id), duration);
    }
  }

  /**
   * إزالة إشعار
   */
  remove(id: string): void {
    this.notifications$.update((notifications) =>
      notifications.filter((n) => n.id !== id)
    );
  }

  /**
   * مسح جميع الإشعارات
   */
  clear(): void {
    this.notifications$.set([]);
  }

  private generateId(): string {
    return `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}
