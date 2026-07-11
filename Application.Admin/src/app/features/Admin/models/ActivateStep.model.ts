import { FormControl, Validators } from "@angular/forms";

export class ActivateStep1Model {
  email = new FormControl<string>('', [Validators.required, Validators.email]);
}
export class ActivateStep2Model {
  pin = new FormControl<string>('', [Validators.required, Validators.minLength(6)]);
  newPassword = new FormControl<string>('', [Validators.required, Validators.minLength(6)]);
}
