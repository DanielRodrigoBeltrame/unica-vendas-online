import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';

@Component({
  standalone: true,
  template: `
    <div class="mx-auto max-w-6xl px-4 py-10 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside class="rounded-[28px] bg-[#f7f2ec] p-6 text-center">
          <img [src]="auth.user().avatar" [alt]="auth.user().name" class="mx-auto h-28 w-28 rounded-full object-cover" />
          <h1 class="mt-5 font-heading text-3xl">{{ auth.user().name }}</h1>
          <p class="mt-2 text-sm uppercase tracking-[0.22em] text-stone-500">{{ auth.user().tier }}</p>
        </aside>
        <section class="rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm">
          <p class="section-subtitle">Perfil</p>
          <h2 class="section-title">Detalhes da cliente.</h2>
          <div class="mt-8 grid gap-6 md:grid-cols-2">
            <div><p class="text-xs uppercase tracking-[0.24em] text-stone-500">Email</p><p class="mt-2 text-base text-stone-800">{{ auth.user().email }}</p></div>
            <div><p class="text-xs uppercase tracking-[0.24em] text-stone-500">Telefone</p><p class="mt-2 text-base text-stone-800">{{ auth.user().phone }}</p></div>
            <div><p class="text-xs uppercase tracking-[0.24em] text-stone-500">Pedidos</p><p class="mt-2 text-base text-stone-800">6 pedidos concluidos</p></div>
            <div><p class="text-xs uppercase tracking-[0.24em] text-stone-500">Wishlist</p><p class="mt-2 text-base text-stone-800">Curadoria salva e pronta para revisitar</p></div>
          </div>
        </section>
      </div>
    </div>
  `
})
export class ProfilePageComponent {
  readonly auth = inject(AuthService);
}