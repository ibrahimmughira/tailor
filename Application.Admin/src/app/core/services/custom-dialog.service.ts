import {
  ApplicationRef,
  createComponent,
  EnvironmentInjector,
  inject,
  Injectable,
  signal,
  Type,
} from '@angular/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { DialogService, DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CustomDialogService {
  private dialogRef = inject(DynamicDialogRef);
  ref: DynamicDialogRef | undefined;
  config = signal<DynamicDialogConfig>({});

  private dialogService = inject(DialogService);
  private appRef = inject(ApplicationRef);
  private injector = inject(EnvironmentInjector);
  private readonly messageService = inject(MessageService);

  constructor() {}

  open<T>(
    componentType: Type<T>,
    config: DynamicDialogConfig = this.defaultConfig,
  ): DynamicDialogRef {
    return (
      this.dialogService.open(componentType, {
        header: config.header ?? 'Select a Product',
        inputValues: config.inputValues,
        ...this.defaultConfig,
      }) ?? this.dialogRef
    );
  }

  private defaultConfig: Partial<DynamicDialogConfig> = {
    width: '600px',
    modal: true,
    dismissableMask: true,
    closable: true,
    closeOnEscape: true,
    styleClass: 'custom-dialog', // سنخصصه بـ Tailwind
    position: 'center',
    breakpoints: {
      '960px': '75vw',
      '640px': '90vw',
    },
    ...this.config,
  };
}
