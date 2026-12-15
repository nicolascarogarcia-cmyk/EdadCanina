import { Service, signal } from '@angular/core';
import { Calculo, calcularEdadHumana, validarEdad } from '../modelo/edad-canina';

/**
 * CONTROLADOR: guarda el estado de la app y aplica las reglas del modelo.
 * @Service() lo registra automáticamente: cualquier componente lo obtiene con inject(Calculadora).
 */
@Service()
export class Calculadora {
  private readonly _ultimo = signal<Calculo | null>(null);

  /** Último cálculo correcto (solo lectura desde fuera). */
  readonly ultimo = this._ultimo.asReadonly();

  /** Calcula a partir del texto del campo. Devuelve el error, o null si todo ha ido bien. */
  calcular(texto: string): string | null {
    const error = validarEdad(texto);
    if (error !== null) {
      this._ultimo.set(null);
      return error;
    }
    const edadPerro = Number(texto);
    this._ultimo.set({ edadPerro, edadHumana: calcularEdadHumana(edadPerro) });
    return null;
  }
}
