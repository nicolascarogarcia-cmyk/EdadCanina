/**
 * MODELO: datos y reglas de negocio de EdadCanina.
 * No sabe nada de Angular ni de la pantalla: son tipos y funciones puras.
 */

export const FACTOR_HUMANO = 7;
export const EDAD_MINIMA = 1;
export const EDAD_MAXIMA = 30;

/** Un cálculo ya hecho. */
export interface Calculo {
  edadPerro: number;
  edadHumana: number;
}

/** Devuelve el mensaje de error del texto introducido, o null si es válido. */
export function validarEdad(texto: string): string | null {
  const limpio = texto.trim();
  if (limpio === '') {
    return 'Escribe la edad de tu perro.';
  }
  const anios = Number(limpio);
  if (!Number.isInteger(anios)) {
    return 'Escribe un número entero, sin decimales.';
  }
  if (anios < EDAD_MINIMA || anios > EDAD_MAXIMA) {
    return `La edad debe estar entre ${EDAD_MINIMA} y ${EDAD_MAXIMA} años.`;
  }
  return null;
}

/** Edad del perro en años humanos. */
export function calcularEdadHumana(edadPerro: number): number {
  return edadPerro * FACTOR_HUMANO;
}
