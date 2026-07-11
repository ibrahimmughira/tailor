import { CommonModule, JsonPipe } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ICategory } from '@app/features/Inventory/interfaces/ICategory';
import { CategoryService } from '@app/features/Inventory/services/category.service';
import { ComponentStore } from '@app/features/Inventory/stores/Component.store';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

@Component({
  selector: 'app-component-list',
  imports: [
    CommonModule,
    RouterModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    ConfirmDialogModule,
    ToastModule,
    ProgressSpinnerModule,
    TooltipModule,
  ],
  templateUrl: './component-list.component.html',
  styleUrl: './component-list.component.scss',
})
export class ComponentListComponent implements OnInit {
  readonly store = inject(ComponentStore);
  private readonly confirmationService = inject(ConfirmationService);
  private readonly messageService = inject(MessageService);
  private readonly categoryService = inject(CategoryService);

  searchTerm = signal('');
  categories = signal<ICategory[]>([]);

  ngOnInit(): void {
    this.loadCategories();
  }

  private loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => {
        const Data = data.data as ICategory[];
        this.categories.set(Data);
      },
      error: () => console.warn('Failed to load categories for display'),
    });
  }

  getCategoryName(categoryId: number): string {
    return this.categories().find((c) => c.id === categoryId)?.name ?? `#${categoryId}`;
  }

  filteredComponents() {
    const search = this.searchTerm().toLowerCase().trim();
    if (!search) return this.store.data();
    return this.store
      .data()
      .filter(
        (c) =>
          c.name.toLowerCase().includes(search) ||
          this.getCategoryName(c.categoryId).toLowerCase().includes(search),
      );
  }

  onSearch(value: string) {
    this.searchTerm.set(value);
  }

  confirmDelete(id: number) {
    this.confirmationService.confirm({
      message: 'هل أنت متأكد من حذف هذا المكوّن؟',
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
              detail: 'تم حذف المكوّن بنجاح',
            });
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'خطأ',
              detail: 'فشل حذف المكوّن',
            });
          },
        });
      },
    });
  }

  getImageSrc(imageUrl: string): string {
    if (!imageUrl) return '';
    return imageUrl.startsWith('http') ? imageUrl : '../uploads/components/' + imageUrl;
  }
}
