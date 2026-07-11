import { ResolveFn, Router } from '@angular/router';
import { ComponentService } from '../services/component.service';
import { inject } from '@angular/core';
import { catchError, map, of } from 'rxjs';
import { IComponent } from '../interfaces/IComponent';
import { IResult } from '@app/core/interfaces/IResult';

export const componentResolver: ResolveFn<IResult<IComponent> | null> = (route, state) => {
  const componentService = inject(ComponentService);
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  if (isNaN(id)) {
    router.navigate(['components']);
    return of(null);
  }

  return componentService.getById(id).pipe(
    map((comp) => comp),
    catchError(() => {
      return of(null);
    }),
  );
};
