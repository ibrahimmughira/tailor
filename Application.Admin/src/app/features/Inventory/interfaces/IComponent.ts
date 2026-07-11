import { UnitType } from '../Enums/UnitType';
import { IComponentAttribute } from './IComponentAttribute';

export interface IComponent {
  id: number;
  name: string;
  imageFileName: string;
  categoryId: number;
  stockQuantity: number;
  unit?: UnitType;
  unitPrice: number;
  createdAt: string;
  componentAttributes: IComponentAttribute[];
}
