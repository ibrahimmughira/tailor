import { Component, computed, input } from '@angular/core';
import { OrderStatus } from '../../interfaces/IOrder';
import { TagModule } from 'primeng/tag';
type Severity = "success" | "info" | "warn" | "danger" | "secondary" | "contrast";
@Component({
  selector: 'app-order-status-badge',
  imports: [TagModule],
  templateUrl: './order-status-badge.component.html',
  styleUrl: './order-status-badge.component.scss',
})
export class OrderStatusBadgeComponent {
  status = input.required<OrderStatus>();

  statusLabel = computed(() => {
    const map: Record<OrderStatus, string> = {
      pending: 'قيد الانتظار',
      cutting: 'مرحلة القص',
      sewing: 'مرحلة الخياطة',
      packaging: 'التغليف',
      shipped: 'تم الشحن',
      delivered: 'تم التسليم'
    };
    return map[this.status()];
  });

  severity = computed((): Severity => {
    const map: Record<OrderStatus, Severity> = {
      pending: 'warn',
      cutting: 'danger',
      sewing: 'info',
      packaging: 'secondary',
      shipped: 'success',
      delivered: 'success'
    };

    return map[this.status()];
  });

}
