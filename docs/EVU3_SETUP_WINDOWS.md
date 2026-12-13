# Configuración del entorno y del emulador Android (EVA 3)

> Sección pensada para el README (informe de la Unidad 3). Describe cómo se dejó funcionando el entorno de emulación sobre Windows, qué problemas aparecieron, cómo se diagnosticó cada uno y qué quedó documentado para reproducirlo.

## 1. Entorno final

| Componente | Detalle |
|---|---|
| Sistema operativo | Windows (PowerShell) |
| IDE / SDK | Android Studio, Android SDK en `C:\Users\Vasto\AppData\Local\Android\Sdk` |
| Emulador | AVD `Pixel_8`, Android 17 (API 37), imagen x86_64 |
| Herramientas del SDK | Build-Tools 37.0.0, NDK 27.1.12297006, CMake 3.31.6 (con Ninja 1.12.1), Platform-Tools (adb 37.0.1) |
| Java | JDK 21.0.12 LTS |
| Build | Gradle 9.4.1, compileSdk 37, targetSdk 36, minSdk 24 |
| Aplicación | React Native 0.88 + Expo ~58 + TypeScript, paquete `com.anonymous.todoapp` |
| Ruta del proyecto | `C:\dev\todo` (ruta corta, ver sección 3.5) |

Variables y rutas configuradas: `ANDROID_HOME` apuntando al SDK; `platform-tools` y `emulator` agregados al `Path` del sistema.

**Cambio respecto de la Unidad 2.** En la Unidad 2 la app se probó en Expo Go. Para automatizar pruebas con Appium se necesita una app instalable en el emulador, por lo que ahora se compila un *development build* (`npx expo run:android`), que genera un APK debug e instala la app en el `Pixel_8`.

## 2. Cómo levantar el entorno (resumen reproducible)

```powershell
# 1. Encender el emulador
Start-Process emulator -ArgumentList "-avd","Pixel_8"
adb wait-for-device
adb shell getprop sys.boot_completed     # debe devolver 1
adb devices                              # debe listar emulator-5554   device

# 2. Compilar e instalar la app
cd C:\dev\todo
npx expo run:android
```

Resultado verificado: `BUILD SUCCESSFUL`, instalación de `app-debug.apk` y apertura de `com.anonymous.todoapp` en el `Pixel_8`, mostrando la pantalla "Mis Tareas" y permitiendo crear una tarea.

## 3. Problemas encontrados y soluciones

La primera compilación nativa en Windows requirió resolver varios problemas encadenados. Cada uno se diagnosticó leyendo el mensaje real bajo `What went wrong` y no solo el final del log.

### 3.1. PowerShell bloqueaba `npm`

- **Síntoma:** `npm.ps1 no se puede cargar porque la ejecución de scripts está deshabilitada`.
- **Causa:** política de ejecución de PowerShell.
- **Solución:** `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.

### 3.2. Tiempo de espera al descargar Gradle

- **Síntoma:** `Downloading gradle-9.4.1-bin.zip ... timeout`.
- **Causa:** `networkTimeout=10000` (10 s) en `gradle-wrapper.properties` era insuficiente para la conexión.
- **Solución:** aumentarlo a `networkTimeout=120000`.

### 3.3. Dos compilaciones simultáneas (bloqueo de Gradle)

- **Síntoma:** `Timeout waiting to lock build logic queue`, con procesos Java duplicados.
- **Causa:** dos builds de Gradle corriendo a la vez sobre el mismo proyecto.
- **Solución:** detener daemons (`gradlew --stop`), cerrar procesos Java y borrar `android\.gradle\noVersion\buildLogic.lock`. Regla desde entonces: un solo build a la vez.

### 3.4. Descarga de componentes del SDK agotaba el tiempo (IPv4 vs IPv6)

- **Síntoma:** cientos de `IO exception while downloading manifest: Connection timed out: connect` y, al final, `Failed to install ... build-tools;37.0.0`. En Android Studio, las fuentes `Android Repository` aparecían con error y todos los paquetes como "Installed (Obsolete)".
- **Diagnóstico:** `curl.exe -I https://dl.google.com/android/repository/repository2-3.xml` respondía `200 OK`, por lo que la red funcionaba. El fallo era solo de Java. Con la conexión detrás de CGNAT, Java intentaba por IPv6 y no obtenía respuesta. Activar "Force https to http" en el SDK Manager empeoró el estado, así que se revirtió.
- **Solución:** forzar IPv4 en Java con `JAVA_TOOL_OPTIONS=-Djava.net.preferIPv4Stack=true`. Se dejó permanente con `setx JAVA_TOOL_OPTIONS "-Djava.net.preferIPv4Stack=true"`. Tras esto, Gradle descargó e instaló solo Build-Tools 37.0.0 y CMake 3.22.1.

### 3.5. Límite de 260 caracteres de rutas en Windows (compilación C++)

- **Síntoma 1:** `ninja: error: Stat(...ComponentDescriptors.cpp.o): Filename longer than 260 characters`.
- **Síntoma 2 (tras mover el proyecto a `C:\dev\todo`):** `ninja: error: mkdir(...): No such file or directory`.
- **Causa:** la compilación nativa de React Native genera rutas de objeto muy largas que incluyen la ruta completa de `node_modules`. El `Ninja` 1.10.2 que trae el CMake 3.22.1 del SDK no soporta rutas largas; esto es un problema documentado de Expo/React Native en Windows.
- **Intentos descartados:**
  - Unidad virtual con `subst X:`: acortaba las rutas, pero el autolinking de Expo falló al evaluar `settings.gradle` (se abandonó por poco confiable y porque se pierde al reiniciar).
  - Solo mover el proyecto a una ruta corta (`C:\dev\todo`): insuficiente para Ninja 1.10.2.
- **Solución:**
  1. Habilitar rutas largas en Windows (`LongPathsEnabled = 1` en el registro, con reinicio).
  2. Usar un CMake más nuevo (3.31.6, con Ninja 1.12.1) instalado desde el SDK Manager de Android Studio.
  3. Indicarlo solo en la configuración global de Gradle del equipo (`%USERPROFILE%\.gradle\gradle.properties`): `android.cmakeVersion=3.31.6`, para no afectar al repositorio.
  4. Mantener el proyecto en ruta corta (`C:\dev\todo`).
- **Resultado:** `BUILD SUCCESSFUL in 55s` (los intentos anteriores tardaban ~17 minutos en fallar).

### 3.6. Emulador `Medium_Phone_API_37.0` se cerraba al abrir

- **Síntoma:** `The emulator (Medium_Phone_API_37.0) quit before it finished opening`.
- **Estado:** no se diagnosticó la causa. Se descartó ese AVD y se trabaja con `Pixel_8`, que arranca correctamente en cerca de 2 minutos. Queda pendiente crear AVDs adicionales para la matriz de dispositivos.

## 4. Lecciones y criterios que quedan para el resto de la unidad

- La primera compilación nativa tarda mucho más que las siguientes (17 minutos con fallos frente a 55 segundos con caché).
- Antes de depurar la app conviene descartar el entorno: separar fallos de red, de herramientas y de código.
- El proyecto debe vivir en una ruta corta (`C:\dev\...`) para compilar en Windows.
- Para compartir el build con otra persona sin repetir esta configuración, se puede compartir el APK ya compilado (sin subirlo al repositorio). Esta decisión queda sujeta a que el AVD de destino sea x86_64.

## 5. Evidencia para adjuntar en el README

- [ ] Captura del emulador `Pixel_8` con la app abierta ("Mis Tareas").
- [ ] Captura de `adb devices` con `emulator-5554   device`.
- [ ] Captura del SDK Manager con Build-Tools 37.0.0, NDK 27.1.12297006 y CMake 3.31.6 instalados.
- [ ] Captura de `BUILD SUCCESSFUL` en la terminal.
