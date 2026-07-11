import { Component, inject, OnDestroy, OnInit, signal } from '@angular/core';
import { CategoryStore } from '../../stores/category.store';
import { CustomDialogService } from '@app/core/services/custom-dialog.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { CategoryFormCreateComponent } from '../../components/category-form/category-form-create/category-form-create.component';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-category-list',
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    ConfirmDialogModule,
    ToastModule,
    ProgressSpinnerModule,
  ],
  templateUrl: './category-list.component.html',
  styleUrl: './category-list.component.scss',
})
export class CategoryListComponent implements OnInit, OnDestroy {
  readonly store = inject(CategoryStore);
  private readonly dialogService = inject(CustomDialogService);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);
  private readonly categoryService = inject(CategoryService);

  searchTerm = signal('');
  private searchDebounceTimer: any;

  ngOnInit(): void {
    // يمكن حذف التحميل الأولي لأن المتجر ينفذه في الباني
  }

  ngOnDestroy(): void {
    clearTimeout(this.searchDebounceTimer);
  }

  // مساعد للـ first index
  first() {
    return (this.store.pageNumber() - 1) * this.store.pageSize();
  }

  onSearch(value: string) {
    this.searchTerm.set(value);
    clearTimeout(this.searchDebounceTimer);
    this.searchDebounceTimer = setTimeout(() => {
      this.store.setSearch(value.trim());
    }, 400);
  }

  loadCategories(event: any) {
    const pageNumber = Math.floor(event.first / event.rows) + 1;
    const pageSize = event.rows;
    // ممكن إضافة فرز لاحقاً، الآن نكتفي بالصفحات والبحث
    this.store.load(pageNumber, pageSize);
  }

  openAddDialog() {
    const ref = this.dialogService.open(CategoryFormCreateComponent, {
      header: 'إضافة فئة',
      data: {},
    });
    ref.onClose.subscribe((result: boolean) => {
      if (result) {
        this.store.refresh();
        this.messageService.add({
          severity: 'success',
          summary: 'نجاح',
          detail: 'تمت إضافة الفئة بنجاح',
        });
      }
    });
  }

  openEditDialog(id: number) {
    const ref = this.dialogService
      .open(CategoryFormCreateComponent, {
        header: 'تعديل الفئة',
        data: { categoryId: id },
      })
      .onClose.subscribe((result: boolean) => {
        if (result) {
          this.store.refresh();
          this.messageService.add({
            severity: 'success',
            summary: 'نجاح',
            detail: 'تم تعديل الفئة بنجاح',
          });
        }
      });
  }

  confirmDelete(id: number) {
    this.confirmationService.confirm({
      message: 'هل أنت متأكد من حذف هذه الفئة؟',
      header: 'تأكيد الحذف',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'نعم',
      rejectLabel: 'إلغاء',
      accept: () => {
        this.store.delete(id).subscribe({
          next: () => {
            this.store.refresh();
            this.messageService.add({
              severity: 'success',
              summary: 'نجاح',
              detail: 'تم حذف الفئة بنجاح',
            });
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'خطأ',
              detail: 'فشل حذف الفئة، قد تكون مرتبطة بعناصر أخرى',
            });
          },
        });
      },
    });
  }
}
