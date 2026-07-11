import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MeasurementType } from '@app/features/Inventory/Enums/MeasurementType';
import { ICreateGarmentMeasurement } from '@app/features/Inventory/interfaces/Garment/ICreateGarmentMeasurement';
import { ICategory } from '@app/features/Inventory/interfaces/ICategory';
import { CategoryService } from '@app/features/Inventory/services/category.service';
import { GarmentMeasurementService } from '@app/features/Inventory/services/garment-measurement.service';
import { InventoryStore } from '@app/features/Inventory/stores/inventory.store';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { PickListModule } from 'primeng/picklist';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-garment-measurement',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToastModule,
    ButtonModule,
    SelectModule,
    CardModule,
    PickListModule,

  ],
  templateUrl: './garment-measurement.component.html',
  styleUrl: './garment-measurement.component.scss',
})
export class GarmentMeasurementComponent implements OnInit {
  mockGarmentMeasurements = [
    { id: 1, categoryId: 1001, categoryName: 'جلباب', measurements: ['Shoulders', 'Hip'] },
    { id: 2, categoryId: 1002, categoryName: 'بنطال', measurements: ['Hip', 'Knee'] },
  ];

  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private categoryService = inject(CategoryService);
  private garmentService = inject(GarmentMeasurementService);
  private inventoryStore = inject(InventoryStore);
  garmentCategories = signal<{ label: string; value: number }[]>([]);

  selectedCategoryId = signal<number | null>(null);

  // جميع المقاسات الممكنة
  allMeasurements: string[] = Object.values(MeasurementType);

  // نموذج pickList (يُربط عبر ngModel)
  pickListModel: { source: string[]; target: string[] } = {
    source: [...this.allMeasurements],
    target: [],
  };

  form = this.fb.group({
    categoryId: [null as number | null, Validators.required],
  });

  ngOnInit(): void {
    this.garmentCategories.set(
      this.inventoryStore
        .Categories()
        .filter((c) => (c as any).type === 'Garment')
        .map((c) => ({ label: c.name, value: c.id })),
    );

    // this.categoryService.getAll().subscribe((cats) => {
    //   const garments = cats.data
    //     .filter((c) => (c as any).type === 'Garment')
    //     .map((c) => ({ label: c.name, value: c.id }));
    // });
  }

  onCategoryChange(categoryId: number) {
    this.selectedCategoryId.set(categoryId);
    this.garmentService.getByCategoryId(categoryId).subscribe({
      next: (entity) => {
        const target = entity?.measurements ? [...entity.measurements] : [];
        // المصدر = كل المقاسات عدا الموجودة في الهدف
        const source = this.allMeasurements.filter((m) => !target.includes(m));
        this.pickListModel = { source, target };
      },
      error: () => {
        // في حال عدم وجود بيانات، نعيد القائمة فارغة
        this.pickListModel = { source: [...this.allMeasurements], target: [] };
      },
    });
  }

  saveMeasurements() {
    const catId = this.selectedCategoryId();
    if (!catId) return;

    const dto = {
      categoryId: catId,
      measurements: this.pickListModel.target,
    };

    this.garmentService.createOrUpdate(dto).subscribe({
      next: () =>
        this.messageService.add({ severity: 'success', summary: 'تم', detail: 'تم حفظ المقاسات' }),
      error: () =>
        this.messageService.add({ severity: 'error', summary: 'خطأ', detail: 'فشل الحفظ' }),
    });
  }

  getImageSrc(imageUrl: string): string {
    if (!imageUrl) return '';
    return imageUrl.startsWith('http') ? imageUrl : '../uploads/Sizes/' + imageUrl;
  }
  getSelectedCategoryName(): string {
    const cat = this.garmentCategories().find((c) => c.value === this.selectedCategoryId());
    return cat ? cat.label : '';
  }
}
