import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from '../../components/footer/footer.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <div class="min-h-screen bg-white text-stone-900">
      <app-navbar />
      <main class="page-enter">
        <router-outlet />
      </main>
      <app-footer />
    </div>
  `
})
export class ShellComponent {}