import { DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { IResult } from '@app/core/interfaces/IResult';
import { CustomDialogService } from '@app/core/services/custom-dialog.service';
import { ResetWorkerPasswordComponent } from '@app/features/Admin/components/reset-worker-password/reset-worker-password.component';
import { WorkerFormComponent } from '@app/features/Admin/components/worker-form/worker-form.component';
import { IWorker, WorkerType } from '@app/features/Admin/interface/IWorker';
import { WorkersService } from '@app/features/Admin/services/workers.service';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';

@Component({
  selector: 'app-workers-list',
  imports: [ButtonModule, TableModule, DatePipe],
  templateUrl: './workers-list.component.html',
  styleUrl: './workers-list.component.scss',
})
export class WorkersListComponent {
  //#region injections
  private workersService = inject(WorkersService);
  private dialogService = inject(CustomDialogService);
  private messageService = inject(MessageService);
  //#endregion

  //#region signals
  workers = signal<IWorker[]>([]);
  loading = signal(false);
  selectedType = signal<WorkerType | undefined>(undefined);
  workerTypes: WorkerType[] = ['Tailor', 'Cutter', 'Supervisor', 'Admin'];
  //#endregion

  //#region constructor
  constructor() {
    this.loadWorkers();
  }
  //#endregion

  //#region methods

  private loadWorkers() {
    this.loading.set(true);
    this.workersService.getWorkers(this.selectedType()).subscribe({
      next: (res) => {
        var Data = res.data as IWorker[];
        this.workers.set(Data);
        this.loading.set(false);
      },
      error: () => {
        this.messageService.add({ severity: 'error', summary: 'خطأ', detail: 'فشل تحميل العمال' });
        this.loading.set(false);
      },
    });
  }

  filterByType(type?: WorkerType) {
    this.selectedType.set(type);
    this.loadWorkers();
  }

  openForm(worker?: IWorker) {
    const ref = this.dialogService.open(WorkerFormComponent, {
      header: worker ? 'تعديل عامل' : 'إضافة عامل',
      inputValues: { worker }, // تمرر العامل الحالي للتعديل
    });

    ref.onClose.subscribe((result) => {
      if (result) this.loadWorkers(); // إعادة تحميل القائمة بعد الإغلاق
    });
  }

  deleteWorker(worker: IWorker) {
    if (!confirm(`هل أنت متأكد من حذف ${worker.fullName}؟`)) return;
    this.workersService.deleteWorker(worker.id).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'تم الحذف',
          detail: `تم حذف ${worker.fullName}`,
        });
        this.loadWorkers();
      },
      error: () =>
        this.messageService.add({ severity: 'error', summary: 'خطأ', detail: 'فشل الحذف' }),
    });
  }

  generateResetPin(worker: IWorker) {
    if (!confirm(`هل تريد توليد رمز PIN جديد لـ ${worker.fullName}؟`)) return;
    this.workersService.generateResetPin(worker.id).subscribe({
      next: (res) => {
        const pin = res.data as string;
        this.messageService.add({
          severity: 'success',
          summary: 'تم إنشاء الرمز',
          detail: `الرمز الجديد: ${pin}`,
          sticky: true,
          closable: true,
        });
        navigator.clipboard.writeText(pin);
      },
      error: () =>
        this.messageService.add({ severity: 'error', summary: 'خطأ', detail: 'فشل إنشاء الرمز' }),
    });
  }
  showActivationPin(worker: IWorker) {
    this.workersService.getWorker(worker.id).subscribe({
      next: (result) => {
        const Data = result.data as IWorker;
        const pin = Data.activationPin;
        console.log('pin :>> ', pin);
        if (pin) {
          this.messageService.add({
            severity: 'info',
            summary: 'رمز التفعيل',
            detail: `الرمز: ${pin}`,
            sticky: true,
            closable: true,
          });
          navigator.clipboard.writeText(pin);
        } else {
          this.messageService.add({
            severity: 'warn',
            summary: 'غير متوفر',
            detail: 'لا يوجد رمز تفعيل نشط لهذا العامل',
          });
        }
      },
      error: () =>
        this.messageService.add({
          severity: 'error',
          summary: 'خطأ',
          detail: 'فشل جلب البيانات',
        }),
    });
  }
  openResetPasswordDialog(worker: IWorker) {
    this.dialogService.open(ResetWorkerPasswordComponent, {
      header: `إعادة تعيين كلمة المرور - ${worker.fullName}`,
      inputValues: { userId: worker.id, workerName: worker.fullName },
    });
  }

  translateType(type: string): string {
    const translations: { [key: string]: string } = {
      Tailor: 'خياط',
      Cutter: 'قاصّ قماش',
      Supervisor: 'مشرف إنتاج',
      Admin: 'مدير النظام',
    };
    return translations[type] || type;
  }
  //#endregion
}
