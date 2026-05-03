import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { CatalogService } from '../../core/services/catalog.service';
import { CartService } from '../../core/services/cart.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product } from '../../models/catalog.models';

@Component({
  standalone: true,
  imports: [CommonModule, CurrencyPipe, MatIconModule, ProductCardComponent],
  template: `
    <div class="mx-auto max-w-7xl px-4 py-8 lg:px-8" *ngIf="product() as currentProduct">
      <div class="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="grid gap-4 md:grid-cols-[110px_1fr]">
          <div class="order-2 flex gap-3 overflow-auto md:order-1 md:flex-col">
            <button *ngFor="let image of currentProduct.gallery" type="button" class="overflow-hidden rounded-2xl border border-stone-200" (click)="selectedImage.set(image)">
              <img [src]="image" alt="Miniatura" class="h-24 w-24 object-cover" />
            </button>
          </div>
          <div class="order-1 overflow-hidden rounded-[28px] bg-stone-100 md:order-2">
            <img [src]="selectedImage() || currentProduct.gallery[0]" [alt]="currentProduct.name" class="h-[34rem] w-full object-cover" />
          </div>
        </div>

        <div>
          <p class="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">{{ currentProduct.category }}</p>
          <h1 class="font-heading text-5xl leading-tight text-stone-950">{{ currentProduct.name }}</h1>
          <div class="mt-5 flex items-center gap-3">
            <span class="text-2xl font-medium text-stone-900">{{ currentProduct.price | currency:'BRL':'symbol':'1.2-2':'pt-BR' }}</span>
            <span *ngIf="currentProduct.oldPrice" class="text-base text-stone-400 line-through">{{ currentProduct.oldPrice | currency:'BRL':'symbol':'1.2-2':'pt-BR' }}</span>
          </div>
          <p class="mt-2 text-sm text-stone-500">{{ currentProduct.installmentText }}</p>
          <p class="mt-6 text-base leading-8 text-stone-600">{{ currentProduct.description }}</p>

          <div class="mt-8 space-y-5">
            <div>
              <p class="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">Tamanho</p>
              <div class="flex flex-wrap gap-2">
                <button *ngFor="let size of currentProduct.sizes" type="button" class="rounded-full border px-4 py-2 text-sm" [class.border-stone-950]="selectedSize() === size" [class.border-stone-300]="selectedSize() !== size" (click)="selectedSize.set(size)">{{ size }}</button>
              </div>
            </div>
            <div>
              <p class="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">Cor</p>
              <div class="flex flex-wrap gap-2">
                <button *ngFor="let color of currentProduct.colors" type="button" class="rounded-full border px-4 py-2 text-sm" [class.border-stone-950]="selectedColor() === color" [class.border-stone-300]="selectedColor() !== color" (click)="selectedColor.set(color)">{{ color }}</button>
              </div>
            </div>
          </div>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <button type="button" class="btn-primary" (click)="addToCart(currentProduct)">Adicionar ao carrinho</button>
            <a class="btn-outline text-center" [href]="whatsappLink(currentProduct.name)" target="_blank" rel="noreferrer">Comprar no WhatsApp</a>
          </div>

          <div class="mt-8 rounded-[24px] bg-[#faf6f1] p-6">
            <p class="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">Detalhes</p>
            <ul class="space-y-2 text-sm leading-7 text-stone-700">
              <li *ngFor="let detail of currentProduct.details">{{ detail }}</li>
            </ul>
          </div>
        </div>
      </div>

      <section class="mt-20 space-y-6">
        <div>
          <p class="section-subtitle">Relacionados</p>
          <h2 class="section-title">Continue a composicao.</h2>
        </div>
        <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <app-product-card *ngFor="let related of relatedProducts()" [product]="related" />
        </div>
      </section>
    </div>
  `
})
export class ProductDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly catalogService = inject(CatalogService);
  private readonly cartService = inject(CartService);

  readonly slug = this.route.snapshot.paramMap.get('slug') ?? '';
  readonly product = signal<Product | undefined>(undefined);
  readonly relatedProducts = signal<Product[]>([]);
  readonly selectedImage = signal('');
  readonly selectedSize = signal('M');
  readonly selectedColor = signal('Champagne');

  constructor() {
    this.catalogService.getProductBySlug(this.slug).subscribe((product) => {
      this.product.set(product);
      if (!product) {
        return;
      }

      this.selectedImage.set(product.gallery[0]);
      this.selectedSize.set(product.sizes[0]);
      this.selectedColor.set(product.colors[0]);

      this.catalogService.getRelatedProducts(product.category, product.slug).subscribe((related) => {
        this.relatedProducts.set(related);
      });
    });
  }

  addToCart(product: Product): void {
    this.cartService.addItem({
      productId: product.id,
      quantity: 1,
      size: this.selectedSize(),
      color: this.selectedColor()
    });
  }

  whatsappLink(productName: string): string {
    return `https://wa.me/5511999999999?text=${encodeURIComponent(`Olá, quero comprar ${productName}`)}`;
  }
}