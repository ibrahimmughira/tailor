export interface DesignAttribute {
  attributeName: string;
  optionValue: string;
  imageUrl: string;
}

export interface Measurement {
  measurementName: string;
  value: number;
}

export interface OrderComponent {
  componentName: string;
  unitPrice: number;
  quantity: number | string;
  lineTotal: number;
  imageUrl: string;
}
export interface IOrderDetails {
  id: number;
  tailorId:string,
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  category: string;
  designs: DesignAttribute[];
  measurements: Measurement[];
  components: OrderComponent[];
  totalPrice: number;
  discount: number;
  remaining: number;
  status: string;
  allowedNextStatuses: string[];
  createdAt: string;
  deliveryAfter: string;
  adminNotes?:string,
  finished?: string | null;
}
