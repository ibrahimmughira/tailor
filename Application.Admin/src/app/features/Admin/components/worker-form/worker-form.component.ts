import { Component, inject, input, Input, signal } from '@angular/core';
import { ICreateWorker, IUpdateWorker, IWorker } from '../../interface/IWorker';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { WorkersService } from '../../services/workers.service';
import { MessageService } from 'primeng/api';
import { AuthModule } from '@app/features/auth/auth-module';
import { SelectModule } from 'primeng/select';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { WorkerModel } from '../../models/Worker.model';
import { CustomDialogService } from '@app/core/services/custom-dialog.service';

@Component({
  selector: 'app-worker-form',
  imports: [AuthModule, SelectModule, ReactiveFormsModule],
  templateUrl: './worker-form.component.html',
  styleUrl: './worker-form.component.scss',
})
export class WorkerFormComponent {
  //#region injections
  dialogService = inject(CustomDialogService);
  config = inject(DynamicDialogConfig);
  workersService = inject(WorkersService);
  messageService = inject(MessageService);
  FB = inject(FormBuilder);
  //#endregion

  //#region  Signals
  Form = signal<FormGroup>(this.FB.group(new WorkerModel()));
  isEdit = signal<boolean>(false);
  userId: string | null = null;
  worker = input<IWorker>();
  workerInfo = signal<ICreateWorker>({} as ICreateWorker);
  //#endregion

  //#region constructor
  constructor() {
    if (this.worker()) {
      this.isEdit.set(true);
      this.workerInfo.update((e) => ({ ...e, ...this.worker() }));
    }
  }
  //#endregion
  //#region  Methods
  save() {
    if (this.isEdit()) {
      this.workersService.updateWorker(this.userId!, this.Form().value).subscribe({
        next: (res) => {
          this.messageService.add({ severity: 'success', summary: 'تم', detail: res.message });
          this.dialogService.ref?.close();
        },
        error: () =>
          this.messageService.add({ severity: 'error', summary: 'خطأ', detail: 'فشل التعديل' }),
      });
    } else {
      this.workersService.createWorker(this.Form().value).subscribe({
        next: (res) => {
          const Worker = res.data as IWorker;
          this.messageService.add({
            severity: 'success',
            summary: 'تم',
            detail: `تم إنشاء العامل ${Worker.fullName}`,
          });
          this.dialogService.ref?.close();
        },
        error: () =>
          this.messageService.add({ severity: 'error', summary: 'خطأ', detail: 'فشل الإضافة' }),
      });
    }
  }
  //#endregion
}
