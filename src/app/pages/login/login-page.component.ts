import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiButtonComponent } from '../../shared/ui-button/ui-button.component';
import { UiInputComponent } from '../../shared/ui-input/ui-input.component';

@Component({
  standalone: true,
  imports: [RouterLink, UiButtonComponent, UiInputComponent],
  template: `
    <div class="mx-auto max-w-md px-4 py-12">
      <p class="section-subtitle">Acesso</p>
      <h1 class="section-title">Entre na sua conta.</h1>
      <div class="mt-8 space-y-4 rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm">
        <app-ui-input label="Email" type="email" placeholder="voce@exemplo.com" />
        <app-ui-input label="Senha" type="password" placeholder="••••••••" />
        <app-ui-button [full]="true">Entrar</app-ui-button>
        <p class="text-center text-sm text-stone-500">Ainda nao tem conta? <a routerLink="/cadastro" class="text-stone-900 underline">Criar cadastro</a></p>
      </div>
    </div>
  `
})
export class LoginPageComponent {}