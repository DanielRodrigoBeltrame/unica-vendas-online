import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="grid gap-4" [ngClass]="gridClass()">
      <div *ngFor="let item of items()" class="overflow-hidden rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
        <div class="skeleton mb-4 h-52 w-full"></div>
        <div class="skeleton mb-2 h-4 w-24"></div>
        <div class="skeleton mb-2 h-6 w-3/4"></div>
        <div class="skeleton h-5 w-1/3"></div>
      </div>
    </div>
  `
})
export class LoadingSkeletonComponent {
  readonly count = input(4);
  readonly gridClass = input('grid-cols-1 md:grid-cols-2 xl:grid-cols-4');

  items(): number[] {
    return Array.from({ length: this.count() }, (_, index) => index);
  }
}