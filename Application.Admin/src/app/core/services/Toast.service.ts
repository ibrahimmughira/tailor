import { Injectable } from '@angular/core';
import { MessageService, ToastMessageOptions } from 'primeng/api';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  constructor(private messageService: MessageService) {}

  success(option: ToastMessageOptions = { severity: 'success', life: 4000 }) {
    this.show(option);
  }

  error(option: ToastMessageOptions = { severity: 'error', life: 4000 }) {
    this.show(option);
  }

  info(option: ToastMessageOptions = { severity: 'info', life: 4000 }) {
    this.show(option);
  }

  warn(option: ToastMessageOptions = { severity: 'warn', life: 4000 }) {
    this.show(option);
  }
  secondary(option: ToastMessageOptions = { severity: 'secondary' }) {
    this.show(option);
  }

  contrast(option: ToastMessageOptions = { severity: 'contrast', life: 4000 }) {
    this.show(option);
  }

  private show(option: ToastMessageOptions) {
    this.messageService.add(option);
  }

  clear() {
    this.messageService.clear();
  }
}
