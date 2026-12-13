# Plan de trabajo EVU3: emuladores, depuración y pruebas automatizadas

Proyecto: To-Do List (React Native 0.88 + Expo ~58 + TypeScript).
Integrantes: Cristóbal Bustos · Camilo Meriño.
Fecha de entrega: **por confirmar** (según la plataforma).

> Este documento es una guía de trabajo interna. Si algo aquí contradice a `docs/1_BRIEF.md` … `docs/5_MVP.md` o a `AGENTS.md`, el agente debe reportarlo y detenerse.

---

## 1. Objetivo

Demostrar que sabemos **probar y depurar la app en emuladores**, con una **suite de pruebas automatizadas con Appium** como pieza central. Las funcionalidades (cámara, GPS, háptica, permisos) ya están hechas desde la Unidad 2; esta unidad evalúa cómo las probamos.

## 2. Lectura de la rúbrica

| Indicador | Puntos | Nivel "Alto" (objetivo mínimo) |
|---|:---:|---|
| Configurar emuladores | 30 | Pruebas exhaustivas con simulación de dispositivos y automatización básica |
| Depuración | 40 | Identificar y resolver problemas de **rendimiento** y optimizar la app |
| Pruebas automatizadas en emuladores | 30 | Suites robustas que automatizan gran parte del proceso |

Puntajes por nivel: Medio = 40 pts (nota 3,0), **Alto = 70 pts (nota 4,8)**, Sobresaliente = 100 pts (nota 7,0). Hay que llegar a Alto en los tres indicadores como mínimo.

El profesor destacó que lo importante es la **suite de pruebas automatizadas con Appium**. Los tres indicadores se conectan: la suite corre en varios emuladores, y los fallos que encuentra se convierten en casos de depuración.

## 3. Alcance

**Sí hacemos**
- Matriz de emuladores Android (3 o 4 AVD: distintos tamaños y versiones de Android).
- Suite E2E con Appium (UiAutomator2 + WebdriverIO) sobre un build de la app.
- Depuración documentada: mínimo 3 casos con antes y después, al menos 1 de rendimiento.
- Auditoría de seguridad liviana: `npm audit`, revisión de permisos de `app.json`, revisión de secretos, y una prueba automatizada de permisos.
- Informe PDF (máx. 6 páginas) y código en `.rar`.

**No hacemos (y lo justificamos en el informe)**
- Sincronización con API externa, Firebase/Auth0 y cifrado: no puntúan en la rúbrica, el profesor bajó su ponderación y la app guarda todo solo en el dispositivo.
- Simulador de iOS, salvo que alguno tenga Mac. En iOS solo hay pruebas manuales en el iPhone 14 de Camilo.
- Opcional, solo si sobra tiempo: importar tareas desde una API pública.

## 4. Decisiones técnicas

- **Pruebas unitarias y de componentes:** se mantiene Jest (131 pruebas, 20 suites).
- **Pruebas E2E:** Appium con driver UiAutomator2, ejecutadas con WebdriverIO, en una carpeta `e2e/`.
- **Build:** `npx expo run:android` (idealmente variante release, para no depender de Metro). Expo Go no sirve bien para Appium. Esto se explica en el informe, ya que el README de la Unidad 2 decía "sin development build".
- **Selectores:** `testID` / `accessibilityLabel` en los componentes. Nunca inventados: se leen de la jerarquía de la pantalla (`uiautomator dump` o `getPageSource`).
- **Estado limpio por prueba:** `adb shell pm clear <paquete>`, y permisos con `adb shell pm grant` / `pm revoke`.
- **Ubicación simulada:** `adb emu geo fix <longitud> <latitud>`.
- **Plan B:** si al final del primer día Appium no ejecuta ni una prueba, se evalúa Maestro.

## 5. División del trabajo

### Fase 0: entorno (ambos, antes de todo)

- [ ] **Cristóbal y Camilo:** crear un AVD en Android Studio, verificar `adb --version`, `emulator -list-avds`, `adb devices`, `java -version`, `node -v`.
- [ ] **Cristóbal y Camilo:** `npx expo run:android` abre la app en el emulador. Confirmar que `android/` está en `.gitignore`.
- [ ] **Cristóbal:** PR `docs/evu3-scope`: actualizar `docs/1_BRIEF.md`, `3_STACK.md` y `5_MVP.md` con el alcance de la Unidad 3 y la decisión de Appium.

### Fase 1: una persona abre el camino

| Cristóbal | Camilo |
|---|---|
| [ ] PR `chore/e2e-testids`: `testID` en los componentes (lo primero, para que Camilo parta de ahí) | [ ] Definir la matriz de emuladores (qué AVD, qué versión, qué escenarios) |
| [ ] PR `test/e2e-setup`: Appium + UiAutomator2 + WebdriverIO en `e2e/`, scripts npm, **una prueba que pasa** (la app abre y muestra "Mis Tareas") | [ ] PR `chore/security-audit`: `npm audit`, revisión de permisos y de secretos |
| | [ ] Esperar a que se fusione `chore/e2e-testids` y luego PR `fix/fab-list-padding`: el botón flotante "+" tapa el "Eliminar" de la última tarea |
| | [ ] PR `perf/task-item`: perfilar `TaskItem` (texto gemelo invisible) con el Profiler y optimizarlo. Coordinar con Cristóbal para no pisarse en `TaskItem.tsx` |

### Fase 2: ambos escriben pruebas, en archivos separados

| Cristóbal | Camilo |
|---|---|
| [ ] `e2e/specs/tasks.e2e.ts`: crear, editar, eliminar, ordenar, validación del título | [ ] `e2e/specs/location.e2e.ts`: agregar ubicación (`adb emu geo fix`), abrir en mapas, quitar |
| [ ] `e2e/specs/photo.e2e.ts`: cámara con cámara virtual, galería, quitar foto, permiso denegado | [ ] `e2e/specs/permissions.e2e.ts`: denegar y revocar con `adb`, aviso con "Abrir ajustes" |
| [ ] Scripts npm para levantar emuladores y correr la suite completa | [ ] Ejecutar la matriz en cada AVD, con capturas y tabla de resultados |

Meta de la suite: **15 a 20 pruebas E2E**, estables y repetibles (que pasen 3 veces seguidas).

### Fase 3: cierre

- [ ] **Depuración conjunta:** cada uno documenta los fallos de su área con antes y después (síntoma, herramienta usada, causa, solución, evidencia). Mínimo 3 casos, 1 de rendimiento.
- [ ] **Informe:** Cristóbal arma el documento y el formato; Camilo escribe emuladores y seguridad. Revisión cruzada.
- [ ] **Entrega:** PDF `EVU3_APELLIDO_NOMBRE` y `.rar` del código (sin `node_modules`, `android/build` ni `coverage/`).

## 6. Flujo de ramas

- Una rama y un PR por tarea, con Conventional Commits.
- Cada uno revisa y aprueba el PR del otro; merge con Squash and merge.
- Antes de tocar archivos compartidos (`TaskItem.tsx`, `TaskFormScreen.tsx`), avisar al otro.

## 7. Reglas para el agente

1. Leer `AGENTS.md` y los docs antes de programar.
2. No inventar selectores: leer la jerarquía real de la pantalla y agregar `testID`.
3. No hacer pasar una prueba borrando aserciones: se arregla la causa o se reporta.
4. Mostrar siempre la salida real de cada ejecución.
5. No hacer commit ni push sin que se revise el diff.
6. Cada prueba debe poder explicarse: si no entendemos qué hace, no entra.

## 8. Entregable (formato del profesor)

- Word o PDF, **máximo 6 páginas**, Arial 12, interlineado 1,15, texto justificado, páginas numeradas.
- Portada: título, asignatura, logo de la institución, profesor y alumnos.
- Un párrafo inicial de equivalencias: Ionic, Capacitor y Angular se reemplazaron por Expo, React Native y sus módulos, con permiso del profesor.
- Nombre del archivo: `EVU3_APELLIDO_NOMBRE`.
- Código completo del proyecto en formato `.rar`.

## 9. Riesgos

| Riesgo | Mitigación |
|---|---|
| El emulador no arranca (virtualización, RAM, disco) | Verificar en la Fase 0 antes de involucrar al agente |
| Primer build de Gradle lento o con errores en Windows | Hacerlo temprano; revisar rutas largas |
| Flujo de la cámara frágil en el emulador | Probarlo primero como prueba aislada; si no es estable, justificarlo en el informe |
| Conflictos en `TaskItem.tsx` | PR de `testID` primero; coordinar el de rendimiento |
| 6 páginas son pocas | Capturas pequeñas, tablas compactas, solo la evidencia clave |

## 10. Pendientes por confirmar

- [ ] Fecha de entrega.
- [ ] Nombre exacto del archivo (por ejemplo `EVU3_BUSTOS_CRISTOBAL`).
- [ ] ¿Alguno tiene Mac para el simulador de iOS?
- [ ] ¿El límite de 6 páginas incluye la portada? (asumir que sí).
- [ ] ¿Se acepta `.zip` si no hay WinRAR?
