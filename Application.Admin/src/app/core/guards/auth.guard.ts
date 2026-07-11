import { inject } from '@angular/core';
import { CanMatchFn, Router, Route } from '@angular/router';
import { UserStoreService } from '../stores/user-store.service';


export const authGuard: CanMatchFn = (route: Route) => {
  const router = inject(Router);
  const userStore = inject(UserStoreService);
  const expectedRoles = route.data?.['roles'] as string[];

  if (userStore.isInitialized() && userStore.isLoggedIn()) {
    return true;
  }
  
  return false;
};
