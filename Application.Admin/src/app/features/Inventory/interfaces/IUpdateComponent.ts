import { FormFieldType } from '../Enums/FormFieldType';
import { UnitType } from '../Enums/UnitType';

export interface IUpdateComponent {
  name: string;
  imageFileName: string;
  categoryId: number;
  stockQuantity: number;
  unit: UnitType;
  unitPrice: number;
  removeImage?: boolean;
  componentAttributes: {
    name: string;
    dataType: FormFieldType;
    value: string; // لأن القيمة تدخل مباشرة مع الخاصية
  }[];
  options?: string[]; // ← الجديد: خيارات لـ Select
}
