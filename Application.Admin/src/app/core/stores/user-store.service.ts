import { computed, Injectable, signal } from '@angular/core';
import { IUser } from '../interfaces/IUser';

@Injectable({
  providedIn: 'root',
})
export class UserStoreService {
  // Signal حالة المستخدم الحالي
  currentUser = signal<IUser | null>(null);

  // Signals خاصة بكل دور

  // علامة انتهاء التهيئة (يمكن تستخدمها في الحماية للانتظار)
  isInitialized = signal(false);

  private resetRoles() {}
  isLoggedIn = computed(() => this.currentUser() !== null);

  hasRole = computed(() => {
    const userRoles = this.currentUser()?.Roles ?? [];
    return (expectedRoles: string[]): boolean => {
      if (!expectedRoles?.length) return true;

      return true;
    };
  });
}
