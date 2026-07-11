import { CanMatchFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserStoreService } from '../stores/user-store.service';
// import { UserStoreService } from '../services/user-store.service';

export const roleGuard: CanMatchFn = (route, segments) => {
  const userStore = inject(UserStoreService);
  const expectedRoles = route.data?.['roles'] as string[];

  if (userStore.isInitialized() && userStore.hasRole()(expectedRoles)) {
    return true;
  }
  return false;
};
