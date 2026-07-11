import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    title: 'Add User',
    path: '',
    loadComponent: () =>
      import('@features/Admin/pages/add-user/add-user.component').then((e) => e.AddUserComponent),
  },
  {
    title: 'Workers',
    path: 'workers',
    loadComponent: () =>
      import('@features/Admin/pages/Worker/workers-list/workers-list.component').then((e) => e.WorkersListComponent),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
