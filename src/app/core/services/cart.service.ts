import { Injectable, computed, signal } from '@angular/core';
import { CartItem } from '../../models/catalog.models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly cartItemsState = signal<CartItem[]>([
    { productId: 'prod-1', quantity: 1, size: 'M', color: 'Champagne' },
    { productId: 'prod-4', quantity: 1, size: 'Unico', color: 'Caramelo' }
  ]);

  readonly items = this.cartItemsState.asReadonly();
  readonly count = computed(() => this.cartItemsState().reduce((total, item) => total + item.quantity, 0));

  addItem(item: CartItem): void {
    const current = this.cartItemsState();
    const existing = current.find(
      (entry) =>
        entry.productId === item.productId &&
        entry.size === item.size &&
        entry.color === item.color
    );

    if (existing) {
      this.cartItemsState.set(
        current.map((entry) =>
          entry === existing ? { ...entry, quantity: entry.quantity + item.quantity } : entry
        )
      );
      return;
    }

    this.cartItemsState.set([...current, item]);
  }

  updateQuantity(productId: string, quantity: number): void {
    this.cartItemsState.set(
      this.cartItemsState()
        .map((item) => (item.productId === productId ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0)
    );
  }
}