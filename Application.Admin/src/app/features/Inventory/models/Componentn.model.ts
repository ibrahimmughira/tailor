import { FormArray, FormControl, Validators } from '@angular/forms';
import { UnitType } from '../Enums/UnitType';

export class ComponentModel {
  categoryId = new FormControl<number>(0, [Validators.required]);
  name = new FormControl<string>('', [Validators.required]);
  quantity = new FormControl<number>(1, [Validators.required, Validators.min(1)]);
  stockQuantity = new FormControl<number>(1, [Validators.required, Validators.min(1)]);
  unit = new FormControl<UnitType>(UnitType.Kilogram, [Validators.required]);
  unitPrice = new FormControl<number>(1, [Validators.required, Validators.min(1)]);
  imageFileName = new FormControl<string>('');
  attributes = new FormArray<any>([]);
}
