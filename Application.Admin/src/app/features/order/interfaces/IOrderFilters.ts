import { OrderStatus } from "./IOrder";

export interface IOrderFilters {
  searchTerm: string;
  status: OrderStatus | null;
  dateFrom: Date | null;
  dateTo: Date | null;
}