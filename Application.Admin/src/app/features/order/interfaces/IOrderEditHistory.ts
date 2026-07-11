export interface IOrderEditHistory {
  id: number;
  orderId: number;
  fieldName: string;
  oldValue: string;
  newValue: string;
  changedAt: Date;
  editedByUserName: string;
}
