import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing-module';
import { Button, ButtonModule } from 'primeng/button';
import { Card } from 'primeng/card';
import { Checkbox } from 'primeng/checkbox';
import { InputText, InputTextModule } from 'primeng/inputtext';
import { Password, PasswordModule } from 'primeng/password';
import { Toast } from 'primeng/toast';
import { FormField } from '@angular/forms/signals';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';

const EXP = [
  CommonModule,
  AuthRoutingModule,
  RouterLink,
  FormField,
  InputText,
  Password,
  Button,
  Checkbox,
  Toast,
  Card,
  ReactiveFormsModule,
  ReactiveFormsModule,
  InputTextModule,
  PasswordModule,
  ButtonModule,
  NgOptimizedImage,
  MessageModule,
  ToastModule
];
@NgModule({
  declarations: [],
  imports: [...EXP],
  exports: [...EXP],
})
export class AuthModule {}
