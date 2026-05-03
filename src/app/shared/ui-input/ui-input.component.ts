import { Component, input } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-ui-input',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule],
  template: `
    <mat-form-field appearance="outline" class="w-full">
      <mat-label>{{ label() }}</mat-label>
      <input matInput [type]="type()" [placeholder]="placeholder()" />
    </mat-form-field>
  `
})
export class UiInputComponent {
  readonly label = input.required<string>();
  readonly placeholder = input('');
  readonly type = input('text');
}