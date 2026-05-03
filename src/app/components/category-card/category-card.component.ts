import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Category } from '../../models/catalog.models';

@Component({
  selector: 'app-category-card',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a [routerLink]="['/produtos']" class="group relative block overflow-hidden rounded-[24px] bg-stone-100">
      <img [src]="category().image" [alt]="category().name" class="h-72 w-full object-cover transition duration-700 group-hover:scale-105" />
      <div class="absolute inset-0 bg-gradient-to-t from-stone-950/55 via-stone-950/15 to-transparent"></div>
      <div class="absolute inset-x-0 bottom-0 p-6 text-white">
        <p class="mb-2 text-[11px] uppercase tracking-[0.28em] text-stone-100/80">Curadoria</p>
        <h3 class="font-heading text-3xl">{{ category().name }}</h3>
        <p class="mt-2 max-w-xs text-sm leading-6 text-stone-100/85">{{ category().description }}</p>
      </div>
    </a>
  `
})
export class CategoryCardComponent {
  readonly category = input.required<Category>();
}