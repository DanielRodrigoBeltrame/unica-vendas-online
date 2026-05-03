import { CommonModule } from '@angular/common';
import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-promo-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="open()" class="fixed inset-0 z-[60] flex items-center justify-center bg-stone-950/50 px-4" (click)="closed.emit()">
      <div class="w-full max-w-lg rounded-[28px] bg-white p-8 shadow-2xl" (click)="$event.stopPropagation()">
        <p class="mb-3 text-[11px] uppercase tracking-[0.3em] text-stone-500">Convite atelier</p>
        <h3 class="font-heading text-4xl text-stone-950">10% na primeira experiencia.</h3>
        <p class="mt-4 text-base leading-7 text-stone-600">Assine a newsletter e receba acesso antecipado a lancamentos, curadorias e campanhas sazonais.</p>
        <div class="mt-8 flex gap-3">
          <button type="button" class="btn-primary" (click)="closed.emit()">Quero receber</button>
          <button type="button" class="btn-outline" (click)="closed.emit()">Agora nao</button>
        </div>
      </div>
    </div>
  `
})
export class PromoModalComponent {
  readonly open = input(false);
  readonly closed = output<void>();
}