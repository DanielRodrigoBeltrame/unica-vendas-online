import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-button',
  standalone: true,
  imports: [NgClass],
  template: `
    <button type="button" [ngClass]="classes()"><ng-content /></button>
  `
})
export class UiButtonComponent {
  readonly variant = input<'primary' | 'outline' | 'gold'>('primary');
  readonly full = input(false);

  classes(): string {
    const base = this.full() ? 'w-full ' : '';
    if (this.variant() === 'outline') {
      return `${base}btn-outline`;
    }

    if (this.variant() === 'gold') {
      return `${base}btn-gold`;
    }

    return `${base}btn-primary`;
  }
}