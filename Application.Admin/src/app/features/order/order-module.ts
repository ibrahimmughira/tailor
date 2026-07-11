import { NgModule } from '@angular/core';

import { OrderRoutingModule } from './order-routing-module';
import { Component, computed, signal } from '@angular/core';

@NgModule({
  declarations: [Component, OrderRoutingModule],
  imports: [Component, OrderRoutingModule],
  exports: [Component, OrderRoutingModule]
})
export class OrderModule { }
