import { FormControl, Validators } from '@angular/forms';

export class UpdateOrder {
  status = new FormControl<string>('', [Validators.required]);
  tailorId = new FormControl<string>('', [Validators.required]);
  discount = new FormControl<number>(1, [Validators.required, Validators.min(1)]);
  totalPrice = new FormControl<number>(1, [Validators.required, Validators.min(1)]);
  deliveryAfter = new FormControl<Date>(new Date(), [
    Validators.required,
    Validators.nullValidator,
  ]);
  adminNotes = new FormControl<string>('', [Validators.nullValidator]);
}
