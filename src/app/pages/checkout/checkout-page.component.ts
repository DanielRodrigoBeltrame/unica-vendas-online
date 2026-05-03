import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatStepperModule } from '@angular/material/stepper';

@Component({
  standalone: true,
  imports: [FormsModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatRadioModule, MatStepperModule],
  template: `
    <div class="mx-auto max-w-5xl px-4 py-8 lg:px-8">
      <p class="section-subtitle">Checkout</p>
      <h1 class="section-title mb-8">Finalizacao em etapas, simples e elegante.</h1>

      <div class="rounded-[28px] border border-stone-200 bg-white p-4 md:p-8">
        <mat-stepper orientation="vertical" linear>
          <mat-step label="Dados pessoais">
            <div class="grid gap-4 py-4 md:grid-cols-2">
              <mat-form-field appearance="outline"><mat-label>Nome completo</mat-label><input matInput /></mat-form-field>
              <mat-form-field appearance="outline"><mat-label>Email</mat-label><input matInput /></mat-form-field>
              <mat-form-field appearance="outline"><mat-label>Telefone</mat-label><input matInput /></mat-form-field>
            </div>
            <button mat-raised-button color="primary" matStepperNext>Continuar</button>
          </mat-step>
          <mat-step label="Entrega">
            <div class="grid gap-4 py-4 md:grid-cols-2">
              <mat-form-field appearance="outline" class="md:col-span-2"><mat-label>Endereco</mat-label><input matInput /></mat-form-field>
              <mat-form-field appearance="outline"><mat-label>Cidade</mat-label><input matInput /></mat-form-field>
              <mat-form-field appearance="outline"><mat-label>CEP</mat-label><input matInput /></mat-form-field>
            </div>
            <button mat-button matStepperPrevious>Voltar</button>
            <button mat-raised-button color="primary" matStepperNext>Continuar</button>
          </mat-step>
          <mat-step label="Pagamento">
            <div class="py-4">
              <mat-radio-group class="flex flex-col gap-3">
                <mat-radio-button value="pix">Pix com confirmacao visual</mat-radio-button>
                <mat-radio-button value="cartao">Cartao de credito</mat-radio-button>
                <mat-radio-button value="boleto">Boleto bancario</mat-radio-button>
              </mat-radio-group>
            </div>
            <button mat-button matStepperPrevious>Voltar</button>
            <button mat-raised-button color="primary" matStepperNext>Continuar</button>
          </mat-step>
          <mat-step label="Revisao">
            <div class="space-y-3 py-4 text-sm text-stone-700">
              <p>Produto selecionado, endereco e forma de pagamento revisados para uma compra tranquila.</p>
              <p>Total visual do pedido: R$ 1.002,80</p>
            </div>
            <button mat-button matStepperPrevious>Voltar</button>
            <button mat-raised-button color="primary">Finalizar pedido</button>
          </mat-step>
        </mat-stepper>
      </div>
    </div>
  `
})
export class CheckoutPageComponent {}