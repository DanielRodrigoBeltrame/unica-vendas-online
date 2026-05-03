import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { LoadingSkeletonComponent } from '../../components/loading-skeleton/loading-skeleton.component';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { CatalogService } from '../../core/services/catalog.service';
import { Product } from '../../models/catalog.models';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule, ProductCardComponent, LoadingSkeletonComponent],
  template: `
    <div class="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div class="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="section-subtitle">Shop</p>
          <h1 class="section-title">Produtos com linguagem sofisticada e feminina.</h1>
        </div>
        <div class="flex items-center gap-3 rounded-full border border-stone-200 bg-white px-4 py-3 shadow-sm">
          <mat-icon>tune</mat-icon>
          <select [(ngModel)]="sort" class="bg-transparent text-sm text-stone-700 outline-none">
            <option value="featured">Em destaque</option>
            <option value="lowest">Menor preco</option>
            <option value="highest">Maior preco</option>
          </select>
        </div>
      </div>

      <div class="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside class="h-fit space-y-6 rounded-[28px] border border-stone-200 bg-[#fbf8f4] p-6">
          <div>
            <p class="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">Categoria</p>
            <div class="space-y-3 text-sm text-stone-700">
              <label *ngFor="let option of categoryOptions" class="flex items-center gap-2">
                <input type="checkbox" [checked]="selectedCategories().includes(option.value)" (change)="toggleCategory(option.value)" />
                {{ option.label }}
              </label>
            </div>
          </div>
          <div>
            <p class="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">Preco</p>
            <div class="space-y-3 text-sm text-stone-700">
              <label *ngFor="let option of priceOptions" class="flex items-center gap-2">
                <input type="checkbox" [checked]="selectedPrices().includes(option.value)" (change)="togglePrice(option.value)" />
                {{ option.label }}
              </label>
            </div>
          </div>
          <div>
            <p class="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">Tamanho</p>
            <div class="flex flex-wrap gap-2">
              <button *ngFor="let size of sizeOptions" type="button" class="rounded-full border px-3 py-2 text-xs uppercase transition" [class.border-stone-950]="selectedSizes().includes(size)" [class.bg-stone-950]="selectedSizes().includes(size)" [class.text-white]="selectedSizes().includes(size)" [class.border-stone-300]="!selectedSizes().includes(size)" (click)="toggleSize(size)">{{ size }}</button>
            </div>
          </div>
          <div>
            <p class="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">Cor</p>
            <div class="flex flex-wrap gap-3">
              <button *ngFor="let color of colorOptions" type="button" class="flex items-center gap-2 rounded-full border px-3 py-2 text-xs uppercase tracking-[0.2em] transition" [class.border-stone-950]="selectedColors().includes(color.label)" [class.border-stone-300]="!selectedColors().includes(color.label)" (click)="toggleColor(color.label)">
                <span class="h-4 w-4 rounded-full border border-stone-200" [style.backgroundColor]="color.swatch"></span>
                {{ color.label }}
              </button>
            </div>
          </div>
          <button type="button" class="btn-outline w-full" (click)="clearFilters()">Limpar filtros</button>
        </aside>

        <section class="space-y-6">
          <app-loading-skeleton *ngIf="loading()" [count]="6" gridClass="grid-cols-1 md:grid-cols-2 xl:grid-cols-3" />
          <div *ngIf="!loading()" class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            <app-product-card *ngFor="let product of paginatedProducts()" [product]="product" />
          </div>
          <div *ngIf="!loading()" class="flex flex-col gap-4 rounded-[24px] border border-stone-200 bg-white px-5 py-4 shadow-sm md:flex-row md:items-center md:justify-between">
            <p class="text-sm text-stone-500">Mostrando {{ rangeStart() }}-{{ rangeEnd() }} de {{ filteredProducts().length }} produtos</p>
            <div class="flex items-center gap-2">
              <button type="button" class="rounded-full border border-stone-300 px-4 py-2 text-xs uppercase tracking-[0.2em] disabled:opacity-40" [disabled]="currentPage() === 1" (click)="goToPage(currentPage() - 1)">Anterior</button>
              <button *ngFor="let page of pages()" type="button" class="h-10 w-10 rounded-full border text-sm transition" [class.border-stone-950]="currentPage() === page" [class.bg-stone-950]="currentPage() === page" [class.text-white]="currentPage() === page" [class.border-stone-300]="currentPage() !== page" (click)="goToPage(page)">{{ page }}</button>
              <button type="button" class="rounded-full border border-stone-300 px-4 py-2 text-xs uppercase tracking-[0.2em] disabled:opacity-40" [disabled]="currentPage() === totalPages()" (click)="goToPage(currentPage() + 1)">Proxima</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  `
})
export class ProductsPageComponent {
  private readonly catalogService = inject(CatalogService);

  readonly categoryOptions = [
    { label: 'Roupas', value: 'roupas' },
    { label: 'Joias', value: 'joias' },
    { label: 'Acessorios', value: 'acessorios' }
  ];
  readonly priceOptions = [
    { label: 'Ate R$ 200', value: 'up-to-200' },
    { label: 'R$ 200 a R$ 400', value: 'between-200-400' },
    { label: 'Acima de R$ 400', value: 'above-400' }
  ];
  readonly sizeOptions = ['PP', 'P', 'M', 'G'];
  readonly colorOptions = [
    { label: 'Champagne', swatch: '#E7D8C9' },
    { label: 'Nude', swatch: '#D4B49E' },
    { label: 'Dourado', swatch: '#C9A27E' },
    { label: 'Preto', swatch: '#222222' }
  ];
  readonly pageSize = 3;

  readonly loading = signal(true);
  sort: 'featured' | 'lowest' | 'highest' = 'featured';
  readonly products = signal<Product[]>([]);
  readonly selectedCategories = signal<string[]>([]);
  readonly selectedPrices = signal<string[]>([]);
  readonly selectedSizes = signal<string[]>([]);
  readonly selectedColors = signal<string[]>([]);
  readonly currentPage = signal(1);

  constructor() {
    this.catalogService.getProducts().subscribe((products) => {
      this.products.set(products);
      this.loading.set(false);
    });
  }

  sortedProducts(): Product[] {
    const items = [...this.filteredProducts()];
    if (this.sort === 'lowest') {
      return items.sort((left, right) => left.price - right.price);
    }

    if (this.sort === 'highest') {
      return items.sort((left, right) => right.price - left.price);
    }

    return items;
  }

  filteredProducts(): Product[] {
    return this.products().filter((product) => {
      const categoryMatch = !this.selectedCategories().length || this.selectedCategories().includes(product.category);
      const sizeMatch = !this.selectedSizes().length || product.sizes.some((size) => this.selectedSizes().includes(size));
      const colorMatch = !this.selectedColors().length || product.colors.some((color) => this.selectedColors().includes(color));
      const priceMatch = !this.selectedPrices().length || this.selectedPrices().some((range) => this.matchesPrice(product.price, range));

      return categoryMatch && sizeMatch && colorMatch && priceMatch;
    });
  }

  paginatedProducts(): Product[] {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.sortedProducts().slice(start, start + this.pageSize);
  }

  totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredProducts().length / this.pageSize));
  }

  pages(): number[] {
    return Array.from({ length: this.totalPages() }, (_, index) => index + 1);
  }

  rangeStart(): number {
    if (!this.filteredProducts().length) {
      return 0;
    }

    return (this.currentPage() - 1) * this.pageSize + 1;
  }

  rangeEnd(): number {
    return Math.min(this.currentPage() * this.pageSize, this.filteredProducts().length);
  }

  goToPage(page: number): void {
    this.currentPage.set(Math.max(1, Math.min(page, this.totalPages())));
  }

  toggleCategory(value: string): void {
    this.toggleList(this.selectedCategories, value);
  }

  togglePrice(value: string): void {
    this.toggleList(this.selectedPrices, value);
  }

  toggleSize(value: string): void {
    this.toggleList(this.selectedSizes, value);
  }

  toggleColor(value: string): void {
    this.toggleList(this.selectedColors, value);
  }

  clearFilters(): void {
    this.selectedCategories.set([]);
    this.selectedPrices.set([]);
    this.selectedSizes.set([]);
    this.selectedColors.set([]);
    this.currentPage.set(1);
  }

  private toggleList(state: { (): string[]; set(value: string[]): void }, value: string): void {
    const current = state();
    state.set(current.includes(value) ? current.filter((entry) => entry !== value) : [...current, value]);
    this.currentPage.set(1);
  }

  private matchesPrice(price: number, range: string): boolean {
    if (range === 'up-to-200') {
      return price <= 200;
    }

    if (range === 'between-200-400') {
      return price > 200 && price <= 400;
    }

    return price > 400;
  }
}