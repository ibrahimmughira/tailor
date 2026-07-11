import { Injectable, signal, effect, inject, PLATFORM_ID, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type ThemeMode = 'light' | 'dark';
export type ThemeColor = 'blue' | 'purple' | 'green' | 'orange' | 'pink' | 'red' | 'teal' | 'indigo' | 'amber';
export type BackgroundColor = 'default' | 'slate' | 'gray' | 'zinc' | 'neutral' | 'stone';

export interface ThemeConfig {
  mode: ThemeMode;
  color: ThemeColor;
  backgroundColor: BackgroundColor;
}

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  // Signals
  readonly themeMode = signal<ThemeMode>(this.getInitialTheme());
  readonly themeColor = signal<ThemeColor>(this.getInitialColor());
  readonly backgroundColor = signal<BackgroundColor>(this.getInitialBackgroundColor());
  
  readonly currentConfig = computed<ThemeConfig>(() => ({
    mode: this.themeMode(),
    color: this.themeColor(),
    backgroundColor: this.backgroundColor(),
  }));

  constructor() {
    if (!this.isBrowser) {
      return;
    }

    this.applyTheme();

    effect(() => {
      const mode = this.themeMode();
      const color = this.themeColor();
      const bgColor = this.backgroundColor();
      this.applyTheme();
      this.saveThemePreference({ mode, color, backgroundColor: bgColor });
    });
  }

  toggleTheme(): void {
    const newMode: ThemeMode = this.themeMode() === 'light' ? 'dark' : 'light';
    this.themeMode.set(newMode);
  }

  setTheme(mode: ThemeMode): void {
    this.themeMode.set(mode);
  }

  setColor(color: ThemeColor): void {
    this.themeColor.set(color);
  }

  setBackgroundColor(color: BackgroundColor): void {
    this.backgroundColor.set(color);
  }

  resetToDefaults(): void {
    this.themeMode.set('light');
    this.themeColor.set('blue');
    this.backgroundColor.set('default');
  }

  private getInitialTheme(): ThemeMode {
    if (!this.isBrowser) {
      return 'light';
    }

    const saved = this.getSavedTheme();
    if (saved?.mode) {
      return saved.mode;
    }

    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }

    return 'light';
  }

  private getInitialColor(): ThemeColor {
    if (!this.isBrowser) {
      return 'blue';
    }

    const saved = this.getSavedTheme();
    return saved?.color || 'blue';
  }

  private getInitialBackgroundColor(): BackgroundColor {
    if (!this.isBrowser) {
      return 'default';
    }

    const saved = this.getSavedTheme();
    return saved?.backgroundColor || 'default';
  }

  private applyTheme(): void {
    if (!this.isBrowser) {
      return;
    }

    const mode = this.themeMode();
    const color = this.themeColor();
    const bgColor = this.backgroundColor();
    const htmlElement = document.documentElement;
    const bodyElement = document.body;

    // Apply dark mode class
    if (mode === 'dark') {
      htmlElement.classList.add('dark');
    } else {
      htmlElement.classList.remove('dark');
    }

    // Remove all color classes
    htmlElement.classList.remove(
      'theme-blue',
      'theme-purple',
      'theme-green',
      'theme-orange',
      'theme-pink',
      'theme-red',
      'theme-teal',
      'theme-indigo',
      'theme-amber'
    );

    // Apply color class
    htmlElement.classList.add(`theme-${color}`);

    // Remove all background classes
    htmlElement.classList.remove(
      'bg-default',
      'bg-slate',
      'bg-gray',
      'bg-zinc',
      'bg-neutral',
      'bg-stone'
    );

    // Apply background class
    htmlElement.classList.add(`bg-${bgColor}`);

    // Update meta theme-color
    this.updateMetaThemeColor(mode === 'dark', color);
  }

  private updateMetaThemeColor(isDark: boolean, color: ThemeColor): void {
    if (!this.isBrowser) {
      return;
    }

    const colors: Record<ThemeColor, { light: string; dark: string }> = {
      blue: { light: '#3b82f6', dark: '#60a5fa' },
      purple: { light: '#a855f7', dark: '#c084fc' },
      green: { light: '#10b981', dark: '#34d399' },
      orange: { light: '#f97316', dark: '#fb923c' },
      pink: { light: '#ec4899', dark: '#f472b6' },
      red: { light: '#ef4444', dark: '#f87171' },
      teal: { light: '#14b8a6', dark: '#2dd4bf' },
      indigo: { light: '#6366f1', dark: '#818cf8' },
      amber: { light: '#f59e0b', dark: '#fbbf24' },
    };

    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      const colorValue = isDark ? colors[color].dark : colors[color].light;
      metaThemeColor.setAttribute('content', colorValue);
    }
  }

  private saveThemePreference(config: ThemeConfig): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.setItem('theme-config', JSON.stringify(config));
  }

  private getSavedTheme(): ThemeConfig | null {
    if (!this.isBrowser) {
      return null;
    }

    try {
      const saved = localStorage.getItem('theme-config');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  }
}
