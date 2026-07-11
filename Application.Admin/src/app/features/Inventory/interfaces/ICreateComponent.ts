import { FormFieldType } from '../Enums/FormFieldType';
import { UnitType } from '../Enums/UnitType';

export interface ICreateComponent {
  name: string;
  imageFileName: string;
  categoryId: number;
  stockQuantity: number;
  unit: UnitType;
  unitPrice: number;
  componentAttributes: {
    name: string;
    dataType: FormFieldType;
    value: string; // لأن القيمة تدخل مباشرة مع الخاصية
    options?: string[];
  }[];
  // ← الجديد: خيارات لـ Select
  GarmentIds: number[];
}
