import { CategoryType } from '../Enums/CategoryType';

export interface ICategory {
  id: number;
  name: string;
  createdAt: string; // تاريخ بصيغة ISO
  componentCount: number;
  attributeCount: number;
  type?: CategoryType; // 'Garment' or 'Component'
}
