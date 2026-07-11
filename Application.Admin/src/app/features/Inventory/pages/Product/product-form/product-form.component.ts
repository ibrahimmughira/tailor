import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IComponent } from '@app/features/Inventory/interfaces/IComponent';
import { IProduct } from '@app/features/Inventory/interfaces/product/IProduct';
import { ComponentService } from '@app/features/Inventory/services/component.service';
import { ProductService } from '@app/features/Inventory/services/product.service';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { CheckboxModule } from 'primeng/checkbox';
import { DividerModule } from 'primeng/divider';
import { FileUploadModule } from 'primeng/fileupload';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-product-form',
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
    CheckboxModule,
  ],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.scss',
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private messageService = inject(MessageService);
  private productService = inject(ProductService);
  private componentService = inject(ComponentService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  isEditMode = signal(false);
  productId: number | null = null;

  // قائمة المكونات المتاحة
  components = signal<IComponent[]>([]);

  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    imageUrl: [''],
    productComponents: this.fb.array([]),
    designOptions: this.fb.array([]),
  });

  get productComponentsArray(): FormArray {
    return this.form.get('productComponents') as FormArray;
  }

  get designOptionsArray(): FormArray {
    return this.form.get('designOptions') as FormArray;
  }

  ngOnInit(): void {
    this.loadComponents();

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode.set(true);
      this.productId = +idParam;
      this.loadProduct(this.productId);
    }
  }

  private loadComponents(): void {
    this.componentService.getAll().subscribe((comps) => {
      const Data = comps.data as IComponent[];
      this.components.set(Data);
    });
  }

  private loadProduct(id: number): void {
    this.productService.getById(id).subscribe((product) => {
      this.patchForm(product);
    });
  }

  private patchForm(product: IProduct): void {
    this.form.patchValue({
      name: product.name,
      description: product.description || '',
      imageUrl: product.imageUrl || '',
    });

    // مكونات المنتج
    this.productComponentsArray.clear();
    product.productComponents?.forEach((pc) => {
      this.addProductComponent(pc.componentId, pc.quantity, pc.isOptional);
    });

    // خيارات التصميم
    this.designOptionsArray.clear();
    product.designOptions?.forEach((option) => {
      this.addDesignOption(option);
    });
  }

  // ============ Product Components ============
  addProductComponent(componentId = 0, quantity = 1, isOptional = false) {
    const group = this.fb.group({
      componentId: [componentId, Validators.required],
      quantity: [quantity, [Validators.required, Validators.min(0.01)]],
      isOptional: [isOptional],
    });
    this.productComponentsArray.push(group);
  }

  removeProductComponent(index: number) {
    this.productComponentsArray.removeAt(index);
  }

  // ============ Design Options ============
  addDesignOption(existing?: any) {
    const group = this.fb.group({
      name: [existing?.name || '', Validators.required],
      optionType: [existing?.optionType || 'Select', Validators.required],
      isRequired: [existing?.isRequired || false],
      values: this.fb.array([]),
    });

    if (existing?.values) {
      existing.values.forEach((val: any) =>
        this.addDesignOptionValue(group.get('values') as FormArray, val),
      );
    }

    this.designOptionsArray.push(group);
  }

  removeDesignOption(index: number) {
    this.designOptionsArray.removeAt(index);
  }

  // Values inside a Design Option
  addDesignOptionValue(valuesArray: FormArray, existing?: any) {
    const valGroup = this.fb.group({
      value: [existing?.value || '', Validators.required],
      componentId: [existing?.componentId || null],
      additionalQuantity: [existing?.additionalQuantity || null],
      albums: this.fb.array([]),
    });

    if (existing?.albums) {
      existing.albums.forEach((alb: any) =>
        this.addAlbum(valGroup.get('albums') as FormArray, alb),
      );
    }

    valuesArray.push(valGroup);
  }

  removeDesignOptionValue(optionsIndex: number, valueIndex: number) {
    const valuesArray = this.designOptionsArray.at(optionsIndex).get('values') as FormArray;
    valuesArray.removeAt(valueIndex);
  }

  // Albums inside a Value
  addAlbum(albumsArray: FormArray, existing?: any) {
    const albGroup = this.fb.group({
      name: [existing?.name || '', Validators.required],
      description: [existing?.description || ''],
      thumbnailUrl: [existing?.thumbnailUrl || '', Validators.required],
    });
    albumsArray.push(albGroup);
  }

  removeAlbum(optionsIndex: number, valueIndex: number, albumIndex: number) {
    const valuesArray = this.designOptionsArray.at(optionsIndex).get('values') as FormArray;
    const albumsArray = valuesArray.at(valueIndex).get('albums') as FormArray;
    albumsArray.removeAt(albumIndex);
  }

  // ============ Save ============
  onSubmit() {
    if (this.form.invalid) {
      this.messageService.add({
        severity: 'error',
        summary: 'خطأ',
        detail: 'أكمل الحقول المطلوبة',
      });
      return;
    }

    const val = this.form.value;
    const dto: IProduct = {
      name: val.name || '',
      description: val.description || '',
      imageUrl: val.imageUrl || '',
      productComponents: (val.productComponents ?? []).map((pc: any) => ({
        componentId: pc.componentId,
        quantity: pc.quantity,
        isOptional: pc.isOptional,
      })) as any,
      designOptions: (val.designOptions ?? []).map((opt: any) => ({
        id: opt.id || 0,
        name: opt.name,
        optionType: opt.optionType,
        isRequired: opt.isRequired,
        values: (opt.values ?? []).map((v: any) => ({
          value: v.value,
          componentId: v.componentId || undefined,
          additionalQuantity: v.additionalQuantity || undefined,
          albums: (v.albums ?? []).map((a: any) => ({
            name: a.name,
            description: a.description,
            thumbnailUrl: a.thumbnailUrl,
          })),
        })),
      })),
    };

    const operation = this.isEditMode()
      ? this.productService.update(this.productId!, dto)
      : this.productService.create(dto);

    operation.subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'تم', detail: 'تم حفظ المنتج' });
        this.router.navigate(['/inventory/products']);
      },
      error: () =>
        this.messageService.add({ severity: 'error', summary: 'خطأ', detail: 'فشل الحفظ' }),
    });
  }

  onCancel() {
    this.router.navigate(['/inventory/products']);
  }
}
