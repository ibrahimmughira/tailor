import { CommonModule } from '@angular/common';
import { Component, inject, input, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { PanelMenuModule } from 'primeng/panelmenu';
import { DrawerModule } from 'primeng/drawer';
import { ThemeSwitchService } from '@app/core/services/theme-switch.service';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule, PanelMenuModule, AvatarModule,DividerModule,CardModule,DrawerModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit {
  items: MenuItem[] = [];
  collapsed = input<boolean>(false);
  theme=inject(ThemeSwitchService);

  // معلومات مدير المصنع (يمكن جلبها من خدمة المصادقة لاحقاً)
  managerName = 'أحمد المصري';
  managerRole = 'مدير المصنع';
  factoryName = 'مصنع النيل للملابس';

  ngOnInit() {
    this.items = [
      // ================== الرئيسية ==================
      {
        label: 'الرئيسية',
        icon: 'pi pi-home',
        routerLink: [''],
      },

      // ================== الإنتاج ==================
      {
        label: 'الإنتاج',
        icon: 'pi pi-cog',
        items: [
          {
            label: 'لوحة الإنتاج اليومي',
            icon: 'pi pi-chart-line',
            routerLink: ['/production/daily'],
          },
          {
            label: 'مراحل التصنيع',
            icon: 'pi pi-sitemap',
            routerLink: ['/production/stages'],
          },
          {
            label: 'أوامر القص',
            icon: 'pi pi-scissors',
            routerLink: ['/production/cutting'],
          },
        ],
      },

      // ================== المخزون ==================
      {
        label: 'المخزون',
        icon: 'pi pi-box',
        items: [
          {
            label: 'المكونات',
            icon: 'pi pi-microsoft',
            routerLink: ['/components'],
          },
          {
            label: 'إضافة مكون',
            icon: 'pi pi-plus-circle',
            routerLink: ['components/create'],
          },
          {
            label: 'فئات المكونات',
            icon: 'pi pi-tags',
            routerLink: ['/categories'],
          },
          {
            label: 'مقاسات الملابس',
            icon: 'pi pi-sliders-h',
            routerLink: ['/garmentMeasurement'],
          },
          {
            label: 'خصائص الملابس',
            icon: 'pi pi-palette',
            routerLink: ['/garmentAttributes'], // سنبنيه قريباً
          },
        ],
      },

      // ================== الطلبيات ==================
      {
        label: 'الطلبيات',
        icon: 'pi pi-shopping-cart',
        items: [
          {
            label: 'طلبات العملاء',
            icon: 'pi pi-users',
            routerLink: ['/orders/customers'],
          },
          {
            label: 'طلبات التوريد',
            icon: 'pi pi-truck',
            routerLink: ['/orders/supply'],
          },
          {
            label: 'الشحنات',
            icon: 'pi pi-send',
            routerLink: ['/orders/shipments'],
          },
        ],
      },

      // ================== التقارير ==================
      {
        label: 'التقارير',
        icon: 'pi pi-chart-bar',
        items: [
          {
            label: 'تقارير الإنتاجية',
            icon: 'pi pi-percentage',
            routerLink: ['/reports/productivity'],
          },
          {
            label: 'تقارير مالية',
            icon: 'pi pi-dollar',
            routerLink: ['/reports/financial'],
          },
        ],
      },

      // ================== الموارد البشرية ==================
      {
        label: 'الموارد البشرية',
        icon: 'pi pi-id-card',
        routerLink: ['/hr'],
      },

      // ================== الإعدادات ==================
      {
        label: 'الإعدادات',
        icon: 'pi pi-cog',
        routerLink: ['/settings'],
      },
    ];
  }
}
