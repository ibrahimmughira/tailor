import {
  AfterContentInit,
  AfterRenderRef,
  Component,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { UpdateOrder } from '../../models/UpdateOrder.model';
import { InputTextModule } from 'primeng/inputtext';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MessageModule } from 'primeng/message';
import { FloatLabelModule } from 'primeng/floatlabel';
import { CommonModule } from '@angular/common';
import { InputNumberModule } from 'primeng/inputnumber';
import { OrderStore } from '../../store/order.soter';
import { TailorService } from '@app/features/Admin/services/tailor.service';
import { TailorStore } from '@app/features/Admin/stores/tailor.store';
import { ITailor } from '@app/core/interfaces/ITailor';
import { OrdersService } from '../../services/orders.service';
import { IOrder } from '../../interfaces/IOrder';
import { ToastService } from '@app/core/services/Toast.service';
import { form } from '@angular/forms/signals';
import { IOrderDetails } from '../../interfaces/IOrderDetails';

@Component({
  selector: 'app-edit-form-order',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    FloatLabelModule,
    MessageModule,
    ProgressSpinnerModule,
    SelectModule,
    DatePickerModule,
    InputNumberModule,
  ],
  templateUrl: './edit-form-order.component.html',
  styleUrl: './edit-form-order.component.scss',
})
export class EditFormOrderComponent implements OnInit {
  //#region Injection
  FB = inject(FormBuilder);
  OrderStore = inject(OrderStore);
  TailorService = inject(TailorService);
  TailorStore = inject(TailorStore);
  OrderService = inject(OrdersService);
  ToastService = inject(ToastService);
  //#endregion

  //#region  Signals
  Tailors = signal<ITailor[] | null>(null);
  Form = signal<FormGroup>(this.FB.group(new UpdateOrder()));
  OrderStatus = signal<string[]>([...this.OrderStore.orderStatuses()!]);
  readonly order = input.required<IOrder>();
  //#endregion

  //#region Life Cycle Hook - Life Cycle
  ngOnInit(): void {
    if (!this.TailorStore.Tailors()) {
      this.TailorService.getTailors().subscribe((result) => {
        var Tailors = result.data as ITailor[];
        this.TailorStore.Tailors.set(Tailors);
      });
    }
    this.patchValue();
  }

  //#endregion

  //#region  Methods

  Submit() {
    if (this.Form().valid) {
      this.OrderService.adminUpdateOrder(this.order().id, this.Form().value).subscribe((result) => {
        console.log('result :>> ', result);
      });
      var update = this.Form().value;
      this.OrderStore.Order.update((order) => ({
        ...order,
        ...update,
      }));
    }
  }

  private patchValue(): void {
    try {
      this.Form().patchValue({
        ...this.order(),
      });
      this.Form().controls['deliveryAfter'].setValue(
        this.order().deliveryAfter ? new Date(this.order().deliveryAfter) : null,
      );
    } catch {
      this.ToastService.warn({
        summary: 'Error',
      });
    }
  }

  //#endregion
}
