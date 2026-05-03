import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="mt-20 border-t border-stone-200 bg-[#f7f2ec]">
      <div class="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-4 lg:px-8">
        <div>
          <p class="mb-3 font-heading text-2xl tracking-[0.18em] text-stone-950">UNICA</p>
          <p class="text-sm leading-7 text-stone-600">Moda feminina premium com curadoria para roupas, joias e acessorios de presenca silenciosa.</p>
        </div>
        <div>
          <p class="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">Comprar</p>
          <div class="space-y-2 text-sm text-stone-700">
            <a routerLink="/produtos">Novidades</a><br />
            <a routerLink="/produtos">Roupas</a><br />
            <a routerLink="/produtos">Joias</a>
          </div>
        </div>
        <div>
          <p class="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">Atendimento</p>
          <div class="space-y-2 text-sm text-stone-700">
            <p>WhatsApp: (11) 4000-1122</p>
            <p>Seg a Sex, 9h as 18h</p>
            <p>contato&#64;unica.com.br</p>
          </div>
        </div>
        <div>
          <p class="mb-3 text-xs uppercase tracking-[0.3em] text-stone-500">Newsletter</p>
          <p class="mb-4 text-sm text-stone-700">Receba editoriais, lancamentos e experiencias exclusivas.</p>
          <a routerLink="/cadastro" class="btn-outline">Quero receber</a>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}