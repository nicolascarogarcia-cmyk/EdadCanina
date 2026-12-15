import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { Calculadora } from '../../servicios/calculadora';
import { EDAD_MAXIMA, EDAD_MINIMA, validarEdad } from '../../modelo/edad-canina';

/** VISTA: formulario de entrada. Le pasa el texto al controlador y muestra los errores. */
@Component({
  imports: [],
  selector: 'app-formulario-edad',
  styleUrl: './formulario-edad.scss',
  templateUrl: './formulario-edad.html',
})
export class FormularioEdad {
  private readonly calculadora = inject(Calculadora);

  protected readonly minimo = EDAD_MINIMA;
  protected readonly maximo = EDAD_MAXIMA;

  protected readonly edadTexto = signal('');
  protected readonly intentado = signal(false);
  protected readonly error = computed(() => validarEdad(this.edadTexto()));
  protected readonly mostrarError = computed(() => this.intentado() && this.error() !== null);

  private readonly campoEdad = viewChild.required<ElementRef<HTMLInputElement>>('campoEdad');

  protected enviar(evento: SubmitEvent): void {
    evento.preventDefault();
    this.intentado.set(true);
    const error = this.calculadora.calcular(this.edadTexto());
    if (error !== null) {
      this.campoEdad().nativeElement.focus();
    }
  }
}
