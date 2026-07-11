import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { UserStoreService } from '../stores/user-store.service';

export const guestGuard: CanMatchFn = (route, segments) => {
  const userStore = inject(UserStoreService);
  const router = inject(Router);
  return !userStore.isLoggedIn()
};
