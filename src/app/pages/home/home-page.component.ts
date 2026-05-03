import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogService } from '../../core/services/catalog.service';
import { CategoryCardComponent } from '../../components/category-card/category-card.component';
import { EditorialCarouselComponent } from '../../components/editorial-carousel/editorial-carousel.component';
import { HeroBannerComponent } from '../../components/hero-banner/hero-banner.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { PromoModalComponent } from '../../components/promo-modal/promo-modal.component';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, CategoryCardComponent, EditorialCarouselComponent, HeroBannerComponent, ProductCardComponent, PromoModalComponent],
  template: `
    <div class="mx-auto max-w-7xl space-y-20 px-4 py-6 lg:px-8">
      <app-hero-banner [banner]="heroBanner()" />

      <section class="space-y-6">
        <div>
          <p class="section-subtitle">Categorias em destaque</p>
          <h2 class="section-title">Curadoria para um closet refinado.</h2>
        </div>
        <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <app-category-card *ngFor="let category of categories()" [category]="category" />
        </div>
      </section>

      <section class="space-y-6">
        <div class="flex items-end justify-between gap-4">
          <div>
            <p class="section-subtitle">Best sellers</p>
            <h2 class="section-title">Pecas com acabamento de boutique.</h2>
          </div>
          <a routerLink="/produtos" class="hidden text-sm uppercase tracking-[0.22em] text-stone-600 md:block">Ver tudo</a>
        </div>
        <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          <app-product-card *ngFor="let product of featuredProducts()" [product]="product" />
        </div>
      </section>

      <section class="grid gap-6 rounded-[32px] bg-[#f8f4ef] p-6 md:grid-cols-[1.2fr_1fr] md:p-10">
        <div>
          <p class="section-subtitle">Editorial</p>
          <h2 class="section-title">Instagram com atmosfera de marca premium.</h2>
          <p class="mt-4 max-w-xl text-base leading-8 text-stone-600">Conteudo visual clean, composicoes com respiro e produtos apresentados como uma experiencia de lifestyle contemporanea.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a routerLink="/produtos" class="btn-outline inline-block">Seguir colecao</a>
            <button type="button" class="btn-primary" (click)="promoOpen.set(true)">Convite atelier</button>
          </div>
        </div>
        <div>
          <app-editorial-carousel />
        </div>
      </section>

      <section class="rounded-[32px] bg-[#222222] px-6 py-12 text-white md:px-12">
        <p class="mb-3 text-[11px] uppercase tracking-[0.34em] text-stone-300">Newsletter</p>
        <div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 class="font-heading text-4xl md:text-5xl">Receba lancamentos e experiencias privadas.</h2>
            <p class="mt-3 max-w-2xl text-stone-300">Selecoes especiais, convites antecipados e novidades pensadas para quem valoriza marcas com identidade.</p>
          </div>
          <a routerLink="/cadastro" class="btn-gold">Cadastrar email</a>
        </div>
      </section>

      <app-promo-modal [open]="promoOpen()" (closed)="promoOpen.set(false)" />
    </div>
  `
})
export class HomePageComponent {
  private readonly catalogService = inject(CatalogService);

  readonly categories = this.catalogService.categories;
  readonly featuredProducts = this.catalogService.featuredProducts;
  readonly heroBanner = computed(() => this.catalogService.banners()[0]);
  readonly promoOpen = signal(false);
}