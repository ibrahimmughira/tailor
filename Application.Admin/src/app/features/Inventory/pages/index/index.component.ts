import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { ComponentType, ProductComponent } from '../../interfaces/product-component.interface';
import { InventoryService } from '../../services/inventory.service';
import { CustomDialogService } from '@app/core/services/custom-dialog.service';
import { ConfirmationService, MessageService } from 'primeng/api';
import { SelectModule } from 'primeng/select';
import { CreateComponent } from '../Component/create/create.component';

@Component({
  selector: 'app-index',
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    TagModule,
    TooltipModule,
    ConfirmDialogModule,
    ToastModule,
    CardModule,
    AvatarModule

  ],
  templateUrl: './index.component.html',
  styleUrl: './index.component.scss',
})
export class IndexComponent {
  private inventoryService = inject(InventoryService);
  private customDialog = inject(CustomDialogService);
  private confirmationService = inject(ConfirmationService);
  private messageService = inject(MessageService);
  private router = inject(Router);

  // قائمة المكونات الأصلية من الخدمة
  allComponents = this.inventoryService.components;

  // حالة البحث والتصفية
  searchTerm = signal('');
  selectedType = signal<ComponentType | 'all'>('all');

  // أنواع المكونات للفلتر (نضيف 'all')
  typeFilterOptions = signal<{ label: string; value: ComponentType | 'all' }[]>([
    { label: 'الكل', value: 'all' },
    { label: 'قماش', value: 'fabric' },
    { label: 'زر', value: 'button' },
    { label: 'خيط', value: 'thread' },
    { label: 'سحاب', value: 'zipper' },
    { label: 'إكسسوار', value: 'accessory' }
  ]);

  // المكونات بعد التصفية والبحث
  filteredComponents = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const type = this.selectedType();

    return this.allComponents().filter(comp => {
      const matchesType = type === 'all' || comp.type === type;
      const matchesSearch = term === '' ||
        comp.name.toLowerCase().includes(term) ||
        (comp.attributes?.['color']?.toLowerCase().includes(term)) ||
        (comp.attributes?.['material']?.toLowerCase().includes(term));

      return matchesType && matchesSearch;
    });
  });

  // دوال مساعدة للعرض
  getTypeLabel(type: ComponentType): string {
    const option = this.typeFilterOptions().find(o => o.value === type);
    return option?.label || type;
  }

  getTypeSeverity(type: ComponentType): "success" | "info" | "warn" | "danger" | "secondary" | "contrast" | null | undefined {
    switch (type) {
      case 'fabric': return 'info';
      case 'button': return 'success';
      case 'zipper': return 'danger';
      default: return 'secondary';
    }
  }

  getAttributeSummary(comp: ProductComponent): string {
    const attrs = comp.attributes;
    if (!attrs) return '-';
    const parts: string[] = [];
    if (attrs['color']) parts.push(`🎨 ${attrs['color']}`);
    if (attrs['material']) parts.push(`🧵 ${attrs['material']}`);
    if (attrs['size']) parts.push(`📏 ${attrs['size']} مم`);
    if (attrs['length']) parts.push(`📐 ${attrs['length']} سم`);
    if (attrs['width']) parts.push(`↔️ ${attrs['width']} سم`);
    return parts.length > 0 ? parts.join(' · ') : '-';
  }

  // إضافة مكون جديد (يفتح المودال)
  openAddDialog() {
    const ref = this.customDialog.open(CreateComponent);
  }

  // تعديل مكون (يفتح المودال)
  editComponent(comp: ProductComponent) {

    const ref = this.customDialog.open(CreateComponent, {
      header: 'تعديل مكون',
      width: '700px',
      data: { componentToEdit: comp }
    });


  }

  // حذف مكون مع تأكيد
  confirmDelete(comp: ProductComponent) {
    this.confirmationService.confirm({
      message: `هل أنت متأكد من حذف "${comp.name}" من المخزون؟`,
      header: 'تأكيد الحذف',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'حذف',
      rejectLabel: 'إلغاء',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.inventoryService.deleteComponent(comp.id ?? '');
        this.messageService.add({ severity: 'info', summary: 'تم', detail: `تم حذف ${comp.name}` });
      }
    });
  }

  // مسح البحث
  clearSearch() {
    this.searchTerm.set('');
  }

  // مسح الفلتر
  clearTypeFilter() {
    this.selectedType.set('all');
  }
  totalInventoryValue = computed(() =>
    this.allComponents().reduce((sum, c) => sum + (c.quantity * c.unitPrice), 0)
  );
}
