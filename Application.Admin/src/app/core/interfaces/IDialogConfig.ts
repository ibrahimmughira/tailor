import { TemplateRef, Type } from '@angular/core';

export interface IDialogConfig<T = any> {
  header?: string;
  width: string;
  height?: string;
  modal?: boolean;
  dismissableMask?: boolean;
  closable?: boolean;
  closeOnEscape?: boolean;
  data?: T;                         // البيانات المرسلة للمكون
  styleClass?: string;              // كلاس Tailwind مخصص
  position?: 'center' | 'top' | 'bottom' | 'left' | 'right' | 'topleft' | 'topright' | 'bottomleft' | 'bottomright';
  // أزرار مخصصة
  footerTemplate?: TemplateRef<any>;
  // دوال استدعاء عند الإغلاق
  onClose?: (result?: any) => void;
}
