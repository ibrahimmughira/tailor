import { FormControl, Validators } from '@angular/forms';

export class WorkerResetPasswordModel {
  AdminPassword = new FormControl<string>('');
  UserId = new FormControl<string>('');
}
