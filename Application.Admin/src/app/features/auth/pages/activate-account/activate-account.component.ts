import { NgClass } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ToastService } from '@app/core/services/Toast.service';
import { IActivateAccount } from '@app/features/Admin/interface/IActivateAccount';
import { ActivateStep1Model, ActivateStep2Model } from '@app/features/Admin/models/ActivateStep.model';
import { WorkersService } from '@app/features/Admin/services/workers.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';

@Component({
  selector: 'app-activate-account',
  imports: [ReactiveFormsModule, InputTextModule, PasswordModule, ButtonModule],
  templateUrl: './activate-account.component.html',
  styleUrl: './activate-account.component.scss',
})
export class ActivateAccountComponent {
    //#region injections
  private fb = inject(FormBuilder);
  private activationService = inject(WorkersService);
  private messageService = inject(ToastService);
  //#endregion

  //#region signals
  currentStep = signal(1);
  email = signal<string>('');
  step1Form = signal<FormGroup>(this.fb.group(new ActivateStep1Model()));
  step2Form = signal<FormGroup>(this.fb.group(new ActivateStep2Model()));
  isChecking = signal(false);
  isActivating = signal(false);
  //#endregion

  //#region methods
  checkEmail() {
    this.isChecking.set(true);
    const email = this.step1Form().get('email')!.value;
    this.activationService.checkEmail(email).subscribe({
      next: (res) => {
        this.isChecking.set(false);
        if (res.status) {
          this.email.set(email);
          this.currentStep.set(2);
        } else {
          this.messageService.error({ severity: 'error', summary: 'خطأ', detail: res.message });
        }
      },
      error: () => {
        this.isChecking.set(false);
        this.messageService.error({ severity: 'error', summary: 'خطأ', detail: 'فشل التحقق من البريد الإلكتروني' });
      }
    });
  }

  activate() {
    this.isActivating.set(true);
    const form = this.step2Form();
    const data: IActivateAccount = {
      email: this.email(),
      pin: form.get('pin')!.value,
      newPassword: form.get('newPassword')!.value
    };
    this.activationService.activate(data).subscribe({
      next: (res) => {
        this.isActivating.set(false);
        if (res.status) {
          this.messageService.success({ severity: 'success', summary: 'تم', detail: 'تم تفعيل الحساب، يمكنك تسجيل الدخول الآن' });
          this.currentStep.set(3);
        } else {
          this.messageService.error({ severity: 'error', summary: 'خطأ', detail: res.message });
        }
      },
      error: () => {
        this.isActivating.set(false);
        this.messageService.error({ severity: 'error', summary: 'خطأ', detail: 'فشل التفعيل' });
      }
    });
  }
  //#endregion

}
