import { Injectable, signal } from '@angular/core';
import { ProductComponent } from '../interfaces/product-component.interface';

@Injectable({ providedIn: 'root' })
export class InventoryService {
  // قائمة المكونات في المخزون
  private inventory = signal<ProductComponent[]>(this.loadInitialInventory());

  readonly components = this.inventory.asReadonly();

  // تحميل بيانات أولية من localStorage أو مصفوفة فارغة
  private loadInitialInventory(): ProductComponent[] {
    const stored = localStorage.getItem('inventory');
    return stored ? JSON.parse(stored) : [];
  }

  private saveToStorage(components: ProductComponent[]) {
    localStorage.setItem('inventory', JSON.stringify(components));
  }

  addComponent(component: ProductComponent) {
    this.inventory.update(list => {
      const updated = [...list, component];
      this.saveToStorage(updated);
      return updated;
    });
  }

  updateComponent(id: string, updates: Partial<ProductComponent>) {
    this.inventory.update(list => {
      const updated = list.map(c => c.id === id ? { ...c, ...updates } : c);
      this.saveToStorage(updated);
      return updated;
    });
  }

  deleteComponent(id: string) {
    this.inventory.update(list => {
      const updated = list.filter(c => c.id !== id);
      this.saveToStorage(updated);
      return updated;
    });
  }

  getComponentById(id: string): ProductComponent | undefined {
    return this.inventory().find(c => c.id === id);
  }
}