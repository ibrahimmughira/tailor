export type ComponentType = 'fabric' | 'button' | 'thread' | 'zipper' | 'accessory';

export interface ProductComponent  {
  id?: string;               // مؤقت للعرض
  type: ComponentType;
  name: string;
  image?: string;            // Base64 أو رابط
  quantity: number;
  unitPrice: number;
  // خصائص متغيرة حسب النوع
  attributes: Record<string, any>;
}
