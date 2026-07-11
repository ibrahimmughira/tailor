import { CommonModule } from '@angular/common';
import { Component, computed, EventEmitter, input, Input, output, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { InputTextModule } from 'primeng/inputtext';
import { MenuModule } from 'primeng/menu';
import { TooltipModule } from 'primeng/tooltip';
import { PopoverModule } from 'primeng/popover';
interface Notification {
  title: string;
  description: string;
  time: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    RouterModule,
    AvatarModule,
    BadgeModule,
    MenuModule,
    InputTextModule,
    TooltipModule,
    FormsModule
    , PopoverModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})

export class HeaderComponent {
  // ========== المدخلات والمخرجات كـ Signals ==========
  collapsed = input<boolean>(false);
  toggleSidebar = output<void>();

  // ========== حالة المستخدم (يمكن أن تكون من خدمة باستخدام toSignal) ==========
  user = signal({
    name: 'أحمد المصري',
    role: 'مدير المصنع',
    avatar: null as string | null
  });

  // الأحرف الأولى محسوبة تلقائياً
  userInitials = computed(() => 
    this.user().name.split(' ').map(n => n[0]).join('').slice(0, 2)
  );

  // ========== البحث ==========
  searchTerm = signal('');

  // ========== الإشعارات ==========
  notifications = signal<Notification[]>([
    { 
      title: 'أمر قص جديد', 
      description: 'تم إنشاء أمر قص #123', 
      time: 'منذ 10 دقائق', 
      icon: 'pi pi-scissors', 
      color: 'bg-blue-100 text-blue-600' 
    },
    { 
      title: 'نقص في المخزون', 
      description: 'قماش قطني أبيض أقل من الحد الأدنى', 
      time: 'منذ ساعة', 
      icon: 'pi pi-exclamation-triangle', 
      color: 'bg-yellow-100 text-yellow-600' 
    },
    { 
      title: 'شحنة جاهزة', 
      description: 'الشحنة #456 جاهزة للتسليم', 
      time: 'منذ 3 ساعات', 
      icon: 'pi pi-check-circle', 
      color: 'bg-green-100 text-green-600' 
    }
  ]);

  notificationCount = computed(() => this.notifications().length);

  // ========== قائمة المستخدم ==========
  userMenuItems = signal<MenuItem[]>([
    {
      label: 'الملف الشخصي',
      icon: 'pi pi-user-edit',
      routerLink: ['/profile']
    },
    {
      label: 'الإعدادات',
      icon: 'pi pi-cog',
      routerLink: ['/settings']
    },
    {
      separator: true
    },
    {
      label: 'تسجيل الخروج',
      icon: 'pi pi-sign-out',
      command: () => this.logout()
    }
  ]);

  // ========== الدوال ==========
  toggle() {
  this.toggleSidebar.emit();
  }

  onSearch() {
    console.log('Searching for:', this.searchTerm());
    // توجيه أو استدعاء خدمة بحث
  }

  logout() {
    console.log('تسجيل الخروج');
    // استدعاء خدمة المصادقة
  }

  markAllAsRead() {
    // منطق تحديد الكل كمقروء
    this.notifications.set([]); // مثال بسيط
  }
}