# AGENTS.md

Antes de cualquier tarea, leer obligatoriamente en este orden:

1. [`docs/1_BRIEF.md`](./docs/1_BRIEF.md) — qué se construye, alcance por unidad, funcionalidades y criterios de aceptación.
2. [`docs/2_DOMAIN.md`](./docs/2_DOMAIN.md) — modelo de datos (`Task`), reglas, estados de permiso, migración, ciclo de vida de la foto y privacidad.
3. [`docs/3_STACK.md`](./docs/3_STACK.md) — tecnologías, arquitectura, capa de servicios, convenciones y pruebas.
4. [`docs/4_DESIGN.md`](./docs/4_DESIGN.md) — tokens visuales, contraste, accesibilidad, safe area y componentes.
5. [`docs/5_MVP.md`](./docs/5_MVP.md) — prioridades, estado (implementado/pendiente), plan de pruebas y riesgos.

Todo el código generado debe cumplir lo definido en los cinco documentos.

Si un documento contradice a otro, o el código contradice a algún documento, **no decidas por tu cuenta**: avisa explícitamente la contradicción encontrada y detente a esperar una decisión antes de continuar.

## Excepción EVA 3

- Para la EVA 3 se permite compilar un development build de Android (`npm run android:build`), porque las pruebas automatizadas con Appium necesitan una app instalable en el emulador.
- Es **aditivo**: la app debe seguir funcionando en Expo Go. No se agregan librerías ni código que requieran módulos nativos fuera de Expo Go sin consultar antes.
- Los criterios de aceptación de los documentos 1 a 5 no cambian.
- Referencias: [`docs/EVU3_PLAN.md`](./docs/EVU3_PLAN.md) y [`docs/EVU3_SETUP_WINDOWS.md`](./docs/EVU3_SETUP_WINDOWS.md).
