import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { CatalogService } from '../../core/services/catalog.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

@Component({
  standalone: true,
  imports: [CommonModule, ProductCardComponent],
  template: `
    <div class="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div class="mb-8">
        <p class="section-subtitle">Favoritos</p>
        <h1 class="section-title">Pecas salvas para decidir com calma.</h1>
      </div>

      <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <app-product-card *ngFor="let product of favoriteProducts()" [product]="product" />
      </div>
    </div>
  `
})
export class FavoritesPageComponent {
  private readonly catalogService = inject(CatalogService);
  private readonly favoritesService = inject(FavoritesService);

  readonly favoriteProducts = computed(() =>
    this.catalogService.products().filter((product) => this.favoritesService.productIds().includes(product.id))
  );
}