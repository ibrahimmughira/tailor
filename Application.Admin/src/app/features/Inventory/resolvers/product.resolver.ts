import { ResolveFn, Router } from '@angular/router';
import { IProduct } from '../interfaces/product/IProduct';
import { inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { catchError, map, of } from 'rxjs';

export const productResolver: ResolveFn<IProduct | null> = (route, state) => {
  const id = Number(route.paramMap.get('id'));
  if (isNaN(id)) return of(null);
  const service = inject(ProductService);
  const router = inject(Router);
  return service.getById(id).pipe(
    map((product) => product),
    catchError(() => {
      return of(null);
    }),
  );
};
