/** Conjunto de datos del caso 2 (ver docs/evidencia/caso2-datos.md). Determinista: sin azar. */
const LONG_BODY =
  'Texto de relleno para medir el renderizado de la lista con varias líneas visibles y el texto oculto de medición, ' +
  'repetido hasta superar con holgura las tres líneas que muestra la tarjeta antes de ofrecer Ver más.';

export interface SeedTask {
  title: string;
  description: string;
}

export function seedTasks(count = 50): SeedTask[] {
  return Array.from({ length: count }, (_, i) => {
    const n = i + 1;
    const nn = String(n).padStart(2, '0');
    const r = n % 5;
    // r in {1,2,4}: descripción larga (30 de 50); r=3: una línea; r=0: sin descripción.
    const description =
      r === 1 || r === 2 || r === 4 ? `Descripción ${nn}. ${LONG_BODY}` : r === 3 ? `Nota corta ${nn}` : '';
    return { title: `Tarea ${nn}`, description };
  });
}
