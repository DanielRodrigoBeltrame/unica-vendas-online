import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly favoritesState = signal<string[]>(['prod-2', 'prod-3', 'prod-6']);

  readonly productIds = this.favoritesState.asReadonly();
  readonly count = computed(() => this.favoritesState().length);

  toggle(productId: string): void {
    const current = this.favoritesState();
    this.favoritesState.set(
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  }

  has(productId: string): boolean {
    return this.favoritesState().includes(productId);
  }
}