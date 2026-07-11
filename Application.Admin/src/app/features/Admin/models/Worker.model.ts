import { FormControl, Validators } from '@angular/forms';

export class WorkerModel {
  FullName = new FormControl<string>('', [Validators.required]);
  Phone = new FormControl<string>('', [Validators.required]);
  Type = new FormControl<number>(0, [Validators.required]);
  JobTitle = new FormControl<string>('', [Validators.required]);
  Salary = new FormControl<number>(0, [Validators.required]);
  Email = new FormControl<string>('', [Validators.required]);
}
