import { NgIf } from '@angular/common';
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule,ButtonModule,IconFieldModule,InputIconModule,NgIf],
  templateUrl: './add-user.component.html',
  styleUrl: './add-user.component.scss',
  encapsulation: ViewEncapsulation.None
})
export class AddUserComponent implements OnInit {

  // تعريف النموذج والمسمى الوظيفي الافتراضي
  addUserForm!: FormGroup;
  selectedRole: 'tailor' | 'manager' = 'tailor';

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initForm();
  }

  /**
   * بناء هيكل النموذج والتحققات الأساسية لكل حقل
   */
  private initForm(): void {
    this.addUserForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: [this.selectedRole, [Validators.required]] // ربط الوظيفة الافتراضية داخل الفورم
    });
  }

  /**
   * دالة اختيار الوظيفة برمجياً عند ضغط الأدمن على الكارت التفاعلي
   * @param role 'tailor' | 'manager'
   */
  selectRole(role: 'tailor' | 'manager'): void {
    this.selectedRole = role;

    // تحديث القيمة فوراً داخل الفورم لضمان إرسالها للباك إند
    this.addUserForm.patchValue({ role: role });
    this.addUserForm.get('role')?.updateValueAndValidity();
  }

  /**
   * دالة إرسال البيانات (Submit)
   */
  onSubmit(): void {
    if (this.addUserForm.valid) {
      const formData = this.addUserForm.value;
      console.log('بيانات الموظف الجديد الجاهزة للإرسال للباك إند:', formData);

      // هنا يتم استدعاء الـ Service الخاصة بك لإرسال البيانات، مثال:
      // this.userService.createUser(formData).subscribe({ ... });

    } else {
      // تفعيل التحققات لإظهار الأخطاء إن وجدت
      this.addUserForm.markAllAsTouched();
    }
  }
}
