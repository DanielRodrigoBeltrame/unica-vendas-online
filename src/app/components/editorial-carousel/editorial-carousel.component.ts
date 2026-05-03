import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-editorial-carousel',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex gap-4 overflow-x-auto pb-2">
      <article *ngFor="let slide of slides" class="min-w-[240px] overflow-hidden rounded-[22px] bg-white shadow-sm">
        <img [src]="slide.image" [alt]="slide.title" class="h-72 w-full object-cover" />
        <div class="p-4">
          <p class="text-[11px] uppercase tracking-[0.28em] text-stone-500">{{ slide.label }}</p>
          <h3 class="mt-2 font-heading text-2xl text-stone-950">{{ slide.title }}</h3>
        </div>
      </article>
    </div>
  `
})
export class EditorialCarouselComponent {
  readonly slides = [
    {
      label: 'Look 01',
      title: 'Neutros com brilho discreto',
      image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80'
    },
    {
      label: 'Look 02',
      title: 'Alfaiataria feminina leve',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80'
    },
    {
      label: 'Look 03',
      title: 'Texturas que elevam o basico',
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80'
    }
  ];
}