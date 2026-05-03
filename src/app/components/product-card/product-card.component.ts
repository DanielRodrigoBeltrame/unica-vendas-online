import { CommonModule, CurrencyPipe, NgClass } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { FavoritesService } from '../../core/services/favorites.service';
import { Product } from '../../models/catalog.models';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink, MatIconModule, NgClass],
  template: `
    <article class="group overflow-hidden rounded-[24px] border border-stone-200 bg-white shadow-[0_6px_24px_rgba(34,34,34,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(34,34,34,0.12)]">
      <div class="relative overflow-hidden bg-stone-100">
        <a [routerLink]="['/produtos', product().slug]">
          <img [src]="product().image" [alt]="product().name" class="h-80 w-full object-cover transition duration-700 group-hover:scale-105" />
        </a>
        <div class="absolute left-4 top-4 flex gap-2">
          <span *ngIf="product().isNew" class="rounded-full bg-white px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-stone-700">Novo</span>
        </div>
        <button type="button" class="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-stone-700 shadow-sm" (click)="toggleFavorite()">
          <mat-icon [ngClass]="isFavorite() ? 'text-amber-700' : ''">{{ isFavorite() ? 'favorite' : 'favorite_border' }}</mat-icon>
        </button>
      </div>
      <div class="space-y-3 p-5">
        <p class="text-[11px] uppercase tracking-[0.28em] text-stone-500">{{ product().category }}</p>
        <a [routerLink]="['/produtos', product().slug]" class="block font-heading text-2xl text-stone-950">{{ product().name }}</a>
        <div class="flex items-center gap-3">
          <span class="text-lg font-medium text-stone-900">{{ product().price | currency:'BRL':'symbol':'1.2-2':'pt-BR' }}</span>
          <span *ngIf="product().oldPrice" class="text-sm text-stone-400 line-through">{{ product().oldPrice | currency:'BRL':'symbol':'1.2-2':'pt-BR' }}</span>
        </div>
        <p class="text-sm text-stone-500">{{ product().installmentText }}</p>
        <div class="flex items-center justify-between gap-3 pt-2">
          <a [routerLink]="['/produtos', product().slug]" class="text-xs uppercase tracking-[0.2em] text-stone-500 transition hover:text-stone-900">Ver detalhes</a>
          <button type="button" class="rounded-full border border-stone-300 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-stone-700 transition hover:border-stone-900 hover:text-stone-950" (click)="quickAdd()">Comprar rapido</button>
        </div>
      </div>
    </article>
  `
})
export class ProductCardComponent {
  private readonly cartService = inject(CartService);
  private readonly favoritesService = inject(FavoritesService);

  readonly product = input.required<Product>();
  readonly isFavorite = computed(() => this.favoritesService.has(this.product().id));

  toggleFavorite(): void {
    this.favoritesService.toggle(this.product().id);
  }

  quickAdd(): void {
    this.cartService.addItem({
      productId: this.product().id,
      quantity: 1,
      size: this.product().sizes[0],
      color: this.product().colors[0]
    });
  }
}