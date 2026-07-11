import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ProductStore } from '@app/features/Inventory/stores/Product.Store';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-product-list',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    ConfirmDialogModule,
    ProgressSpinnerModule,
    ToastModule
  ],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
})
export class ProductListComponent {
  readonly store = inject(ProductStore);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);

  confirmDelete(id: number) {
    this.confirmationService.confirm({
      message: 'هل أنت متأكد من حذف هذا المنتج؟',
      header: 'تأكيد الحذف',
      acceptLabel: 'نعم',
      rejectLabel: 'إلغاء',
      accept: () => {
        this.store.delete(id).subscribe({
          next: () => {
            this.store.load();
            this.messageService.add({
              severity: 'success',
              summary: 'نجاح',
              detail: 'تم الحذف بنجاح',
            });
          },
          error: () =>
            this.messageService.add({ severity: 'error', summary: 'خطأ', detail: 'فشل الحذف' }),
        });
      },
    });
  }
}
