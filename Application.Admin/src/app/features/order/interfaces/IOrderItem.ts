export interface IOrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  measurements?: Record<string, number>; // قياسات خاصة
  notes?: string;
}
