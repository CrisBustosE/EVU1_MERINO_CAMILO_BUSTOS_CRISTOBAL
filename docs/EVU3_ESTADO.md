# EVU3: estado del trabajo

Corte: 2026-12-13. Los datos salen de salidas reales de esta sesión; lo que es inferencia o dato del usuario lo dice.

## 1. Ramas y PRs

| PR | Rama | Base | Contenido |
|---|---|---|---|
| #11 | `docs/evu3-scope` | `main` | `docs/EVU3_PLAN.md`, `docs/EVU3_SETUP_WINDOWS.md`, excepción EVA 3 en `AGENTS.md` |
| #12 | `chore/android-native-config` | `main` | `android.package`, permisos de ubicación, script `android:build` |
| #13 | `chore/e2e-testids` | `main` | `testID` en la UI, 8 tests Jest nuevos (139 en total), `coverage/` ignorado |
| #14 | `test/e2e-setup` | #13 | Paquete `e2e/` (Appium + WebdriverIO + Mocha), smoke |
| #15 | `test/e2e-tasks` | #14 | `e2e/specs/tasks.e2e.ts` (7 casos) y `e2e/helpers/tasks.ts` |
| #16 | `test/e2e-stability` | #15 | `resetApp()` con espera de la tarea, diagnóstico de fallos, evidencia de la Depuración 1 |
| #17 | `docs/evu3-pixel4-api30` | `main` | Matriz de dispositivos con la corrida en Pixel4_API30 (aporte de Camilo) |
| #18 | `chore/security-audit` | `main` | Auditoría de seguridad (sección 8) y `.env` en `.gitignore` |
| #19 | `test/e2e-device-apis` | `main` | `e2e/helpers/device.ts`, specs de permisos (6) y ubicación (5) |
| #20 | `docs/evu3-readme` | `main` | Sección de la Unidad 3 del README (Camilo; fusionó Cristóbal) |
| #21 | `fix/form-keyboard-notices` | `main` | Corrección del teclado (Depuración 3) y regresión E2E |
| #22 | `docs/readme-eva3-update` | `main` | Actualización del README de la EVA 3 |
| #23 | `perf/taskitem-measure` | `main` | Caso 2 (sección 11) y scripts `e2e/perf/` |
| #24 | `test/e2e-api30-skip` | `main` | Omitir casos E2E por capacidad del dispositivo (Camilo; fusionó Camilo) |
| #25 | `docs/readme-final` | `main` | README y estado finales de la EVA 3 con la matriz de la suite de 21 verificada |
| #26 | `docs/readme-sdk-images` | `main` | Capturas del SDK y del Device Manager en el README |

La tabla cubre hasta el #26; el PR que la actualiza no se lista a sí mismo.

Mergeados en `main` con merge commit (no squash): #11 a #26 (quién fusionó cada uno: README, tabla de proceso). `main` en `221f9ae` tras el #24.

Lo ya integrado en `main` de la cadena:
- `e2e/wdio.conf.ts`: hook `afterTest` (guarda screenshot y page source en `e2e/logs/` si una prueba falla) y `'appium:autoLaunch': false`.
- `e2e/helpers/app.ts`: `resetApp()` con espera de la tarea (Depuración 1, sección 4).
- `docs/img/eva3/` (`pixel-api34-app.png`, `depuracion1-splash-bloqueado.png`, `pixel4-api30-e2e.png`), `docs/evidencia/` y este archivo.
- El trabajo en `e2e/` (Appium, APK release) está autorizado por el usuario y cubierto por la excepción EVA 3 del PR #11, ya mergeado.

## 2. Entorno

| AVD | Sistema | Datos |
|---|---|---|
| Pixel_8 | Android 17 / API 37 | 1080x2400, 420 dpi, x86_64 (verificado con `adb shell getprop`/`wm`) |
| Pixel_API34 | Android 14 / API 34 | 1080x2400, 420 dpi, x86_64 (verificado con `adb shell getprop`/`wm`) |
| Pixel4_API30 | Android 11 / API 30 | 1080x2280, 440 dpi, x86_64, imagen Google APIs; 2048 MB de RAM, 2 núcleos (verificado por Camilo con `getprop`/`wm`; dato del usuario) |

- Pixel4_API30 corre en el equipo de Camilo (dato del usuario): Intel Core i3-10110U, 12 GB de RAM, Windows 11, aceleración WHPX. El emulador dibuja por software (el driver Vulkan de la GPU integrada no es compatible). APK release compilado por Cristóbal e instalado con `adb install`, sin compilar en ese equipo.
- Levantar el emulador: `emulator -list-avds` y `emulator -avd <nombre>` (comandos del plan EVU3; no los ejecuté yo). Con `adb devices` se lee el udid.
- Variables: `E2E_APK` (ruta del APK), `E2E_UDID` (por defecto `emulator-5554`), `E2E_DEVICE_NAME` (por defecto `Pixel_8`, solo etiqueta).
- APK release: `android/app/build/outputs/apk/release/app-release.apk`. Se compila con Gradle, un build a la vez.
- Versiones por el Node instalado (v24.14.1): appium 3.9.1, driver uiautomator2 8.7.3, webdriverio y `@wdio/*` 9.32.0.
- Desde cero: `npm --prefix e2e install`, `npm --prefix e2e run driver:install`, emulador encendido con el APK compilado, `npm run e2e`.

## 3. Suite

8 pruebas: smoke 1 + tasks 7 (crear, título vacío, editar, eliminar, persistencia, ordenar, ver más/menos).

| Dispositivo | Corridas | Resultado | Tiempo |
|---|---|---|---|
| Pixel_8 | 3 seguidas tras corregir esperas del helper | 3/3 verdes | 1:54, 1:56, 1:57 |
| Pixel_8 | antes de la corrección | 1 fallo en 3 (ordenar, lista vacía por no esperar) | ~1:45 |
| Pixel_API34 | 3 seguidas | 3/3 verdes | 1:38, 1:44, 1:40 |
| Pixel_API34 | desinstalar + suite, ciclos 1 y 2 | verdes | 1:47, 1:42 |
| Pixel_API34 | primera corrida en frío, ciclo 3, ciclo 1 con `autoLaunch:false` | 1 fallo cada una (`fab-add-task`) | 2:19, 2:22, 2:14 |
| Pixel4_API30 | 3 (16:29, 17:07 y 17:11 UTC) | 3/3 verdes (8/8 en cada una) | 5:02, 4:13, 4:12 |
| Pixel4_API30 | 1, suite completa de 21 pruebas (smoke 1 + tasks 7 + permisos 8 + ubicación 5), APK `app-release-main.apk` (sha256 `8640d03d…`) | 13 verdes y 8 omitidas: en API 30 no existen `cmd location providers` (ubicación 5) ni `pm set-permission-flags` (permisos 3: ubicación bloqueada, "Abrir ajustes", cámara bloqueada), ambos responden "Unknown command". Resumen: `docs/evidencia/pixel4-api30-suite21.txt` | 10:36 |

Antes del cambio en `resetApp()`, en Pixel_API34: 8 corridas completas, 3 con el fallo de `fab-add-task` (3 de 8). Desglose: primera corrida en frío (falló), 3 seguidas (verdes), ciclos 1 y 2 de desinstalar + suite (verdes), ciclo 3 (falló), ciclo 1 con `autoLaunch:false` (falló). En Pixel_8, 6 corridas sin este fallo (3 tras corregir esperas, 3 antes; el único fallo de esas 3 fue otro: ordenar, por no esperar la lista).

Pixel4_API30 (corrida de Camilo con `npm run e2e`, dato del usuario): smoke 12,3 / 9,4 / 9,8 s; tareas 4m 0,5 s / 3m 41,6 s / 3m 35,8 s. Entre la corrida 1 y la 2 se actualizó `main` con `git pull` (sin cambios en `e2e/`). Captura de la corrida 1: `docs/img/eva3/pixel4-api30-e2e.png`. El total es el tiempo completo que informa WebdriverIO (incluye levantar Appium y crear la sesión de cada archivo de pruebas), por eso no coincide con la suma de smoke y tareas. El tiempo es mayor que en Pixel_8 y Pixel_API34 por el equipo anfitrión y el renderizado por software, no por la app.

## 3b. Suite de 21 verificada (hash del APK instalado leído en el dispositivo)

APK de `main` (`8640d03d79df3975…`). Fuente: `docs/evidencia/matriz-final.txt` y `docs/evidencia/pixel4-api30-suite21.txt`.

| Dispositivo | Corrida | Pasan | Fallan | Omitidas | Tiempo | Hash instalado |
|---|:---:|:---:|:---:|:---:|---|---|
| Pixel_8 | 1 | 21 | 0 | 0 | 320 s | leído antes y después |
| Pixel_8 | 2 | 21 | 0 | 0 | 276 s | antes a mano justo antes de lanzar; después tras la corrida |
| Pixel_8 | 3 | 21 | 0 | 0 | 238 s | leído antes y después |
| Pixel_API34 | 1 | 21 | 0 | 0 | 264 s | leído antes y después |
| Pixel_API34 | 2 | 21 | 0 | 0 | 267 s | leído antes y después |
| Pixel_API34 | 3 | 21 | 0 | 0 | 268 s | leído antes y después |
| Pixel4_API30 | 1 | 13 | 0 | 8 (capacidad) | 10:36 (tiempo total de la corrida) | el del archivo instalado con `adb install -r`, no leído en el dispositivo |

- Pixel_8: 3 corridas válidas de 5 intentadas con `main`; se descartaron la que se colgó a las 14 pruebas y la que encontró el emulador `offline` (causa no investigada).
- Descartada: la primera serie final (Pixel_8 ×3 a 21/21 con la variante instrumentada `612cb096…`; Pixel_API34 ×3 a 17/4 con APK no verificado, mismas 4 fallas de ubicación que el baseline anterior a #21).
- Pixel_API34, `permissions.e2e.ts` solo: baseline pre-#21 (`2d8e0a7b…`, `install -r`) 4 pasan / 4 fallan; `main` con desinstalación e instalación limpia, 8 de 8; una corrida por APK.
- Se observó que el hash instalado no cambió tras corridas con `E2E_APK`, coherente con que Appium no reinstala un APK con el mismo `versionCode` (no probado). Antes de cada serie: desinstalar, instalar y verificar el hash.
- Observación: con el emulador Pixel_8 de horas encendido fallaron 3 casos de cámara de `permissions.e2e.ts` (18/3 en 3 corridas; solo `permissions` sobre `main` 5/3), con APK no verificado; no se probó la causa.
- La corrida 1 de Pixel_API34 de una serie anterior se perdió (registro borrado).

## 4. Depuración 1: `fab-add-task` no aparece (splash bloqueado)

**a) Síntoma.** `fab-add-task` no se encuentra de forma intermitente: 1 de 4 corridas en API 34 en frío; luego en el ciclo 3 de desinstalar + suite y en el ciclo 1 con `autoLaunch:false`. Las pruebas fallidas fueron distintas: la 1, la 1 y la 7. Error: `Can't call click on element ... resourceId("fab-add-task") because element wasn't found`.

**b) Hipótesis descartadas.**
- Arranque lento: `am start -W` en 10 arranques en frío dio TotalTime 539 a 1555 ms (mediana 838,5); `fab-add-task` aparece a los 3 a 4 s (incluye ~2,1 s de latencia del dump).
- Diálogo del sistema: la captura del hook muestra el splash de Expo, sin diálogo.

**c) Causa demostrada con logcat.** `pm clear` + relanzamiento. El sistema dispara "Destroy timeout of remove-task" entre 1,03 y 1,07 s después de cada `pm clear` (6 de 6 filas). Si el proceso nuevo arranca unos 150 ms o menos antes, `am_kill ... remove task` lo mata y queda el splash (`failed to attach` a los 10 s).
- Aciertos con 260 ms o más entre arranque y temporizador; fallos con 100 ms (04:39:17) y 145 ms (04:47:50).
- El umbral exacto es inferencia (2 fallos y 5 aciertos).
- Existe en todas las pruebas: el temporizador aparece en cada relanzamiento tras `pm clear`; solo el tiempo decide si rompe.

**d) Primer intento: `autoLaunch:false`.** Quita el lanzamiento de Appium al crear la sesión (verificado en el log de Appium). No corrige la causa: el fallo se reprodujo después. Se mantiene por quitar un arranque innecesario.

**e) Corrección aplicada (variante A, resuelta).** `resetApp()`: `terminateApp`, sondeo con `driver.waitUntil` (timeout 10 s, intervalo 100 ms) hasta que `dumpsys activity activities` no muestre `* Task{` ni `ActivityRecord{` del paquete, `pm clear`, `activateApp`. No se sondea `pidof`: `terminateApp` ya espera a que el proceso muera. La línea residual `mLastFocusedRootTask=Task{...}` queda para siempre en el dump y se ignora a propósito. La variante B (pausa fija de ~1,5 s) no hizo falta.

**f) Verificación (resuelta).** Pixel_API34, mediciones en el dispositivo (`depuracion1-medicion_a.txt`, `depuracion1-medicion_bcd.txt`), con `adb logcat -b all -c` antes de cada una:
- Tras `terminateApp` (= `am force-stop`) el proceso muere al instante y la tarea desaparece de `dumpsys` a 0,98 / 1,00 / 1,08 s (3 de 3).
- Control negativo: `pm clear` con la app terminada y sin tarea, 5 de 5 sin "Destroy timeout of remove-task".
- Controles positivos: `pm clear` con la app viva, 3 de 3 con el temporizador a +1,06 s; force-stop + `pm clear` inmediato, 3 de 3 con el temporizador. Esperar a que desaparezca la tarea es necesario y suficiente en estas mediciones.
- Criterio de aceptación (`depuracion1-ciclos_api34.txt`, `depuracion1-ciclos_pixel8.txt`): `adb uninstall` + suite con logcat completo por ciclo. Pixel_API34: 5 ciclos, 8/8 pruebas verdes (119 a 125 s). Pixel_8: 3 ciclos, 8/8 verdes (111 a 124 s). En los 8 logcats: 0 "Destroy timeout of remove-task", 0 `am_kill ... remove task`, 0 `failed to attach`.
- Resultado: antes, en Pixel_API34, 3 fallos de `fab-add-task` en 8 corridas completas (desglose en la sección 3); después, 0 fallos en 8 ciclos (5 en Pixel_API34 y 3 en Pixel_8). **Muestra pequeña**: sirve para el criterio, no descarta una tasa baja. Pixel_8 corrió con Pixel_API34 encendido pero inactivo.
- `restartApp()` no se modificó (relanza tras el force-stop sin esperar la tarea); el evento no apareció en los 8 logcats.

**g) Evidencia.**
- `docs/img/eva3/depuracion1-splash-bloqueado.png`
- `docs/evidencia/depuracion1-logcat-carrera.txt`
- `docs/evidencia/depuracion1-medicion_a.txt`, `depuracion1-medicion_bcd.txt`, `depuracion1-ciclos_api34.txt`, `depuracion1-ciclos_pixel8.txt` (los logcat completos de cada ciclo quedan en `e2e/logs/`, ignorada por git)
- `docs/img/eva3/pixel-api34-app.png`
- Limitaciones: el XML del hook no se guarda con la app en el splash (`getPageSource` agota su espera); `adb logcat -c` no vació el buffer de eventos, usar `adb logcat -b all -c` (sin verificar).

## 5. Pendientes

- Specs de foto (permisos y ubicación hechos, sección 9).
- Caso 2 (rendimiento) cerrado como resultado negativo (sección 11).
- Casos del FAB sobre "Eliminar" (el del teclado está resuelto: sección 10).
- Matriz de la suite de 21 verificada en los tres emuladores (sección 3b); causa del cuelgue de Pixel_8 sin investigar.
- README final en la raíz (rama `docs/readme-final`, en revisión). Entrega (datos del usuario): URL del repo en un txt; todo en `main` antes del lunes 14 a las 23:59; capturas dentro del repo; tag `eva3-entrega`.

## 6. Reglas de trabajo

- No inventar selectores ni datos; mostrar salidas reales.
- No debilitar aserciones para que una prueba pase.
- Sin commit ni push sin confirmación.
- Un build de Gradle a la vez.
- Salidas de máximo 40 líneas; lo largo va a `e2e/logs/` con ruta y resumen.

## 7. Decisiones

**Cadena de PR y orden de merge.** #11 y #12 van a `main`; #13 a `main`; #14 sobre #13; #15 sobre #14; #16 sobre #15. Orden: #11 primero, luego #12, #13, #14, #15 y #16, con merge commit (no squash).

**Entrega (datos del usuario).**
- La evaluación se presenta en el README; se entrega un txt con la URL del repo; el tag de entrega es `eva3-entrega`.
- Todo debe estar en `main` antes del lunes 14 a las 23:59; la meta del usuario es cerrar el domingo por la noche.
- El repo debe ser público y las capturas deben vivir dentro del repo (`docs/img/eva3/`).

**Idioma.** Prefijo Conventional Commits; mensaje de commit y título de PR en inglés; descripciones de PR, README e informe en español.

**Regla de cifras.** Toda cifra del informe sale de una tabla con su desglose; no se usan resúmenes ni denominadores sin verificar (el "3 de 12" fue un error corregido; la cifra verificada es 3 de 8, sección 3).

**Caso de depuración 2 (rendimiento), plan.** Medir con `adb shell dumpsys gfxinfo com.anonymous.todoapp` el porcentaje de frames lentos al hacer scroll con unas 50 tareas, antes y después de optimizar `TaskItem` (la medición del texto "gemelo" invisible). Build debug solo si hace falta.

**Caso de depuración 3, candidatos.** FAB sobre el último "Eliminar" y teclado cubriendo botones, solo si se confirman con una captura real.

**Reparto.** Foto, ubicación y permisos los hace el usuario con el agente, salvo que Camilo confirme que se encarga de ubicación y permisos.

## 8. Auditoría de seguridad

Rama `chore/security-audit` (desde `main`). Node v26.13.0, npm 11.20.0 (no la v24.14.1 de la sección 2). Salidas completas en `e2e/logs/` (ignorada por git).

| Hallazgo | Severidad | Acción |
|---|---|---|
| Raíz: 28 vulnerabilidades. 10 en el árbol de producción (`--omit=dev`): `cross-spawn`, `@expo/cli`, `zod`, `node-forge`, `ws`, `terser`, `minimatch`, `glob`, `@expo/fingerprint`, `expo`. Las 18 restantes, en jest/jest-expo | 1 crítica, 4 altas, 23 moderadas | Riesgo aceptado; `npm audit fix` revertido (abajo) |
| e2e/: 33 vulnerabilidades, todas en `devDependencies` (appium, `@wdio/*`, webdriverio, mocha) | 17 altas, 16 moderadas | Riesgo aceptado; `npm audit fix` no se ejecutó: ningún arreglo sin `--force` (todos piden versión mayor o no tienen arreglo) |
| `.env` no estaba en `.gitignore` (solo `.env*.local`) | baja | Agregado `.env` a `.gitignore` |
| Secretos: archivos sensibles versionados, claves/tokens en el árbol y en el historial (`git grep`, `git log --all -p`) | — | Sin hallazgos |
| `SYSTEM_ALERT_WINDOW` en el APK release; el código de la app no lo usa | baja | Anotado, sin cambio: quitarlo exige cambiar `app.json` y recompilar el APK |
| `npx expo install --check`: 8 paquetes debajo de la versión esperada por el SDK (p. ej. `expo` 58.0.19, esperada ~58.1.3) | — (compatibilidad) | Anotado, sin cambio |

**Cifras (`npm audit`).**

| Paquete | Crítica | Alta | Moderada | Total |
|---|---|---|---|---|
| Raíz, antes | 1 | 4 | 23 | 28 |
| Raíz `--omit=dev`, antes | 1 | 4 | 5 | 10 |
| Raíz, después (lock revertido) | 1 | 4 | 23 | 28 |
| e2e/, antes y después (sin fix) | 0 | 17 | 16 | 33 |

**Por qué no se aplicó el fix en la raíz.** `npm audit fix` (sin `--force`) cambió en el lock dos dependencias directas: `expo` 58.0.19 → 58.0.26 y `jest-expo` 58.0.15 → 58.0.16. En total cambiaron 198 entradas del lock, y se agregaron módulos nativos (`expo-constants`, `expo-font`). Habría que recompilar el APK y repetir el E2E. Se revirtió con `git checkout package-lock.json` + `npm ci`; el lock queda igual a `main`.

**Riesgo aceptado.** Las 10 de producción vienen de Expo CLI, Metro y el middleware de desarrollo de React Native (`npm explain`). Que ninguna llegue al APK es inferencia por esa ruta; no se revisó el bundle. La crítica (`cross-spawn`, advisory "cross-spawn: Command injection on Windows when spawning batch files") afecta al equipo de desarrollo, no a la app. El driver uiautomator2 (en `e2e/.appium`) no lo cubre `npm audit`.

**Permisos.**
- `app.json`: `ACCESS_COARSE_LOCATION`, `ACCESS_FINE_LOCATION`; textos de cámara, galería y ubicación en uso; `microphonePermission: false`.
- `npx expo config --type introspect`: agrega `INTERNET`, `SYSTEM_ALERT_WINDOW`, `VIBRATE`, `READ_EXTERNAL_STORAGE` y `WRITE_EXTERNAL_STORAGE` (`maxSdkVersion` 32), y `RECORD_AUDIO` con `tools:node="remove"`.
- APK release (`aapt dump permissions` sobre `app-release.apk` del Escritorio, `com.anonymous.todoapp` 1.0.0; es el APK de la matriz: Camilo lo instaló desde ese archivo con `adb install` para las 3 corridas, dato del usuario): ubicación aproximada y precisa, `INTERNET`, `READ_EXTERNAL_STORAGE`/`WRITE_EXTERNAL_STORAGE` (`maxSdkVersion` 32), `SYSTEM_ALERT_WINDOW`, `VIBRATE`, `CAMERA` y `DYNAMIC_RECEIVER_NOT_EXPORTED_PERMISSION` del propio paquete.
- Sin `ACCESS_BACKGROUND_LOCATION` ni `RECORD_AUDIO`. El código no usa `requestBackgroundPermissionsAsync`.

**Verificación tras revertir.** `npx tsc --noEmit` y `npm --prefix e2e run typecheck` sin errores; `npm test` 21 suites, 139 pruebas verdes; `npx expo install --check` termina con código 1 (8 paquetes, tabla de arriba).

## 9. Tarea 2: specs de permisos y ubicación (PR #19)

**Resultados.** `e2e/specs/permissions.e2e.ts` (6 casos) y `e2e/specs/location.e2e.ts` (5 casos), con helpers en `e2e/helpers/device.ts`.

| Dispositivo | Corridas | Resultado |
|---|---|---|
| Pixel_API34 | 3 corridas completas seguidas (smoke 1 + tasks 7 + permisos 6 + ubicación 5 = 19 pruebas) | 3/3 verdes (209, 219, 210 s) |
| Pixel_API34 | mutación: quitar `blockLocation()` del caso "ubicación bloqueada" (sha256 `d0323c5f…` a `0ea9d95c…`) | el caso falló; restaurado, hash `d0323c5f…` idéntico |
| Pixel_8 (API 37) | 1 corrida de cada spec nueva | permisos 6/6, ubicación 5/5 (55,3 s y 45,8 s) |

En Pixel4_API30 (Android 11) se omiten 8 casos de estos specs por comandos ausentes en el dispositivo (detección por sondeo, `supportsCommand` en `e2e/helpers/device.ts`); corrida y detalle en la sección 3.

En Pixel_8 no hubo diferencias: el diálogo del sistema (`com.android.permissioncontroller:id/permission_deny_button`), el `START` de `ActivityTaskManager` en logcat y `topResumedActivity` funcionaron igual (los casos que dependen de ellos pasaron). Solo se corrió la suite nueva ahí, no la completa.

**Desviaciones.**
- `adb emu geo fix` no es fiable en este AVD: 0 de 10 entregas bajo Appium. Se usan los proveedores de prueba de Android (`cmd location providers`, `network` y `gps`): 3 de 3 entregas en ~2 s, activos solo durante el spec de ubicación.
- Caso de timeout del GPS omitido: con una fuente de ubicación activa en el emulador no se reproduce; lo cubren los tests Jest del servicio.
- La dirección depende del geocodificador del sistema (puede requerir red): se acepta dirección legible o coordenadas. La precisión varía según la fuente que responda (se vio ± 5, 47 y 68 m), por eso solo se comprueba el formato `± N m`.
- "Abrir en mapas": el sistema redacta la URI en logcat (`dat=geo:`); las coordenadas no se verifican en E2E, las cubre el test Jest de `maps.ts`.

**Hallazgo de la app (teclado).** Con el teclado abierto, que es el estado inicial del formulario (el título toma el foco), el pie fijo recorta el aviso de permiso y su botón "Abrir ajustes": en el dump los bounds quedan vacíos (`[42,1348][1037,1342]`); con el teclado cerrado son `[42,1348][1037,1572]`. El usuario no ve el mensaje del criterio 14 hasta ocultar el teclado. Los casos de permisos ocultan el teclado antes de pulsar. Captura: `e2e/logs/dump/s3.png` (local, no versionada; falta copiarla a `docs/img/eva3/` si se usa como evidencia). Candidato a Depuración 3, aún sin confirmar como caso.

**Entorno.** Pixel_API34 se reinició en frío durante el trabajo para descartar estado de Google Play Services; el comportamiento de `geo fix` no mejoró después.

## 10. Depuración 3: aviso de permiso fuera de vista con el teclado abierto

**a) Síntoma.** Con el teclado abierto, que es el estado inicial del formulario (el título tiene `autoFocus`), el aviso de permiso de ubicación y su botón "Abrir ajustes" no se ven. En Pixel_8 el aviso llega con `bounds` `[1348,1342]` (alto negativo) con teclado y `[1348,1572]` sin teclado. Capturas: `docs/img/eva3/depuracion3-1-teclado-abierto.png`, `depuracion3-2-tras-scroll.png` y `depuracion3-3-teclado-cerrado.png`.

**b) Causa.** En Android el pie fijo (`FormActions`) queda sobre el teclado y el `ScrollView` se achica (en Pixel_8, viewport hasta y=1342 con el pie desde 1384). El contenido nuevo (aviso, error de GPS, bloque de ubicación) cae bajo el borde del `ScrollView` y no hay desplazamiento automático. Nada se pierde: el contenido existe y es alcanzable al desplazar. Roza el criterio 14 de `1_BRIEF.md` (mensaje claro y botón "Abrir ajustes"). El aviso de cámara no se ve afectado: queda más arriba y su caso pasó con el APK anterior. Que el diálogo del sistema devuelva el teclado porque el campo conserva el foco es una **inferencia** de lo observado con el intento A (abajo), no una medición directa.

**c) Prueba de regresión.** `permissions.e2e.ts`: dos casos con el teclado abierto (ubicación y cámara denegadas) que exigen alto de `bounds` positivo y que el aviso termine antes del pie fijo. Con el APK anterior (`main`), Pixel_8: ubicación **falla** (`hasHeight: false`), cámara pasa. Salida: `e2e/logs/rojo-teclado-apk-actual.txt` (local).

**d) Intento A: desplazar al final.** `scrollToEnd` del `ScrollView` al aparecer el aviso. Con solo `onContentSizeChange` no bastó (el diálogo oculta el teclado, el aviso aparece con el viewport grande y al volver el teclado no hay re-scroll); se añadió `onLayout`. Con A pasaron los casos nuevos, pero apareció una **regresión**: tras bajar, el campo del título queda fuera de vista.

| Escenario con A (Pixel_8) | `bounds` del campo tras tocarlo | ¿Visible? |
|---|---|---|
| a) ubicación agregada, título | [309,435] | sí |
| b) ubicación agregada, descripción | [518,781] | sí |
| c) aviso de permiso, título | **[0,0]** | **no** |
| d) aviso de permiso, descripción | [341,604] | sí |

Suite completa con A (APK `857eccef`, Pixel_8, 21 pruebas):

| Corrida | Resultado | Duración | Falló |
|---|---|---|---|
| 1 | 21/21 | 244 s | nada |
| 2 | 21/21 | 246 s | nada |
| 3 | 10/21 | 318 s | 11 pruebas: ANR de la app Ajustes del sistema ("Settings isn't responding") dejó su diálogo sobre la pantalla; el resto cayó en cascada |
| 4 (repite la 3) | 21/21 | 274 s | nada |
| 5 | 21/21 | 270 s | nada |
| 6 | 21/21 | 264 s | nada |
| 7 | 21/21 | 265 s | nada |

De las 4 primeras: 3 de 4 verdes (1, 2 y 4; la 3 por el ANR). En total 6 de 7. El ANR se atribuye al emulador (Ajustes en API 37), sin relación demostrada con el cambio; no volvió en las corridas 4 a 7 (sin líneas `ANR` en los logcats de las corridas 5 a 7). Evidencia: `docs/evidencia/depuracion3-corrida3-anr-ajustes.txt` (salida completa de la corrida 3) y `docs/img/eva3/depuracion3-corrida3-anr-ajustes.png`.

**e) Solución B (elegida).** `Keyboard.dismiss()` al pulsar "Agregar ubicación", "Tomar foto" y "Elegir de galería", antes de pedir el permiso o abrir la acción (`dismissKeyboardThen` en `TaskFormScreen.tsx`). Quita el foco, por lo que el teclado no vuelve tras el diálogo. Se retiró el código de scroll y el `hideKeyboard` de las specs. Jest: 142 tests (3 nuevos que verifican la llamada; borrar `Keyboard.dismiss()` los hace fallar). Gradle: `BUILD SUCCESSFUL in 14s` (`docs/evidencia/depuracion3-gradle-build.txt`), APK `8640d03d`.

| Escenario con B (Pixel_8) | `bounds` tras tocar el campo | ¿Visible? |
|---|---|---|
| a) ubicación agregada, título | [403,529] | sí |
| b) ubicación agregada, descripción | [612,875] | sí |
| c) aviso de permiso, título | [403,529] | sí (antes [0,0]) |
| d) aviso de permiso, descripción | [612,875] | sí |
| e) teclado abierto, diálogo denegado | el teclado no vuelve; aviso [1348,1572] | sí |

Captura del escenario c: `docs/img/eva3/depuracion3-4-opcionB-titulo-visible.png`.

| Corridas con B (Pixel_8) | Resultado | Duración |
|---|---|---|
| Casos con teclado abierto (2) | 2/2 | — |
| `permissions.e2e.ts`, 3 corridas tras arranque en frío | 8/8, 8/8, 8/8 | 72, 64, 67 s |
| `location.e2e.ts` | 5/5 | 63 s |
| Suite completa 1 | 21/21 | 232 s |
| Suite completa 2 | 21/21 | 236 s |
| Suite completa 3 | 21/21 | 253 s |

Suite completa con B: 3 de 3 verdes, sin líneas `ANR` en sus logcats. **Incidente previo:** antes de reiniciar el emulador, `permissions.e2e.ts` falló en 5 de 5 corridas (en 4, el caso de cámara y, en cascada, el `beforeEach`; en 1, el primer caso por `fab-add-task` aún no visible; el diálogo de permisos quedó atascado sobre el launcher). Tras un arranque en frío de Pixel_8 pasaron 3 de 3. Se atribuye al estado acumulado del emulador; no se probó con el APK anterior en el emulador degradado, así que no se descarta del todo una influencia de B.

**f) Segundo dispositivo (Pixel4_API30, dato de Camilo).** El defecto también está en Pixel4_API30 (1080x2280, Android 11): tras denegar el permiso, `permission-notice-location` no está en el árbol; el `ScrollView` del formulario mide `[0,237][1080,1280]`, `btn-add-location` `[44,1140][431,1261]`, el pie fijo empieza en y=1324 y `input-title` conserva el foco. Extracto: `docs/evidencia/depuracion3-pixel4-xml.txt`; captura de Camilo: `docs/img/eva3/depuracion3-pixel4-aviso-oculto.jpeg`. **Después en Pixel4_API30:** con `app-release-main.apk` (sha256 `8640d03d…`), "ubicación denegada en el diálogo" y los 2 casos de aviso visible con el teclado abierto (ubicación y cámara) pasaron (corrida de la sección 3, `docs/evidencia/pixel4-api30-suite21.txt`). Antes, con el APK anterior (`app-release.apk`), falló "ubicación denegada en el diálogo" por el aviso tapado: hook `afterTest` de 2026-12-13 20:28:15 UTC, captura `docs/img/eva3/depuracion3-pixel4-aviso-oculto.jpeg` y XML `docs/evidencia/depuracion3-pixel4-xml.txt`. El inicio de esa corrida (2026-12-13 20:26:12 UTC, "Execution of 4 workers started at 2026-12-13T20:26:12.908Z") y el APK ("Running: app-release.apk on Android") salen de la salida del reporter aportada por el usuario; no quedó en `e2e/logs/`.

**g) Compromiso de B.** Al tocar un campo (título o descripción) con el aviso ya visible, el teclado se reabre y el aviso vuelve a quedar bajo el pliegue hasta que el usuario desplaza. **No se midió** el aviso tras reabrir el teclado; en los escenarios solo se midieron los `bounds` de los campos.

**h) Evidencia adicional.** Capturas de los escenarios con B en `e2e/logs/escenario-B/` (local, no versionada).

## 11. Caso 2: rendimiento de `TaskItem` (resultado negativo)

Rama `perf/taskitem-measure`, base `main` en `ccd4085`. Pixel_8 (API 37), APK release de `main` (sha256 `8640d03d…`) contra la variante B (sha256 `ce974924…`, no fusionada; diff en `docs/evidencia/caso2-variante-propuesta1.diff`). Datos y protocolo: `docs/evidencia/caso2-datos.md`; scripts: `e2e/perf/`. Crudo por repetición en `e2e/logs/perf/` (ignorada por git, 147 MB). Criterio fijado antes de medir: mejora si la mediana de janky % baja 5 puntos o más y los rangos no se solapan.

**A/B**: 50 tareas, 15 repeticiones por condición intercaladas (A, B, A, B…), `adb install -r` antes de cada una, "Tarea 50" presente tras los 30 installs. Mediana [rango]:

| | Frames | Janky | Janky % | p50 | p90 | p95 | p99 |
|---|---|---|---|---|---|---|---|
| A baseline | 564 [416-670] | 178 [90-308] | 31,56 [13,43-74,04] | 23 [18-30] | 38 [32-57] | 48 [36-69] | 69 [53-97] |
| B variante | 546 [409-658] | 173 [104-247] | 31,68 [15,81-59,41] | 22 [17-24] | 38 [19-46] | 48 [27-65] | 65 [40-121] |

Diferencia de medianas de janky %: +0,12 puntos. **Resultado: sin diferencia detectable.** Las 15+15 cifras de janky % por repetición están en `docs/evidencia/ab-tabla.md`.

**Contadores** (APK instrumentados con `e2e/perf/instrument.js`, logcat `PERFCOUNT`; los APK instrumentados no se versionan; el script que los genera está en `e2e/perf/`):

| | Montajes | `onTextLayout` | `setState` de medición |
|---|---|---|---|
| A, al abrir | 47 | 84 | 84 |
| B, al abrir | 47 | 84 | 168 |
| A, tras recorrer la lista | 50 | 90 | 90 |
| B, tras recorrer la lista | 50 | 90 | 180 |

**Limitaciones.**
- `gfxinfo` mide el hilo de UI y de render, no el JS.
- Línea base distinta entre sesiones: mediana de janky % de 15,09 % (n=7, primera medición de A) y 31,56 % (n=15, A/B), sin causa conocida.
- Control de 5 tareas débil: la lista apenas desplaza y los gestos rebotan en el borde (n=7, janky % 7,6 [5,18-10,91]); no se usa como evidencia.
- El emulador da p50 de 21 ms (más de 16,7 ms) incluso con 5 tareas.
- Dispersión entre repeticiones (13 a 74 %) mayor que el efecto buscado.
- Los percentiles de la tabla son los de `gfxinfo` por repetición; se reporta su mediana.

**Conclusión.** No se aplicó ninguna optimización a `TaskItem`. Evidencia: `docs/evidencia/caso2-datos.md`, `ab-resumen.txt`, `ab-tabla.md`, `count-A-logcat.txt`, `count-B-logcat.txt`, `caso2-variante-propuesta1.diff`.
