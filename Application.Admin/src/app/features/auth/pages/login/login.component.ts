import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';

import { AuthModule } from '../../auth-module';
import { FormBuilder, FormGroup } from '@angular/forms';
import { AuthService } from '@core/services/index';
import { LoginModel } from '../../models/login.model';

@Component({
  selector: 'app-login',
  imports: [AuthModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private messageService = inject(MessageService);
  private FB = inject(FormBuilder);
  // إنشاء النموذج التفاعلي
  loginForm: FormGroup = this.FB.group(new LoginModel());

  isLoading = false;

  async onSubmit(): Promise<void> {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    try {
      await this.authService.login(this.loginForm.value).subscribe((result) => {
        if (result.status)
          this.messageService.add({
            severity: 'success',
            summary: 'مرحباً بك',
            detail: 'تم تسجيل الدخول بنجاح',
          });
      });

      // this.router.navigate(['/dashboard']);
    } catch (error) {
      this.messageService.add({
        severity: 'error',
        summary: 'خطأ',
        detail: 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
      });
    } finally {
      this.isLoading = false;
    }
  }

  // دوال مساعدة للتحقق من الأخطاء في القالب
  get email() {
    return this.loginForm.get('email');
  }
  get password() {
    return this.loginForm.get('password');
  }
}
