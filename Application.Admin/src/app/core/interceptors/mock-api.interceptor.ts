import { HttpInterceptorFn, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { of, throwError, delay } from 'rxjs';
import {
  mockCategories,
  mockComponents,
} from '@features/Inventory/mocks/category-component-mock.data';
import { ICategory } from '@app/features/Inventory/interfaces/ICategory';
import { IPagedResponse } from '../interfaces/IPagedResponse';
import { IComponent } from '@app/features/Inventory/interfaces/IComponent';
import { mockProducts } from '@app/features/Inventory/mocks/product-mock.data';
import { IProduct } from '@app/features/Inventory/interfaces/product/IProduct';

const DELAY_MS = 300;

function getPath(url: string): string {
  try {
    return new URL(url, 'http://localhost').pathname;
  } catch {
    return url;
  }
}

function getQuery(url: string): string {
  try {
    return new URL(url, 'http://localhost').search.replace('?', '');
  } catch {
    return '';
  }
}

function getParam(query: string, key: string): string | null {
  return new URLSearchParams(query).get(key);
}

export const mockApiInterceptor: HttpInterceptorFn = (req, next) => {
  const path = getPath(req.url);
  const query = getQuery(req.urlWithParams);

  console.log('[Mock]', req.method, path, query ? '?' + query : '');

  // ==================== الفئات ====================
  // if (path.startsWith('/api/categories')) {
  //   // GET all (بدون ترقيم)
  //   if (req.method === 'GET' && !path.match(/\/\d+$/) && !query.includes('pageNumber')) {
  //     return of(new HttpResponse({ status: 200, body: [...mockCategories] })).pipe(delay(DELAY_MS));
  //   }
  //   // GET paged
  //   if (req.method === 'GET' && !path.match(/\/\d+$/) && query.includes('pageNumber')) {
  //     const page = +(getParam(query, 'pageNumber') || 1);
  //     const size = +(getParam(query, 'pageSize') || 10);
  //     const search = getParam(query, 'search')?.toLowerCase();
  //     let filtered = mockCategories;
  //     if (search) filtered = filtered.filter(c => c.name.toLowerCase().includes(search));
  //     const total = filtered.length;
  //     const start = (page - 1) * size;
  //     const data = filtered.slice(start, start + size);
  //     const body: IPagedResponse<ICategory> = {
  //       pageNumber: page, pageSize: size, totalRecords: total,
  //       totalPages: Math.ceil(total / size), data
  //     };
  //     return of(new HttpResponse({ status: 200, body })).pipe(delay(DELAY_MS));
  //   }
  //   // GET by id
  //   if (req.method === 'GET' && path.match(/\/\d+$/)) {
  //     const id = +(path.split('/').pop() || 0);
  //     const cat = mockCategories.find(c => c.id === id);
  //     if (!cat) return throwError(() => new HttpErrorResponse({ status: 404 }));
  //     return of(new HttpResponse({ status: 200, body: cat })).pipe(delay(DELAY_MS));
  //   }
  //   // POST
  //   if (req.method === 'POST') {
  //     const dto = req.body as { name: string };
  //     if (!dto?.name?.trim()) return throwError(() => new HttpErrorResponse({ status: 400 }));
  //     if (mockCategories.some(c => c.name === dto.name.trim()))
  //       return throwError(() => new HttpErrorResponse({ status: 409 }));
  //     const newCat: ICategory = {
  //       id: Math.max(...mockCategories.map(c => c.id)) + 1,
  //       name: dto.name.trim(), createdAt: new Date().toISOString(),
  //       componentCount: 0, attributeCount: 0
  //     };
  //     mockCategories.push(newCat);
  //     return of(new HttpResponse({ status: 201, body: newCat })).pipe(delay(DELAY_MS));
  //   }
  //   // PUT
  //   if (req.method === 'PUT' && path.match(/\/\d+$/)) {
  //     const id = +(path.split('/').pop() || 0);
  //     const dto = req.body as { name: string };
  //     const idx = mockCategories.findIndex(c => c.id === id);
  //     if (idx === -1) return throwError(() => new HttpErrorResponse({ status: 404 }));
  //     if (mockCategories.some(c => c.name === dto.name.trim() && c.id !== id))
  //       return throwError(() => new HttpErrorResponse({ status: 409 }));
  //     mockCategories[idx].name = dto.name.trim();
  //     return of(new HttpResponse({ status: 200, body: mockCategories[idx] })).pipe(delay(DELAY_MS));
  //   }
  //   // DELETE
  //   if (req.method === 'DELETE' && path.match(/\/\d+$/)) {
  //     const id = +(path.split('/').pop() || 0);
  //     const idx = mockCategories.findIndex(c => c.id === id);
  //     if (idx === -1) return throwError(() => new HttpErrorResponse({ status: 404 }));
  //     mockCategories.splice(idx, 1);
  //     return of(new HttpResponse({ status: 204 })).pipe(delay(DELAY_MS));
  //   }
  // }

  // ==================== المكوّنات ====================
  // أي طلب آخر يمر

  // داخل mockApiInterceptor، بعد كود المكونات:

  // ============ المنتجات ============
  if (path.startsWith('/api/products')) {
    // GET all
    if (req.method === 'GET' && !path.match(/\/\d+$/)) {
      return of(new HttpResponse({ status: 200, body: [...mockProducts] })).pipe(delay(DELAY_MS));
    }
    // GET by id
    if (req.method === 'GET' && path.match(/\/\d+$/)) {
      const id = +(path.split('/').pop() || 0);
      const product = mockProducts.find((p) => p.id === id);
      if (!product) return throwError(() => new HttpErrorResponse({ status: 404 }));
      return of(new HttpResponse({ status: 200, body: product })).pipe(delay(DELAY_MS));
    }
    // POST
    if (req.method === 'POST') {
      const dto = req.body as any;
      const newProduct: IProduct = {
        id: Math.max(...mockProducts.map((p) => p.id ?? 0)) + 1,
        name: dto.name,
        description: dto.description || '',
        imageUrl: dto.imageUrl || `https://picsum.photos/id/${Math.floor(Math.random() * 100)}/400`,
        productComponents: (dto.productComponents || []).map((pc: any, i: number) => ({
          id: i + 1,
          componentId: pc.componentId,
          componentName: 'مكون ' + pc.componentId,
          quantity: pc.quantity,
          isOptional: pc.isOptional,
        })),
        designOptions: (dto.designOptions || []).map((opt: any, oi: number) => ({
          id: oi + 1,
          name: opt.name,
          optionType: opt.optionType,
          isRequired: opt.isRequired,
          values: (opt.values || []).map((val: any, vi: number) => ({
            id: vi + 1,
            value: val.value,
            componentId: val.componentId || null,
            componentName: val.componentId ? 'مكون ' + val.componentId : null,
            additionalQuantity: val.additionalQuantity || null,
            albums: (val.albums || []).map((alb: any, ai: number) => ({
              id: ai + 1,
              name: alb.name,
              description: alb.description || '',
              thumbnailUrl: alb.thumbnailUrl,
            })),
          })),
        })),
      };
      mockProducts.push(newProduct);
      return of(new HttpResponse({ status: 201, body: newProduct })).pipe(delay(DELAY_MS));
    }
    // PUT
    if (req.method === 'PUT' && path.match(/\/\d+$/)) {
      const id = +(path.split('/').pop() || 0);
      const index = mockProducts.findIndex((p) => p.id === id);
      if (index === -1) return throwError(() => new HttpErrorResponse({ status: 404 }));
      const dto = req.body as any;
      mockProducts[index] = {
        ...mockProducts[index],
        name: dto.name,
        description: dto.description || '',
        imageUrl: dto.imageUrl || mockProducts[index].imageUrl,
        productComponents: (dto.productComponents || []).map((pc: any, i: number) => ({
          id: i + 1,
          componentId: pc.componentId,
          componentName: 'مكون ' + pc.componentId,
          quantity: pc.quantity,
          isOptional: pc.isOptional,
        })),
        designOptions: (dto.designOptions || []).map((opt: any, oi: number) => ({
          id: oi + 1,
          name: opt.name,
          optionType: opt.optionType,
          isRequired: opt.isRequired,
          values: (opt.values || []).map((val: any, vi: number) => ({
            id: vi + 1,
            value: val.value,
            componentId: val.componentId || null,
            componentName: val.componentId ? 'مكون ' + val.componentId : null,
            additionalQuantity: val.additionalQuantity || null,
            albums: (val.albums || []).map((alb: any, ai: number) => ({
              id: ai + 1,
              name: alb.name,
              description: alb.description || '',
              thumbnailUrl: alb.thumbnailUrl,
            })),
          })),
        })),
      };
      return of(new HttpResponse({ status: 200, body: mockProducts[index] })).pipe(delay(DELAY_MS));
    }
    // DELETE
    if (req.method === 'DELETE' && path.match(/\/\d+$/)) {
      const id = +(path.split('/').pop() || 0);
      const idx = mockProducts.findIndex((p) => p.id === id);
      if (idx === -1) return throwError(() => new HttpErrorResponse({ status: 404 }));
      mockProducts.splice(idx, 1);
      return of(new HttpResponse({ status: 204 })).pipe(delay(DELAY_MS));
    }
  }
  return next(req);
};
