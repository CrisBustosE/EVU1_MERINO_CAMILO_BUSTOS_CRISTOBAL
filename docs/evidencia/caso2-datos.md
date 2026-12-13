# Caso 2: datos y protocolo de medición (rendimiento de la lista)

Base: `main` en `ccd4085` (con #22). APK release `e2e/logs/baseline/app-release-main.apk`, sha256 `8640d03d79df39758790532d27243711205595f01579d3907ccdfcc03aeb822d`. Dispositivo: Pixel_8 (API 37, 1080x2400, 420 dpi), emulador en el equipo de desarrollo.

## Conjunto de datos

Generado por `e2e/perf/data.ts` (`seedTasks(n)`, determinista, sin azar) y sembrado por la UI con `createTask` (`e2e/perf/seed.e2e.ts`). Títulos `Tarea 01` a `Tarea 50`; `n` = número de la tarea, `r = n % 5`:

| Regla | Tareas | Cantidad | Descripción |
|---|---|---|---|
| `r` en {1, 2, 4} | 01 02 04 06 07 09 11 12 14 16 17 19 21 22 24 26 27 29 31 32 34 36 37 39 41 42 44 46 47 49 | 30 | `Descripción NN. ` + texto fijo; 228 caracteres (la tarjeta muestra "Ver más") |
| `r` = 3 | 03 08 13 18 23 28 33 38 43 48 | 10 | `Nota corta NN` (una línea) |
| `r` = 0 | 05 10 15 20 25 30 35 40 45 50 | 10 | sin descripción |

Control: las primeras 5 (`PERF_COUNT=5`: 01 02 04 largas, 03 corta, 05 sin descripción).

Reproducir: `E2E_APK=<apk> PERF_COUNT=50 npx wdio run perf/wdio.perf.conf.ts` (desde `e2e/`; parte de `resetApp()` y luego no borra datos), después `npx tsx perf/measure.ts <etiqueta> 7`.

## Protocolo (`e2e/perf/measure.ts`)

Por repetición: `am force-stop`, 1,5 s, abrir con `monkey` (LAUNCHER), esperar inactividad (>= 4 s y 3 lecturas seguidas de `Total frames rendered` sin cambio, una por segundo), `dumpsys gfxinfo com.anonymous.todoapp reset`, 10 ciclos de `input swipe 540 1900 540 700 600` y `input swipe 540 700 540 1900 600` en un solo `adb shell`, `dumpsys gfxinfo`. Crudo en `e2e/logs/perf/<etiqueta>-rNN.txt` (ignorada por git). 7 repeticiones por condición.

Cada cifra sale del crudo: `Total frames rendered`, `Janky frames` (cantidad y %), percentiles 50/90/95/99 de `gfxinfo`.
