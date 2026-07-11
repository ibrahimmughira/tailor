import { IOrderItem } from "./IOrderItem";
export type OrderStatus = 'pending' | 'cutting' | 'sewing' | 'packaging' | 'shipped' | 'delivered';

export interface IOrder {
    id: number;
    orderNumber: string;       // مثال: "ORD-2024-001"
    customerName: string;
    customerPhone?: string;
    customerEmail?: string;
    orderDate: Date;
    deliveryAfter: string | Date;
    status: OrderStatus;
    items: IOrderItem[];
    totalAmount: number;
    paidAmount: number;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
    Category:string;
    allowedNextStatuses:string[];
}
