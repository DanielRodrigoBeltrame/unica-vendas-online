import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Banner } from '../../models/catalog.models';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="relative overflow-hidden rounded-[32px] bg-[#efe4d9]">
      <img [src]="banner().image" [alt]="banner().title" class="h-[32rem] w-full object-cover object-center md:h-[40rem]" />
      <div class="absolute inset-0 bg-gradient-to-r from-stone-950/60 via-stone-950/20 to-transparent"></div>
      <div class="absolute inset-0 flex items-center">
        <div class="max-w-xl px-6 text-white md:px-14">
          <p class="mb-4 text-[11px] uppercase tracking-[0.34em] text-stone-100/90">{{ banner().eyebrow }}</p>
          <h1 class="mb-6 max-w-lg font-heading text-5xl leading-tight md:text-7xl">{{ banner().title }}</h1>
          <p class="mb-8 max-w-md text-base leading-7 text-stone-100/90 md:text-lg">{{ banner().subtitle }}</p>
          <a [routerLink]="banner().ctaLink" class="btn-gold">{{ banner().ctaLabel }}</a>
        </div>
      </div>
    </section>
  `
})
export class HeroBannerComponent {
  readonly banner = input.required<Banner>();
}