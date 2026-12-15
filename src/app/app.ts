import { Component, inject, signal } from '@angular/core';
import { FormularioEdad } from './componentes/formulario-edad/formulario-edad';
import { ResultadoEdad } from './componentes/resultado-edad/resultado-edad';
import { Calculadora } from './servicios/calculadora';

@Component({
  selector: 'app-root',
  imports: [FormularioEdad, ResultadoEdad],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly titulo = signal('EdadCanina');
  protected readonly calculadora = inject(Calculadora);
}
