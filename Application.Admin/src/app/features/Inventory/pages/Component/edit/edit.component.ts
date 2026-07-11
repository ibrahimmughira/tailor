import { CommonModule } from '@angular/common';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ColorPickerModule } from 'primeng/colorpicker';
import { DividerModule } from 'primeng/divider';
import { FileUploadModule } from 'primeng/fileupload';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';

import { FormFieldType } from '@app/features/Inventory/Enums/FormFieldType';
import { UnitType } from '@app/features/Inventory/Enums/UnitType';
import { ICategory } from '@app/features/Inventory/interfaces/ICategory';
import { IComponent } from '@app/features/Inventory/interfaces/IComponent';
import { IUpdateComponent } from '@app/features/Inventory/interfaces/IUpdateComponent';
import { ComponentModel } from '@app/features/Inventory/models/Componentn.model';
import { CategoryService } from '@app/features/Inventory/services/category.service';
import { ComponentService } from '@app/features/Inventory/services/component.service';
import { IResult } from '@app/core/interfaces/IResult';
import { PanelModule } from 'primeng/panel';

@Component({
  selector: 'app-edit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    ToastModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    SelectModule,
    FileUploadModule,
    DividerModule,
    CardModule,
    TagModule,
    ColorPickerModule,
    TooltipModule,
    FormsModule,
    PanelModule
  ],
  templateUrl: './edit.component.html',
})
export class EditComponent implements OnInit {
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private categoryService = inject(CategoryService);
  private componentService = inject(ComponentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  categories = signal<ICategory[] | null>(null);
  formFieldTypes = Object.values(FormFieldType);
  unitTypes = Object.values(UnitType);
  components = signal<IComponent | null>(null);
  garmentCategories: { label: string; value: number }[] = [];
  selectedGarmentCategories: { label: string; value: number }[] = [];

  submitting = signal(false);

  // صورة
  imageFile = signal<File | null>(null);
  imagePreview = signal<string | null>(null);
  removeImage = signal(false);

  form = this.fb.group(new ComponentModel());

  get attributesArray(): FormArray {
    return this.form.get('attributes') as FormArray;
  }

  id = input<number>(0);

  ngOnInit(): void {
    const categoriesData = this.route.snapshot.data['categories'] as ICategory[] | null;
    this.categories.set(categoriesData);

    const componentData = this.route.snapshot.data['component'] as IResult<IComponent> | null;
    this.components.set(componentData?.data as IComponent);

    console.log('object :>> ', componentData);
    this.patchForm(componentData?.data as IComponent);
  }

  private patchForm(comp: IComponent): void {
    // ---- القيم الأساسية مع معالجة دفاعية ----
    this.form.patchValue({
      categoryId: comp.categoryId ?? 0,
      name: comp.name ?? '',
      quantity: comp.stockQuantity ?? 1,
      unit: comp.unit && this.unitTypes.includes(comp.unit) ? comp.unit : 'Piece', // قيمة افتراضية
      imageFileName: '', // لا نضع رابط الصورة هنا
    });

    // ---- معاينة الصورة ----
    if (comp.imageFileName) {
      // تأكد من أن الرابط يبدأ بـ /uploads/... إذا كان اسم ملف فقط
      const imgUrl = comp.imageFileName.startsWith('/')
        ? comp.imageFileName
        : `/uploads/components/${comp.imageFileName}`;
      this.imagePreview.set(imgUrl);
    } else {
      this.imagePreview.set(null);
    }

    // ---- الخصائص الديناميكية ----
    this.attributesArray.clear();
    if (comp.componentAttributes && comp.componentAttributes.length > 0) {
      comp.componentAttributes?.forEach((attr) => {
        let value = attr.attributeValues?.[0]?.value || '';
        let options: string[] = [];

        if (attr.dataType === FormFieldType.Select && value) {
          try {
            options = JSON.parse(value); // استعادة المصفوفة من النص
          } catch {
            // إذا كانت مخزّنة سابقاً بفاصلة، نتعامل معها
            options = value
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean);
          }
          // لا نعيد تعيين value هنا، بل نتركه فارغاً ليختار المستخدم قيمة
          value = '';
        }

        this.addAttribute(
          attr.name,
          attr.dataType as FormFieldType,
          value, // القيمة المختارة (فارغة مؤقتاً)
          options, // الخيارات المستعادة
        );
      });
    }
  }

  // ========== إدارة الخصائص ==========
  addAttribute(name = '', dataType = FormFieldType.String, value = '', options: string[] = []) {
    // إذا كان النوع Color ولم تُعطَ قيمة، نجعلها '#ffffff'
    if (dataType === FormFieldType.Color && !value) {
      value = '#ffffff';
    }
    const group = this.fb.group({
      name: [name, Validators.required],
      dataType: [dataType, Validators.required],
      value: [value],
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
      this.removeImage.set(false);
      const reader = new FileReader();
      reader.onload = (e: any) => this.imagePreview.set(e.target.result);
      reader.readAsDataURL(file);
    }
  }

  onRemoveCurrentImage() {
    this.imageFile.set(null);
    this.imagePreview.set(null);
    this.removeImage.set(true);
  }

  // ========== الحفظ ==========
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
    const dto: IUpdateComponent = {
      name: val.name!,
      imageFileName: '',
      categoryId: val.categoryId!,
      stockQuantity: val.quantity!,
      unit: val.unit!,
      unitPrice:val.unitPrice!,
      removeImage: this.removeImage(),
      componentAttributes: val.attributes.map((attr: any) => ({
        name: attr.name,
        dataType: attr.dataType,
        value: attr.value || '',
        options: attr.options || [],
      })),
    };

    this.submitting.set(true);
    this.componentService.update(this.id(), dto, this.imageFile() ?? undefined).subscribe({
      next: () => {
        this.submitting.set(false);
        this.messageService.add({
          severity: 'success',
          summary: 'تم',
          detail: 'تم تعديل المكوّن بنجاح',
        });
        this.router.navigate(['components']);
      },
      error: () => {
        this.submitting.set(false);
        this.messageService.add({ severity: 'error', summary: 'خطأ', detail: 'فشل تعديل المكوّن' });
      },
    });
  }

  onCancel() {
    this.router.navigate(['components']);
  }
}
