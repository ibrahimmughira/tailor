import { CommonModule, JsonPipe } from '@angular/common';
import { Component, ElementRef, inject, OnInit, signal, viewChild, ViewChild } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FormFieldType } from '@app/features/Inventory/Enums/FormFieldType';
import { ICategory } from '@app/features/Inventory/interfaces/ICategory';
import { ICreateComponent } from '@app/features/Inventory/interfaces/ICreateComponent';
import { CategoryService } from '@app/features/Inventory/services/category.service';
import { ComponentService } from '@app/features/Inventory/services/component.service';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { DividerModule } from 'primeng/divider';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { FileUploadModule } from 'primeng/fileupload';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { ColorPickerModule } from 'primeng/colorpicker';
import { CardModule } from 'primeng/card';
import { ChipModule } from 'primeng/chip';
import { UnitType } from '@app/features/Inventory/Enums/UnitType';
import { ComponentModel } from '@app/features/Inventory/models/Componentn.model';
import { ActivatedRoute, Router } from '@angular/router';
import { IComponent } from '@app/features/Inventory/interfaces/IComponent';
import { TagModule } from 'primeng/tag';
import { IResult } from '@app/core/interfaces/IResult';
import { PickListModule } from 'primeng/picklist';
import { InventoryStore } from '@app/features/Inventory/stores/inventory.store';
import { CategoryType } from '@app/features/Inventory/Enums/CategoryType';
import { PanelModule } from 'primeng/panel';

@Component({
  selector: 'app-create',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ToastModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    SelectModule,
    FileUploadModule,
    DividerModule,
    TooltipModule,
    ColorPickerModule,
    DividerModule,
    CardModule,
    ChipModule,
    TagModule,
    FormsModule,
    PickListModule,
    PanelModule
  ],
  templateUrl: './create.component.html',
  styleUrl: './create.component.scss',
})
export class CreateComponent implements OnInit {
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private componentService = inject(ComponentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private inventoryStore = inject(InventoryStore);
  categories = signal<ICategory[]>([]);

  formFieldTypes = Object.values(FormFieldType);
  unitTypes = Object.values(UnitType);

  garmentCategories = signal<{ label: string; value: number }[]>([]);
  selectedGarmentCategories: { label: string; value: number }[] = [];

  // حالة الصورة
  imageFile = signal<File | null>(null);
  imagePreview = signal<string | null>(null);

  form = this.fb.group(new ComponentModel());

  get attributesArray(): FormArray {
    return this.form.get('attributes') as FormArray;
  }

  ngOnInit(): void {
    if (this.inventoryStore.Categories()) {
      this.categories.set(
        this.inventoryStore.Categories().filter((e) => e.type == CategoryType.Component),
      );
      this.garmentCategories.set(
        this.inventoryStore
          .Categories()
          .filter((e) => e.type == CategoryType.Garment)
          .map((e) => {
            return { label: e.name, value: e.id };
          }),
      );
    } else {
      this.messageService.add({ severity: 'error', summary: 'خطأ', detail: 'تعذر تحميل الفئات' });
    }
  }

  // ========== الخصائص الديناميكية ==========

  addAttribute(name = '', dataType = FormFieldType.String, value = '', options: string[] = []) {
    if (dataType === FormFieldType.Color && !value) {
      value = '#ffffff';
    }
    const group = this.fb.group({
      name: [name, Validators.required],
      dataType: [dataType, Validators.required],
      value: [
        value,
        dataType === FormFieldType.Select && options.length > 0 ? Validators.required : [],
      ],
      options: [options],
      optionsInput: [options.join(', ')],
    });
    this.attributesArray.push(group);
  }

  removeAttribute(index: number) {
    this.attributesArray.removeAt(index);
  }

  onOptionsInput(index: number, event: Event) {
    const input = event.target as HTMLInputElement;
    const text = input.value;
    const opts = text
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const group = this.attributesArray.at(index) as FormGroup;
    group.patchValue({ options: opts, optionsInput: text });
  }

  // ========== الصورة ==========
  onImageUpload(event: any) {
    const file = event.files[0];
    if (file) {
      this.imageFile.set(file);
      const reader = new FileReader();
      reader.onload = (e: any) => this.imagePreview.set(e.target.result);
      reader.readAsDataURL(file);
    }
  }

  onClearImage() {
    this.imageFile.set(null);
    this.imagePreview.set(null);
  }

  // ========== الإرسال ==========
  onSubmit() {
    if (this.form.invalid) {
      this.messageService.add({
        severity: 'error',
        summary: 'خطأ',
        detail: 'الرجاء ملء الحقول المطلوبة',
      });
      return;
    }

    const val = this.form.value;
    const dto: ICreateComponent = {
      name: val.name!,
      imageFileName: '', // الخادم سيحدد الاسم
      categoryId: val.categoryId!,
      stockQuantity: val.quantity!,
      unit: val.unit!,
      unitPrice: val.unitPrice!,
      componentAttributes: val.attributes.map((attr: any) => {
        const valueToSend =
          attr.dataType === FormFieldType.Select && attr.options?.length
            ? JSON.stringify(attr.options) // ← تحويل المصفوفة إلى نص JSON
            : attr.value || '';
        return {
          name: attr.name,
          dataType: attr.dataType,
          value: valueToSend,
          options: attr.options || [],
        };
      }),
      GarmentIds: this.selectedGarmentCategories.map((c) => c.value),
    };

    const file = this.imageFile();

    this.componentService.create(dto, file ?? undefined).subscribe({
      next: (created) => {
        this.messageService.add({
          severity: 'success',
          summary: 'تم',
          detail: 'تم حفظ المكوّن بنجاح',
        });
        // إعادة تعيين النموذج
        this.form.reset({
          categoryId: 0,
          name: '',
          quantity: 1,
          unit: UnitType.Piece,
          imageFileName: '',
        });
        this.attributesArray.clear();
        this.onClearImage();
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'خطأ',
          detail: 'فشل حفظ المكوّن',
        });
      },
    });
  }
  onGarmentCategoryMove(event: any) {
    // event.items يحتوي على القائمة المحدثة
    this.selectedGarmentCategories = event.target;
    this.garmentCategories = event.source;
  }
  onCancel() {
    this.router.navigate(['components']);
  }
}
