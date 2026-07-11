import { Component, inject, input, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { WorkersService } from '../../services/workers.service';
import { IWorkerResetPassword } from '../../interface/IWorkerResetPassword';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { CustomDialogService } from '@app/core/services/custom-dialog.service';
import { ToastService } from '@app/core/services/Toast.service';
import { WorkerResetPasswordModel } from '../../models/WorderResetPassword.model';
import { IActivateAccount } from '../../interface/IActivateAccount';

@Component({
  selector: 'app-reset-worker-password',
  imports: [FormsModule, ButtonModule, InputTextModule, PasswordModule],
  templateUrl: './reset-worker-password.component.html',
  styleUrl: './reset-worker-password.component.scss',
})
export class ResetWorkerPasswordComponent {
  //#region injections
  private ref = inject(DynamicDialogRef);
  private customDialogService = inject(CustomDialogService);
  private config = inject(DynamicDialogConfig);
  private workersService = inject(WorkersService);
  private messageService = inject(ToastService);
  private FB = inject(FormBuilder);
  //#endregion

  //#region signals
  Form = signal<FormGroup>(this.FB.group(new WorkerResetPasswordModel()));
  userId = input<string>('');
  workerName = input<string>();
  step = signal<number>(1);
  adminPassword = signal<string>('');
  isVerifying = signal(false);
  result = signal<IActivateAccount | null>(null);
  //#endregion

  //#region methods
  verifyAdmin() {
    console.log('object :>> ', this.userId());
    this.isVerifying.set(true);
    this.Form().patchValue({
      UserId: this.userId(),
      AdminPassword: this.adminPassword(),
    });
    this.workersService.resetWorkerPassword(this.Form().value).subscribe({
      next: (res) => {
        this.isVerifying.set(false);
        var Data = res.data as IActivateAccount;
        if (res.status && res.data) {
          this.result.set(Data);
          this.step.set(2);
        } else {
          this.messageService.error({ severity: 'error', summary: 'خطأ', detail: res.message });
        }
      },
      error: () => {
        this.isVerifying.set(false);
        this.messageService.error({
          severity: 'error',
          summary: 'خطأ',
          detail: 'فشل التحقق من كلمة المرور',
        });
      },
    });
  }

  copyAndClose() {
    if (this.result()) {
      navigator.clipboard.writeText(this.result()!.pin);
      this.messageService.success({ severity: 'success', summary: 'تم', detail: 'تم نسخ رمز PIN' });
    }
    this.customDialogService.ref?.close();
    // this.ref.close(true);
  }
  //#endregion
}
