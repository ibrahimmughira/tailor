import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, signal } from '@angular/core';
import { AuthModule } from '../../auth-module';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { AuthService } from '@core/services/index';
import { FormGroup } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [AuthModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class RegisterComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private messageService = inject(MessageService);

  registerForm!: FormGroup;
  isLoading = true;
  termsDialogVisible = false;

  async onSubmit(): Promise<void> {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.messageService.add({
        severity: 'error',
        summary: 'خطأ',
        detail: 'يرجى تصحيح الأخطاء في النموذج',
      });
      return;
    }

    this.isLoading = true;
    const { fullName, email, password } = this.registerForm.value;

    try {
      await this.authService.register({
        fullName,
        email,
        password,
        factoryRole: 'operator',
      });
      this.messageService.add({
        severity: 'success',
        summary: 'تم بنجاح',
        detail: 'تم إنشاء الحساب. يمكنك الآن تسجيل الدخول',
      });
      this.router.navigate(['/login']);
    } catch (error) {
      this.messageService.add({
        severity: 'error',
        summary: 'خطأ',
        detail: 'فشل في إنشاء الحساب. يرجى المحاولة مرة أخرى',
      });
    } finally {
      this.isLoading = false;
    }
  }

  // دوال مساعدة للوصول إلى الحقول
  get fullName() {
    return this.registerForm.get('fullName');
  }
  get email() {
    return this.registerForm.get('email');
  }
  get password() {
    return this.registerForm.get('password');
  }
  get confirmPassword() {
    return this.registerForm.get('confirmPassword');
  }
  get acceptTerms() {
    return this.registerForm.get('acceptTerms');
  }
}
