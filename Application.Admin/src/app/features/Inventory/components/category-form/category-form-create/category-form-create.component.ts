import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryType } from '@app/features/Inventory/Enums/CategoryType';
import { ICategory } from '@app/features/Inventory/interfaces/ICategory';
import { ICreateCategory } from '@app/features/Inventory/interfaces/ICreateCategory';
import { IUpdateCategory } from '@app/features/Inventory/interfaces/IUpdateCategory';
import { CategoryService } from '@app/features/Inventory/services/category.service';
import { ButtonModule } from 'primeng/button';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { SelectModule } from 'primeng/select';

@Component({
  selector: 'app-category-form-create',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    FloatLabelModule,
    MessageModule,
    ProgressSpinnerModule,
    SelectModule,
  ],
  templateUrl: './category-form-create.component.html',
  styleUrl: './category-form-create.component.scss',
  providers: [DynamicDialogConfig],
})
export class CategoryFormCreateComponent implements OnInit {
  private readonly ref = inject(DynamicDialogRef);
  private readonly config = inject(DynamicDialogConfig);
  private readonly service = inject(CategoryService);
  private readonly fb = inject(FormBuilder);

  readonly isEditMode = signal(false);
  readonly submitting = signal(false);

  protected categoryTypes = Object.values(CategoryType);

  form = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(200)]],
    type: [CategoryType, [Validators.required, Validators.maxLength(200)]],
  });
  ngOnInit(): void {
    const id = this.config.data?.categoryId;
    if (id) {
      this.isEditMode.set(true);
      this.loadCategory(id);
    }
  }

  private loadCategory(id: number) {
    this.service.getById(id).subscribe({
      next: (category) => {
        const Data = category.data as ICategory;
        this.form.patchValue({ name: Data.name });
      },
    });
  }

  submit() {
    if (this.form.invalid) return;
    const dto = {
      Name: this.form.value.name!.trim(),
      Type: CategoryType.Component,
    } as ICreateCategory;
    this.submitting.set(true);

    const request$ = this.isEditMode()
      ? this.service.update(this.config.data.categoryId, this.form.value as IUpdateCategory)
      : this.service.create(this.form.value as ICreateCategory);

    request$.subscribe({
      next: () => {
        this.submitting.set(false);
        this.ref.close(true); // نغلق مع إشارة نجاح
      },
      error: (err) => {
        this.submitting.set(false);

        this.ref.close(false);
      },
    });
  }

  close() {
    this.ref.close(false);
  }
}
