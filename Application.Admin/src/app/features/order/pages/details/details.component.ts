import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { CommonModule, DatePipe, NgClass } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { OrdersService } from '../../services/orders.service';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { StepsModule } from 'primeng/steps';
import { SelectModule } from 'primeng/select';
import { DividerModule } from 'primeng/divider';
import { IOrderDetails } from '../../interfaces/IOrderDetails';
import { OrderStore } from '../../store/order.soter';
import { IUpdateOrder } from '../../interfaces/IUpdateOrder';
import { CustomDialogService } from '@app/core/services/custom-dialog.service';
import { EditFormOrderComponent } from '../../components/edit-form-order/edit-form-order.component';
import { IOrderEditHistory } from '../../interfaces/IOrderEditHistory';
import { ToastService } from '@app/core/services/Toast.service';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { AccordionModule } from 'primeng/accordion';
interface IHandleStatus {
  name?: string;
  icon?: string;
  active: boolean;
}
@Component({
  selector: 'app-details',
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ButtonModule,
    CardModule,
    TableModule,
    TagModule,
    StepsModule,
    SelectModule,
    ConfirmDialogModule,
    DividerModule,
    NgClass,
    AccordionModule,
    DatePipe,
    ProgressSpinnerModule,
  ],
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss',
})
export class DetailsComponent implements OnInit {
  //#region  Injections
  orderService = inject(OrdersService);
  orderStore = inject(OrderStore);
  dialogService = inject(CustomDialogService);
  toastService = inject(ToastService);

  //#region

  //#endregion Signals
  order = computed<IOrderDetails | null>(() => this.orderStore.Order());
  orderStatuses = computed<string[]>(() => this.orderStore.orderStatuses()!);
  Status = signal<IHandleStatus[]>([]);
  Cancelled = computed(() => this.order()?.status === 'Cancelled');
  readonly Id = input<string>();
  showEditDialog = signal(false);
  editDto: IUpdateOrder = {};
  tailors: { id: string; name: string }[] = [];
  orderHistory = signal<IOrderEditHistory[]>([]);
  loadingHistory = signal(false);

  //#region computed

  // دالة لتجميع البيانات في الـ Component
  groupedHistory = computed(() => {
  const history = this.orderStore.orderChangedHistory() // التأكيد على نوع البيانات
  const groups: { editedByUserName: string; dateStr: string; date: Date; details: IOrderEditHistory[] }[] = [];

  if (!history || !Array.isArray(history)) return groups;

  history.forEach(item => {
    // الوصول للحقل بالحرف الكبير ChangedAt كما هو معرف في الـ Interface
    const rawDate = item.changedAt;
    let dateStr = '';
    let parsedDate: Date;

    if (rawDate) {
      if (rawDate instanceof Date) {
        parsedDate = rawDate;
      } else {
        // إذا كان قادماً من السيرفر كـ String (وهو المتوقع في الـ JSON)
        const strDate = String(rawDate).trim();
        // أخذ الجزء الخاص بالتاريخ فقط YYYY-MM-DD وتجاهل الوقت لتجنب مشاكل الصيغ المدمجة
        dateStr = strDate.split(' ')[0];
        parsedDate = new Date(dateStr);
      }
    } else {
      parsedDate = new Date();
    }

    // التحقق الاحتياطي في حال فشل المتصفح في قراءة النص كـ تاريخ صالح
    if (isNaN(parsedDate.getTime())) {
      parsedDate = new Date();
    }

    // توحيد صيغة المقارنة لليوم الواحد (YYYY-MM-DD)
    const finalDateStr = parsedDate.toISOString().split('T')[0];

    // البحث عن مجموعة موجودة بنفس اسم المستخدم ونفس اليوم
    const existingGroup = groups.find(g => g.editedByUserName === item.editedByUserName && g.dateStr === finalDateStr);

    if (existingGroup) {
      existingGroup.details.push(item);
    } else {
      groups.push({
        editedByUserName: item.editedByUserName,
        dateStr: finalDateStr,
        date: parsedDate,
        details: [item]
      });
    }
  });

  return groups;
});
  remainingDays = computed(() => {
    const currentOrder = this.order();
    if (!currentOrder) return '';

    const deliveryDate = new Date(currentOrder.deliveryAfter);
    const currentDate = new Date(); // يطابق عام 2026 الحالي

    const diffTime = deliveryDate.getTime() - currentDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return 'متأخر!';
    if (diffDays === 0) return 'التسليم اليوم';
    return `متبقي ${diffDays} أيام`;
  });
  //#endregion
  //#endregion

  //#region  Cycle Hook - Life Cycle
  ngOnInit(): void {
    this.handleStatus();
  }
  //#endregion

  //#region  Methods

  updateStatus(nextStatus: 'Pending' | 'InProgress' | 'Finished' | 'Cancelled'): void {
    if (this.order()) this.order()!.status = nextStatus;
  }

  openEditDialog() {
    this.dialogService.open(EditFormOrderComponent, {
      inputValues: { order: this.order() }, // تمرير الطلب الحالي
      header: `تعديل الطلب #${this.order()?.orderNumber}`,
    });
  }

  protected handleStatus(): IHandleStatus[] {
    const status: IHandleStatus[] = [];

    for (const orderStatus of this.orderStatuses()) {
      let icon = '';

      switch (orderStatus.toLowerCase()) {
        case 'pending':
          icon = 'pi pi-file-check';
          break;

        case 'inprogress':
          icon = 'pi pi-cog';
          break;

        case 'finished':
          icon = 'pi pi-box';
          break;

        case 'readyfordelivery':
          icon = 'pi pi-check';
          break;
        default:
          '';
      }

      status.push({
        name: orderStatus,
        icon,
        active: orderStatus.toLowerCase() === this.order()?.status.toLowerCase(),
      });

      if (orderStatus.toLocaleLowerCase() == 'cancelled') status.pop();
    }

    return status;
  }

  //#endregion
}
