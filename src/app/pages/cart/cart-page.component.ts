import { CommonModule, CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { CatalogService } from '../../core/services/catalog.service';

@Component({
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  template: `
    <div class="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      <div class="mb-8">
        <p class="section-subtitle">Carrinho</p>
        <h1 class="section-title">Seu ritual de compra, com clareza e simplicidade.</h1>
      </div>

      <div class="grid gap-8 lg:grid-cols-[1fr_360px]">
        <section class="space-y-4">
          <article *ngFor="let item of cartLines()" class="grid gap-4 rounded-[24px] border border-stone-200 bg-white p-4 md:grid-cols-[120px_1fr_auto]">
            <img [src]="item.product.image" [alt]="item.product.name" class="h-32 w-full rounded-2xl object-cover" />
            <div>
              <p class="text-xs uppercase tracking-[0.26em] text-stone-500">{{ item.product.category }}</p>
              <h2 class="mt-2 font-heading text-2xl text-stone-950">{{ item.product.name }}</h2>
              <p class="mt-2 text-sm text-stone-500">{{ item.color }} · {{ item.size }}</p>
              <div class="mt-4 flex items-center gap-3">
                <button class="rounded-full border border-stone-300 px-3 py-1" (click)="update(item.product.id, item.quantity - 1)">-</button>
                <span>{{ item.quantity }}</span>
                <button class="rounded-full border border-stone-300 px-3 py-1" (click)="update(item.product.id, item.quantity + 1)">+</button>
              </div>
            </div>
            <div class="text-right text-lg font-medium text-stone-900">
              {{ item.lineTotal | currency:'BRL':'symbol':'1.2-2':'pt-BR' }}
            </div>
          </article>
        </section>

        <aside class="rounded-[28px] bg-[#fbf7f2] p-6 h-fit">
          <p class="mb-5 text-xs uppercase tracking-[0.3em] text-stone-500">Resumo</p>
          <div class="space-y-3 text-sm text-stone-700">
            <div class="flex justify-between"><span>Subtotal</span><span>{{ subtotal() | currency:'BRL':'symbol':'1.2-2':'pt-BR' }}</span></div>
            <div class="flex justify-between"><span>Entrega</span><span>R$ 22,00</span></div>
            <div class="flex justify-between"><span>Desconto visual</span><span>- R$ 18,00</span></div>
          </div>
          <div class="my-5 border-t border-stone-200"></div>
          <div class="flex justify-between text-lg font-medium text-stone-950">
            <span>Total</span>
            <span>{{ total() | currency:'BRL':'symbol':'1.2-2':'pt-BR' }}</span>
          </div>
          <div class="mt-6 rounded-2xl border border-dashed border-stone-300 px-4 py-3 text-sm text-stone-500">Cupom: ESPACO18</div>
          <a routerLink="/checkout" class="btn-primary mt-6 block text-center">Ir para checkout</a>
        </aside>
      </div>
    </div>
  `
})
export class CartPageComponent {
  private readonly cartService = inject(CartService);
  private readonly catalogService = inject(CatalogService);

  readonly cartLines = computed(() =>
    this.cartService.items().map((item) => {
      const product = this.catalogService.products().find((entry) => entry.id === item.productId)!;
      return {
        ...item,
        product,
        lineTotal: item.quantity * product.price
      };
    })
  );

  readonly subtotal = computed(() => this.cartLines().reduce((total, item) => total + item.lineTotal, 0));
  readonly total = computed(() => this.subtotal() + 22 - 18);

  update(productId: string, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }
}