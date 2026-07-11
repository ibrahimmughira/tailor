import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoadingService } from '@core/services/loading.service';

/**
 * مكون مؤشر التحميل
 * يعرض مؤشر تحميل عام عند إجراء طلبات HTTP
 */
@Component({
  selector: 'app-loading-spinner',
  imports: [CommonModule],
  template: `
    @if (loadingService.isLoading()) {
      <div
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        role="status"
        aria-live="polite"
        aria-label="جاري التحميل"
      >
        <div class="bg-white rounded-lg p-6 shadow-xl flex flex-col items-center gap-4">
          <div class="relative w-16 h-16">
            <div
              class="absolute inset-0 border-4 border-blue-200 rounded-full"
            ></div>
            <div
              class="absolute inset-0 border-4 border-blue-600 rounded-full border-t-transparent animate-spin"
            ></div>
          </div>
          <p class="text-gray-700 font-medium">جاري التحميل...</p>
        </div>
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoadingSpinnerComponent {
  protected readonly loadingService = inject(LoadingService);
}
