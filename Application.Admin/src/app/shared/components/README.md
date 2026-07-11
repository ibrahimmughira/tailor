# Theme Components

مكونات نظام الثيمات - جاهزة للاستخدام في أي مكان في التطبيق.

## المكونات المتاحة

### 1. ThemeToggleComponent
زر بسيط للتبديل بين الوضع الفاتح والداكن.

```typescript
import { ThemeToggleComponent } from '@shared/components';

@Component({
  imports: [ThemeToggleComponent],
  template: `<app-theme-toggle />`
})
```

**المميزات:**
- أيقونات SVG متحركة
- انتقالات سلسة
- Accessibility كامل

---

### 2. ThemeColorPickerComponent
اختيار اللون من 9 ألوان متاحة.

```typescript
import { ThemeColorPickerComponent } from '@shared/components';

@Component({
  imports: [ThemeColorPickerComponent],
  template: `<app-theme-color-picker />`
})
```

**المميزات:**
- 9 ألوان مع تدرجات جميلة
- تأثيرات hover وactive
- مؤشر للون الحالي

---

### 3. ThemeModeSelectorComponent
اختيار الوضع: فاتح، داكن، أو النظام.

```typescript
import { ThemeModeSelectorComponent } from '@shared/components';

@Component({
  imports: [ThemeModeSelectorComponent],
  template: `<app-theme-mode-selector />`
})
```

**المميزات:**
- 3 أوضاع مع أيقونات
- تصميم responsive
- مؤشر للوضع النشط

---

### 4. ThemeSettingsComponent
لوحة إعدادات كاملة مع جميع الخيارات.

```typescript
import { ThemeSettingsComponent } from '@shared/components';

@Component({
  imports: [ThemeSettingsComponent],
  template: `<app-theme-settings />`
})
```

**المميزات:**
- اختيار الوضع واللون
- Presets جاهزة
- تصدير/استيراد الإعدادات
- إعادة تعيين للإعدادات الافتراضية
- إشعارات للعمليات

---

### 5. ThemePreviewComponent
معاينة الثيم قبل تطبيقه.

```typescript
import { ThemePreviewComponent } from '@shared/components';

@Component({
  imports: [ThemePreviewComponent],
  template: `
    <app-theme-preview 
      [mode]="'dark'" 
      [color]="'purple'"
      (apply)="onApply()"
    />
  `
})
```

**Inputs:**
- `mode: ThemeMode` - الوضع للمعاينة
- `color: ThemeColor` - اللون للمعاينة

**Outputs:**
- `apply: void` - عند الضغط على زر Apply

---

### 6. ThemeShowcaseComponent
صفحة عرض تجريبي شاملة لجميع المميزات.

```typescript
import { ThemeShowcaseComponent } from '@shared/components';

// في routes
{
  path: 'theme-demo',
  component: ThemeShowcaseComponent
}
```

**المميزات:**
- عرض جميع المكونات
- أمثلة على الاستخدام
- معلومات الإعدادات الحالية
- أمثلة على الأزرار والحقول

---

## أمثلة الاستخدام

### مثال 1: Header بسيط

```typescript
@Component({
  selector: 'app-header',
  imports: [ThemeToggleComponent],
  template: `
    <header class="header">
      <h1>My App</h1>
      <app-theme-toggle />
    </header>
  `,
  styles: `
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      background: var(--surface-card);
      border-bottom: 1px solid var(--surface-border);
    }
  `
})
export class HeaderComponent {}
```

### مثال 2: صفحة إعدادات

```typescript
@Component({
  selector: 'app-settings-page',
  imports: [ThemeSettingsComponent],
  template: `
    <div class="settings-page">
      <h1>Settings</h1>
      <section class="settings-section">
        <h2>Appearance</h2>
        <app-theme-settings />
      </section>
    </div>
  `,
  styles: `
    .settings-page {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem;
    }
    
    .settings-section {
      margin-top: 2rem;
    }
  `
})
export class SettingsPageComponent {}
```

### مثال 3: Sidebar مع خيارات سريعة

```typescript
@Component({
  selector: 'app-sidebar',
  imports: [ThemeToggleComponent, ThemeColorPickerComponent],
  template: `
    <aside class="sidebar">
      <nav>
        <!-- navigation items -->
      </nav>
      
      <div class="sidebar-footer">
        <div class="theme-controls">
          <app-theme-toggle />
          <app-theme-color-picker />
        </div>
      </div>
    </aside>
  `,
  styles: `
    .sidebar {
      display: flex;
      flex-direction: column;
      height: 100vh;
      background: var(--surface-card);
      border-right: 1px solid var(--surface-border);
    }
    
    .sidebar-footer {
      margin-top: auto;
      padding: 1rem;
    }
    
    .theme-controls {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
  `
})
export class SidebarComponent {}
```

### مثال 4: استخدام مع Dialog

```typescript
@Component({
  selector: 'app-theme-dialog',
  imports: [ThemeSettingsComponent],
  template: `
    <p-dialog 
      [(visible)]="visible" 
      header="Theme Settings"
      [modal]="true"
    >
      <app-theme-settings />
    </p-dialog>
  `
})
export class ThemeDialogComponent {
  visible = signal(false);
  
  open(): void {
    this.visible.set(true);
  }
}
```

## Styling Tips

### استخدام CSS Variables

```scss
.my-component {
  // الخلفية
  background: var(--surface-card);
  
  // النص
  color: var(--text-color);
  
  // الحدود
  border: 1px solid var(--surface-border);
  
  // الظل
  box-shadow: var(--shadow);
  
  // الانتقالات
  transition: all var(--transition-duration) ease;
  
  &:hover {
    background: var(--surface-hover);
  }
}
```

### الألوان الرئيسية

```scss
.primary-button {
  background: var(--primary-500);
  color: white;
  
  &:hover {
    background: var(--primary-600);
  }
  
  &:active {
    background: var(--primary-700);
  }
}
```

### الألوان الدلالية

```scss
.success-message {
  background: var(--success-light);
  color: var(--success-color);
  border: 1px solid var(--success-color);
}

.error-message {
  background: var(--danger-light);
  color: var(--danger-color);
  border: 1px solid var(--danger-color);
}
```

## Best Practices

1. **استخدم المكونات الجاهزة** بدلاً من إعادة بناء UI للثيمات
2. **استخدم CSS Variables** للألوان بدلاً من القيم الثابتة
3. **اختبر في جميع الأوضاع** (light/dark) والألوان
4. **تأكد من التباين** للنصوص والأزرار
5. **استخدم Signals** للتفاعل مع التغييرات

## Troubleshooting

### المكون لا يظهر بشكل صحيح

تأكد من استيراد المكون:

```typescript
import { ThemeToggleComponent } from '@shared/components';

@Component({
  imports: [ThemeToggleComponent], // ✅
  // ...
})
```

### الألوان لا تتغير

تأكد من استخدام CSS Variables:

```scss
// ❌ خطأ
background: #ffffff;

// ✅ صحيح
background: var(--surface-card);
```

### الثيم لا يُحفظ

تحقق من أن المتصفح يسمح بـ localStorage:

```typescript
// في theme.service.ts
private saveThemePreference(config: ThemeConfig): void {
  if (!this.isBrowser) return;
  
  try {
    localStorage.setItem('theme-config', JSON.stringify(config));
  } catch (error) {
    console.error('Failed to save theme:', error);
  }
}
```

---

للمزيد من المعلومات، راجع [THEME_SYSTEM.md](../../../THEME_SYSTEM.md)
