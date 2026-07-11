import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('@features/auth/pages/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('@features/auth/pages/register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'activate',
    loadComponent: () =>
      import('@features/auth/pages/activate-account/activate-account.component').then(
        (m) => m.ActivateAccountComponent,
      ),
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
