import { OrderStatus } from "./IOrder";

export interface IUpdateOrder {
  status?: string;
  tailorId?: string;
  discount?: number;
  totalPrice?: number;
  deliveryAfter?: Date;
  adminNotes?: string;
}
