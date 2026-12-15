import { Component, input } from '@angular/core';
import { Calculo } from '../../modelo/edad-canina';

/** VISTA: muestra el resultado que recibe del componente padre. */
@Component({
  imports: [],
  selector: 'app-resultado-edad',
  styleUrl: './resultado-edad.scss',
  templateUrl: './resultado-edad.html',
})
export class ResultadoEdad {
  /** Dato de entrada: el padre lo pasa con [calculo]="…". */
  readonly calculo = input<Calculo | null>(null);
}
