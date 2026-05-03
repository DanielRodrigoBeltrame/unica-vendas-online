import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatBadgeModule } from '@angular/material/badge';
import { MatIconModule } from '@angular/material/icon';
import { CartService } from '../../core/services/cart.service';
import { FavoritesService } from '../../core/services/favorites.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, MatBadgeModule, MatIconModule],
  template: `
    <header class="sticky top-0 z-50 border-b border-stone-200/70 bg-white/90 backdrop-blur">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 lg:px-8">
        <button class="rounded-full border border-stone-300 p-2 lg:hidden" type="button" (click)="mobileOpen.set(!mobileOpen())">
          <mat-icon>menu</mat-icon>
        </button>

        <nav class="hidden items-center gap-6 text-sm uppercase tracking-[0.25em] text-stone-600 lg:flex">
          <a routerLink="/" routerLinkActive="text-stone-950" [routerLinkActiveOptions]="{ exact: true }">Inicio</a>
          <a routerLink="/produtos" routerLinkActive="text-stone-950">Shop</a>
          <a routerLink="/favoritos" routerLinkActive="text-stone-950">Favoritos</a>
        </nav>

        <a routerLink="/" class="font-heading text-3xl tracking-[0.28em] text-stone-950">UNICA</a>

        <div class="flex items-center gap-3 text-stone-700">
          <a routerLink="/produtos" class="hidden rounded-full border border-stone-300 p-2 md:inline-flex">
            <mat-icon>search</mat-icon>
          </a>
          <a routerLink="/favoritos" class="rounded-full border border-stone-300 p-2" [matBadge]="favoritesCount()" matBadgeColor="warn" matBadgeSize="small">
            <mat-icon>favorite_border</mat-icon>
          </a>
          <a routerLink="/carrinho" class="rounded-full border border-stone-300 p-2" [matBadge]="cartCount()" matBadgeColor="primary" matBadgeSize="small">
            <mat-icon>shopping_bag</mat-icon>
          </a>
        </div>
      </div>

      <div class="border-t border-stone-200 bg-stone-50 px-4 py-3 lg:hidden" *ngIf="mobileOpen()">
        <div class="flex flex-col gap-4 text-sm uppercase tracking-[0.22em] text-stone-700">
          <a routerLink="/" (click)="mobileOpen.set(false)">Inicio</a>
          <a routerLink="/produtos" (click)="mobileOpen.set(false)">Produtos</a>
          <a routerLink="/favoritos" (click)="mobileOpen.set(false)">Favoritos</a>
          <a routerLink="/perfil" (click)="mobileOpen.set(false)">Perfil</a>
        </div>
      </div>
    </header>
  `
})
export class NavbarComponent {
  private readonly cartService = inject(CartService);
  private readonly favoritesService = inject(FavoritesService);

  readonly mobileOpen = signal(false);
  readonly cartCount = computed(() => this.cartService.count());
  readonly favoritesCount = computed(() => this.favoritesService.count());
}