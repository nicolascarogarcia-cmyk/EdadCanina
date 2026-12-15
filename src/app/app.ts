import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly titulo = signal('EdadCanina');

  /** Lo que el usuario ha escrito en el campo (siempre texto). */
  protected readonly edadTexto = signal('');

  /** Resultado del último cálculo; null mientras no se haya calculado. */
  protected readonly edadHumana = signal<number | null>(null);

  protected calcular(evento: SubmitEvent): void {
    evento.preventDefault(); // evita que el formulario recargue la página
    const anios = Number(this.edadTexto());
    this.edadHumana.set(anios * 7);
  }
}
