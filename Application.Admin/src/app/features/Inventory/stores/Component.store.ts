import { Injectable, signal, computed, inject } from '@angular/core';
import { finalize } from 'rxjs';
import { ComponentService } from '../services/component.service';
import { IComponent } from '../interfaces/IComponent';
import { ICreateComponent } from '../interfaces/ICreateComponent';

export interface ComponentState {
  data: IComponent[];
  loading: boolean;
  search: string;
}

@Injectable({ providedIn: 'root' })
export class ComponentStore {
  private readonly service = inject(ComponentService);

  private readonly state = signal<ComponentState>({
    data: [],
    loading: false,
    search: '',
  });

  readonly data = computed(() => this.state().data);
  readonly loading = computed(() => this.state().loading);
  readonly search = computed(() => this.state().search);

  constructor() {
    this.load();
  }

  private patch(partial: Partial<ComponentState>) {
    this.state.update((s) => ({ ...s, ...partial }));
  }

  load() {
    this.patch({ loading: true });
    this.service
      .getAll()
      .pipe(finalize(() => this.patch({ loading: false })))
      .subscribe({
        next: (components) => {
          const Data = components.data as IComponent[];
          this.patch({ data: Data });
        },
      });
  }

  create(dto: ICreateComponent, file?: File) {
    this.patch({ loading: true });
    return this.service.create(dto, file).pipe(finalize(() => this.patch({ loading: false })));
  }

  update(id: number, dto: ICreateComponent, file?: File) {
    this.patch({ loading: true });
    // سنضيف update في الخدمة لاحقاً - الآن نستخدم create مؤقتاً للتجربة
    // أو نعدّل الخدمة لترسل PUT
    // لكننا سنستخدم update من ComponentService بعد تعديل الخدمة في Angular
    return this.service.update(id, dto, file).pipe(finalize(() => this.patch({ loading: false })));
  }

  delete(id: number) {
    this.patch({ loading: true });
    return this.service.delete(id).pipe(finalize(() => this.patch({ loading: false })));
  }

  refresh() {
    this.load();
  }
}
