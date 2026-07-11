import { Component, computed, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from '@angular/core';
import { IOrder, OrderStatus } from '../../interfaces/IOrder';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { BadgeModule } from 'primeng/badge';
import { RouterLink } from '@angular/router';
import { OrdersService } from '../../services/orders.service';
import { ConfirmationService } from 'primeng/api';
import { OrderStatusBadgeComponent } from '../../components/order-status-badge/order-status-badge.component';
import { ConfirmDialog } from 'primeng/confirmdialog';

@Component({
  selector: 'app-index',
  imports: [CommonModule, TableModule, ButtonModule, InputTextModule, SelectModule, DatePickerModule, BadgeModule, RouterLink, OrderStatusBadgeComponent, ConfirmDialog],
  templateUrl: './index.component.html',
  styleUrl: './index.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class IndexComponent {
  private ordersService = inject(OrdersService);
  private confirmationService = inject(ConfirmationService);

  orders = this.ordersService.ordersList;

  // فلاتر
  searchTerm = signal('');
  selectedStatus = signal<OrderStatus | null>(null);
  dateFrom = signal<Date | null>(null);
  dateTo = signal<Date | null>(null);

  statusOptions: { label: string; value: OrderStatus }[] = [
    { label: 'قيد الانتظار', value: 'pending' },
    { label: 'مرحلة القص', value: 'cutting' },
    { label: 'مرحلة الخياطة', value: 'sewing' },
    { label: 'التغليف', value: 'packaging' },
    { label: 'تم الشحن', value: 'shipped' },
    { label: 'تم التسليم', value: 'delivered' }
  ];

  filteredOrders = computed(() => {
    let list = this.orders();
    const term = this.searchTerm().trim().toLowerCase();
    const status = this.selectedStatus();
    const from = this.dateFrom();
    const to = this.dateTo();

    if (term) {
      list = list.filter(o =>
        o.orderNumber.toLowerCase().includes(term) ||
        o.customerName.toLowerCase().includes(term) ||
        o.customerPhone?.includes(term)
      );
    }

    if (status) {
      list = list.filter(o => o.status === status);
    }

    if (from) {
      list = list.filter(o => new Date(o.orderDate) >= from);
    }

    if (to) {
      list = list.filter(o => new Date(o.orderDate) <= to);
    }

    return list;
  });

  resetFilters() {
    this.searchTerm.set('');
    this.selectedStatus.set(null);
    this.dateFrom.set(null);
    this.dateTo.set(null);
  }

  confirmDelete(order: IOrder) {
    this.confirmationService.confirm({
      message: `هل أنت متأكد من حذف الطلب رقم ${order.orderNumber}؟`,
      header: 'تأكيد الحذف',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'نعم',
      rejectLabel: 'إلغاء',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        // this.ordersService.deleteOrder(order.id);
      }
    });
  }

  getTotalOrders(): number {
    return this.filteredOrders().length;
  }

  getTotalAmount(): number {
    return this.filteredOrders().reduce((sum, o) => sum + o.totalAmount, 0);
  }

}
