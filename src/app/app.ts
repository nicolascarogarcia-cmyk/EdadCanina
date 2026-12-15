import { Component, ElementRef, computed, signal, viewChild } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly titulo = signal('EdadCanina');

  protected readonly edadTexto = signal('');
  protected readonly edadHumana = signal<number | null>(null);

  /** true en cuanto el usuario intenta calcular por primera vez. */
  protected readonly intentado = signal(false);

  /** Mensaje de error del valor actual, o null si es válido. Se recalcula solo. */
  protected readonly error = computed(() => this.validar(this.edadTexto()));

  /** Solo se muestra el error después de intentar calcular (no mientras se escribe). */
  protected readonly mostrarError = computed(() => this.intentado() && this.error() !== null);

  /** Referencia al <input #campoEdad> para poder devolverle el foco. */
  private readonly campoEdad = viewChild.required<ElementRef<HTMLInputElement>>('campoEdad');

  protected calcular(evento: SubmitEvent): void {
    evento.preventDefault();
    this.intentado.set(true);

    if (this.error() !== null) {
      this.edadHumana.set(null);
      this.campoEdad().nativeElement.focus(); // el foco vuelve al campo con el error
      return;
    }
    this.edadHumana.set(Number(this.edadTexto()) * 7);
  }

  private validar(texto: string): string | null {
    const limpio = texto.trim();
    if (limpio === '') {
      return 'Escribe la edad de tu perro.';
    }
    const anios = Number(limpio);
    if (!Number.isInteger(anios)) {
      return 'Escribe un número entero, sin decimales.';
    }
    if (anios < 1 || anios > 30) {
      return 'La edad debe estar entre 1 y 30 años.';
    }
    return null;
  }
}
