import { FormControl, Validators } from '@angular/forms';

export class LoginModel {
  email = new FormControl<string>('', [Validators.required, Validators.email]);
  password = new FormControl<string>('', [Validators.required, Validators.minLength(6)]);
  rememberMe = new FormControl<boolean>(false);
}
