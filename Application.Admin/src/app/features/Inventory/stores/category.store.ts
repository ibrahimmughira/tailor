import { computed, inject, Injectable, signal } from "@angular/core";
import { CategoryService } from "../services/category.service";
import { finalize } from "rxjs";
import { IPagedResponse } from "@app/core/interfaces/IPagedResponse";
import { ICreateCategory } from "../interfaces/ICreateCategory";
import { IUpdateCategory } from "../interfaces/IUpdateCategory";
import { ICategory } from "../interfaces/ICategory";
import { ICategoryState } from "../interfaces/ICategoryState";
import { IResult } from "@app/core/interfaces/IResult";

@Injectable({ providedIn: 'root' })
export class CategoryStore {
  private readonly service = inject(CategoryService);

  // --- State ---
  private readonly state = signal<ICategoryState>({
    data: [],
    pageNumber: 1,
    pageSize: 10,
    totalRecords: 0,
    totalPages: 0,
    loading: false,
    search: '',
  });

  // --- Selectors (computed) ---
  readonly data = computed(() => this.state().data);
  readonly pageNumber = computed(() => this.state().pageNumber);
  readonly pageSize = computed(() => this.state().pageSize);
  readonly totalRecords = computed(() => this.state().totalRecords);
  readonly totalPages = computed(() => this.state().totalPages);
  readonly loading = computed(() => this.state().loading);
  readonly search = computed(() => this.state().search);

  constructor() {
    this.load(); // تحميل أولي
  }

  private patch(partial: Partial<ICategoryState>) {
    this.state.update((s) => ({ ...s, ...partial }));
  }

  // --- Actions ---
  load(pageNumber?: number, pageSize?: number, search?: string) {
    const pn = pageNumber ?? this.pageNumber();
    const ps = pageSize ?? this.pageSize();
    const s = search ?? this.search();

    this.patch({ loading: true });

    this.service
      .getPaged(pn, ps, s)
      .pipe(finalize(() => this.patch({ loading: false })))
      .subscribe({
        next: (res: IResult<ICategory>) => {
          const Data=res.data as ICategory[]
          this.patch({
            data: Data,
            pageNumber: res.pageNumber,
            pageSize: res.pageSize,
            totalRecords: res.totalRecords,
            totalPages: res.totalPages,
            search: s,
          });
        },
      });
  }

  setSearch(search: string) {
    this.load(1, this.pageSize(), search); // يعيد من الصفحة الأولى
  }

  create(dto: ICreateCategory) {
    this.patch({ loading: true });
    return this.service.create(dto).pipe(
      finalize(() => this.patch({ loading: false }))
    );
  }

  update(id: number, dto: IUpdateCategory) {
    this.patch({ loading: true });
    return this.service.update(id, dto).pipe(
      finalize(() => this.patch({ loading: false }))
    );
  }

  delete(id: number) {
    this.patch({ loading: true });
    return this.service.delete(id).pipe(
      finalize(() => this.patch({ loading: false }))
    );
  }

  refresh() {
    this.load(); // يعيد تحميل الصفحة الحالية
  }
}
