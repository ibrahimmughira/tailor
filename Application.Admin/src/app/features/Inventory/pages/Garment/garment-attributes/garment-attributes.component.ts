import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { CardModule } from 'primeng/card';
import { AccordionModule, AccordionPanel } from 'primeng/accordion';
import { InputNumberModule } from 'primeng/inputnumber';
import { CategoryService } from '@app/features/Inventory/services/category.service';
import { ComponentService } from '@app/features/Inventory/services/component.service';
import { GarmentAttributeService } from '@app/features/Inventory/services/garment-attribute.service';
import {
  ICreateGarmentAttribute,
  IGarmentAttribute,
} from '@app/features/Inventory/interfaces/Garment/IGarmentAttribute';
import { DividerModule } from 'primeng/divider';
import { FileUploadModule } from 'primeng/fileupload';
import { TagModule } from 'primeng/tag';
import { InventoryStore } from '@app/features/Inventory/stores/inventory.store';
import { HeaderComponent } from '@app/layouts/components/header/header.component';
import { PanelModule } from 'primeng/panel';
import { IComponent } from '@app/features/Inventory/interfaces/IComponent';

@Component({
  selector: 'app-garment-attributes',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToastModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    CardModule,
    AccordionModule,
    InputNumberModule,
    DividerModule,
    FileUploadModule,
    TagModule,
    PanelModule,
  ],
  templateUrl: './garment-attributes.component.html',
  styleUrl: './garment-attributes.component.scss',
})
export class GarmentAttributesComponent implements OnInit {
  private fb = inject(FormBuilder);
  private msg = inject(MessageService);
  private categoryService = inject(CategoryService);
  private componentService = inject(ComponentService);
  private attributeService = inject(GarmentAttributeService);
  private inventoryStore = inject(InventoryStore);
  // فئات الملابس (Garment)
  garmentCategories = signal<{ label: string; value: number }[]>([]);
  selectedCategoryId = signal<number | null>(null);

  // المكونات المتاحة للربط
  components = signal<{ label: string; value: number }[]>([]);

  // الخصائص الحالية للفئة المختارة
  attributes = signal<IGarmentAttribute[]>([]);

  // نموذج إضافة خاصية جديدة
  addForm = this.fb.group({
    name: ['', Validators.required],
    imageUrl: [''], // صورة رئيسية للخاصية (اختياري)
    options: this.fb.array([]),
  });

  // تخزين مؤقت لملفات الصور المختارة (لكل خيار)
  optionImageFiles = signal<(File | null)[]>([]);

  get optionsArray(): FormArray {
    return this.addForm.get('options') as FormArray;
  }

  ngOnInit(): void {
    // تحميل فئات الملابس
    this.garmentCategories.set(
      this.inventoryStore
        .Categories()
        .filter((c) => (c as any).type === 'Garment')
        .map((c) => ({ label: c.name, value: c.id })),
    );
    // تحميل المكونات
    this.componentService.getAll().subscribe((comps) => {
      const Data = comps.data as IComponent[];
      this.components.set(Data.map((c) => ({ label: c.name, value: c.id })));
    });
  }

  // عند تغيير الفئة المختارة
  onCategoryChange(catId: number) {
    this.selectedCategoryId.set(catId);
    this.loadAttributes(catId);
    // إعادة تعيين النموذج
    this.addForm.reset({ name: '', imageUrl: '' });
    this.optionsArray.clear();
    this.optionImageFiles.set([]);
  }

  private loadAttributes(catId: number) {
    this.attributeService.getByCategory(catId).subscribe((attrs) => {
      this.attributes.set(attrs);
    });
  }

  // ---- إدارة الخيارات ----
  addOption() {
    const group = this.fb.group({
      value: ['', Validators.required],
      componentId: [null as number | null],
      additionalQuantity: [null as number | null],
    });
    this.optionsArray.push(group);
    // أضف عنصراً فارغاً للملفات
    this.optionImageFiles.update((files) => [...files, null]);
  }

  removeOption(index: number) {
    this.optionsArray.removeAt(index);
    // أزل الملف المقابل
    const files = [...this.optionImageFiles()];
    files.splice(index, 1);
    this.optionImageFiles.set(files);
  }

  // عند اختيار صورة لخيار معين
  onOptionImageSelected(index: number, event: any) {
    const file = event.files[0] as File;
    if (file) {
      const files = [...this.optionImageFiles()];
      files[index] = file;
      this.optionImageFiles.set(files);
      // عرض معاينة محلية (يمكنك تخزينها في إشارة منفصلة إن أردت)
      // لكننا سنعتمد على أن المستخدم يعرف أنه اختار الصورة
    }
  }

  // ---- حفظ خاصية جديدة (مع الصور) ----
  saveAttribute() {
    if (this.addForm.invalid || !this.selectedCategoryId()) {
      this.msg.add({ severity: 'error', summary: 'خطأ', detail: 'أكمل البيانات المطلوبة' });
      return;
    }

    const val = this.addForm.value;
    const dto: ICreateGarmentAttribute = {
      name: val.name!,
      categoryId: this.selectedCategoryId()!,
      imageUrl: val.imageUrl || undefined,
      options: val.options!.map((o: any, i: number) => ({
        value: o.value,
        imageUrl: '', // ستملأ بالاسم بعد الرفع في الخلفية
        componentId: o.componentId ?? undefined,
        additionalQuantity: o.additionalQuantity ?? undefined,
      })),
    };

    // استدعاء الخدمة مع الملفات
    this.attributeService.create(dto, this.optionImageFiles()).subscribe({
      next: () => {
        this.msg.add({ severity: 'success', summary: 'تم', detail: 'تم إضافة الخاصية بنجاح' });
        this.loadAttributes(this.selectedCategoryId()!);
        // إعادة تعيين النموذج
        this.addForm.reset({ name: '', imageUrl: '' });
        this.optionsArray.clear();
        this.optionImageFiles.set([]);
      },
      error: () => {
        this.msg.add({ severity: 'error', summary: 'خطأ', detail: 'فشل إضافة الخاصية' });
      },
    });
  }

  // ---- حذف خاصية ----
  deleteAttribute(attrId: number) {
    this.attributeService.delete(attrId).subscribe({
      next: () => {
        this.msg.add({ severity: 'success', summary: 'تم', detail: 'تم حذف الخاصية' });
        this.loadAttributes(this.selectedCategoryId()!);
      },
      error: () => {
        this.msg.add({ severity: 'error', summary: 'خطأ', detail: 'فشل حذف الخاصية' });
      },
    });
  }

  // مساعد: الحصول على اسم المكون من القائمة
  getComponentName(componentId: number): string {
    return this.components().find((c) => c.value === componentId)?.label ?? `#${componentId}`;
  }

  getImageSrc(imageUrl: string): string {
    if (!imageUrl) return '';
    return imageUrl.startsWith('http') ? imageUrl : '../uploads/GarmentAttribute/' + imageUrl;
  }
}
