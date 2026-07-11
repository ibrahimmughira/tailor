import { inject } from '@angular/core';
import { ResolveFn, Router } from '@angular/router';
import { CategoryService } from '../services/category.service';
import { catchError, map, of } from 'rxjs';
import { ICategory } from '../interfaces/ICategory';
import { CategoryStore } from '../stores/category.store';
import { InventoryStore } from '../stores/inventory.store';

export const categoriesResolver: ResolveFn<ICategory[]> = (route, state) => {
  const categoryService = inject(CategoryService);
  const router = inject(Router);
  const inventoryStore = inject(InventoryStore);

  return categoryService.getAll().pipe(
    map((response: any) => {
      // إذا كانت الاستجابة مغلفة بـ Result<T>، نستخرج `data`، وإلا نعيدها كما هي
      const categories = response?.data !== undefined ? response.data : response;
      const DTO = categories as ICategory[];
      inventoryStore.Categories.set(DTO);
      return DTO;
    }),
    catchError(() => {
      // في حال الفشل، نوجه إلى صفحة المكونات مع رسالة خطأ (أو نعيد مصفوفة فارغة)
      return of([] as ICategory[]);
    }),
  );
};
