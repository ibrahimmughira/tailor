import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject, Observable } from 'rxjs';

export type Theme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeSwitchService {
  private readonly STORAGE_KEY = 'app-theme';
  private currentTheme$ = new BehaviorSubject<Theme>('light');

  constructor(
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    const initialTheme = this.getInitialTheme();
    this.setTheme(initialTheme, false); // لا تكتب في localStorage ثانية
  }

  /** راقب تغيرات السمة */
  get theme$(): Observable<Theme> {
    return this.currentTheme$.asObservable();
  }

  get currentTheme(): Theme {
    return this.currentTheme$.value;
  }

  /** تبديل الوضع */
  toggle(): void {
    const next = this.currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(next);
  }

  /** ضبط الوضع مع حفظ التفضيل (احفظ في localStorage ما لم نطلب العكس) */
  setTheme(theme: Theme, save = true): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const html = this.document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }

    if (save) {
      localStorage.setItem(this.STORAGE_KEY, theme);
    }

    this.currentTheme$.next(theme);
  }

  /** استنتاج السمة الأولية من localStorage أو تفضيل النظام */
  private getInitialTheme(): Theme {
    if (!isPlatformBrowser(this.platformId)) return 'light';

    // 1. تفضيل محفوظ
    const stored = localStorage.getItem(this.STORAGE_KEY) as Theme | null;
    if (stored === 'light' || stored === 'dark') return stored;

    // 2. تفضيل النظام
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }
}
