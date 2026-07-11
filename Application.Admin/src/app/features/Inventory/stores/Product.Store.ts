import { Injectable, signal, computed, inject } from '@angular/core';
import { finalize } from 'rxjs';
import { ProductService } from '../services/product.service';
import { IProduct } from '../interfaces/product/IProduct';

interface State {
  data: IProduct[];
  loading: boolean;
  search: string;
}

@Injectable({ providedIn: 'root' })
export class ProductStore {
  private readonly service = inject(ProductService);

  private readonly state = signal<State>({ data: [], loading: false, search: '' });

  readonly data = computed(() => this.state().data);
  readonly loading = computed(() => this.state().loading);

  constructor() {
    this.load();
  }

  private patch(partial: Partial<State>) {
    this.state.update(s => ({ ...s, ...partial }));
  }

  load() {
    this.patch({ loading: true });
    this.service.getAll()
      .pipe(finalize(() => this.patch({ loading: false })))
      .subscribe(products => this.patch({ data: products }));
  }

  create(dto: IProduct) {
    this.patch({ loading: true });
    return this.service.create(dto).pipe(finalize(() => this.patch({ loading: false })));
  }

  update(id: number, dto: IProduct) {
    this.patch({ loading: true });
    return this.service.update(id, dto).pipe(finalize(() => this.patch({ loading: false })));
  }

  delete(id: number) {
    this.patch({ loading: true });
    return this.service.delete(id).pipe(finalize(() => this.patch({ loading: false })));
  }
}
