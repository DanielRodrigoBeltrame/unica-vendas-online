import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiButtonComponent } from '../../shared/ui-button/ui-button.component';
import { UiInputComponent } from '../../shared/ui-input/ui-input.component';

@Component({
  standalone: true,
  imports: [RouterLink, UiButtonComponent, UiInputComponent],
  template: `
    <div class="mx-auto max-w-2xl px-4 py-12">
      <p class="section-subtitle">Cadastro</p>
      <h1 class="section-title">Crie sua conta e acompanhe sua curadoria.</h1>
      <div class="mt-8 grid gap-4 rounded-[28px] border border-stone-200 bg-white p-6 shadow-sm md:grid-cols-2">
        <app-ui-input label="Nome" />
        <app-ui-input label="Sobrenome" />
        <div class="md:col-span-2"><app-ui-input label="Email" type="email" /></div>
        <app-ui-input label="Telefone" />
        <app-ui-input label="Senha" type="password" />
        <div class="md:col-span-2"><app-ui-button [full]="true">Criar conta</app-ui-button></div>
        <p class="text-center text-sm text-stone-500 md:col-span-2">Ja possui acesso? <a routerLink="/login" class="text-stone-900 underline">Entrar</a></p>
      </div>
    </div>
  `
})
export class RegisterPageComponent {}