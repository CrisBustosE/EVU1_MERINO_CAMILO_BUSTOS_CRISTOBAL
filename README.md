# To-Do List — EVU1, EVU2 y EVU3 Desarrollo de Aplicaciones Móviles

Aplicación móvil de lista de tareas desarrollada con **React Native + Expo** y **TypeScript**. Permite agregar, editar y eliminar tareas con título y descripción (Unidad 1) y, además, adjuntar una foto con cámara o galería, registrar la ubicación donde se creó la tarea con acceso directo a mapas, y recibir retroalimentación háptica, todo con permisos pedidos solo bajo demanda (Unidad 2).

**Integrantes:** Camilo Meriño · Cristóbal Bustos

## ¿Por qué React Native + Expo?

Aunque la pauta original de la evaluación proponía Ionic como referencia, el profesor permitió elegir libremente el stack tecnológico del proyecto. Elegimos React Native con Expo principalmente porque el equipo ya tenía experiencia previa con React, lo que nos permitió enfocarnos en la lógica, accesibilidad y calidad de la aplicación en vez de aprender un framework desde cero. A diferencia de Ionic, que ejecuta la interfaz dentro de un WebView, React Native genera vistas nativas reales tanto en Android como en iOS desde una única base de código. Además, Expo y su flujo managed nos permitieron probar la app directamente en nuestros teléfonos mediante Expo Go, sin requerir la configuración pesada de Android Studio ni Xcode. Por último, es un stack con alta demanda en la industria, por lo que el aprendizaje resulta aplicable a escenarios profesionales reales.

## Funcionalidades

- Agregar, editar y eliminar tareas (con confirmación antes de borrar).
- Validación del título obligatorio y contadores de caracteres (título 80, descripción 300).
- "Ver más / Ver menos" en tareas con texto largo.
- Menú para ordenar: más recientes, más antiguas o alfabético.
- Persistencia local con AsyncStorage: las tareas se mantienen al cerrar la app.
- Adjuntar una foto con la cámara o la galería (Unidad 2, ver detalle más abajo).
- Registrar la ubicación actual y abrirla en la app de mapas (Unidad 2).
- Retroalimentación háptica al guardar y eliminar (Unidad 2).

## Capturas

| Estado vacío | Nueva tarea | Validación | Lista |
|:---:|:---:|:---:|:---:|
| <img src="docs/screenshots/01-vacia.png" width="180"> | <img src="docs/screenshots/02-formulario.png" width="180"> | <img src="docs/screenshots/03-error.png" width="180"> | <img src="docs/screenshots/04-lista.png" width="180"> |
| **Menú ordenar** | **Más antiguas primero** | **Editar** | **Confirmar eliminación** |
| <img src="docs/screenshots/05-menu-ordenar.png" width="180"> | <img src="docs/screenshots/06-lista-antiguas.png" width="180"> | <img src="docs/screenshots/07-editar.png" width="180"> | <img src="docs/screenshots/08-modal-eliminar.png" width="180"> |

## Instalación y ejecución

Requisitos: [Node.js](https://nodejs.org/) LTS (v20 o superior) y la app **Expo Go** en el celular.

```bash
git clone https://github.com/CrisBustosE/EVU1_MERINO_CAMILO_BUSTOS_CRISTOBAL.git
cd EVU1_MERINO_CAMILO_BUSTOS_CRISTOBAL
npm install
npx expo start
```

Escanear el código QR con Expo Go (Android) o con la cámara (iOS), con el celular y el computador en la misma red Wi-Fi. Si no están en la misma red, usar `npx expo start --tunnel`.

## Proceso de desarrollo

1. **Entorno:** instalación de Node.js, Git, VS Code y Expo Go. No requiere una CLI global: Expo se ejecuta con `npx`.
2. **Creación del proyecto:** `npx create-expo-app --template blank-typescript`, y luego se instalaron React Navigation y AsyncStorage con `npx expo install`.
3. **Especificación:** antes de programar definimos los requisitos y criterios de aceptación en [`docs/1_BRIEF.md`](docs/1_BRIEF.md) y las convenciones en [`docs/3_STACK.md`](docs/3_STACK.md).
4. **Desarrollo:** trabajo en ramas y Pull Requests en GitHub, con commits según Conventional Commits.
5. **Verificación:** `npx tsc --noEmit` sin errores, `npm test` (11 pruebas de la Unidad 1 en esta primera entrega; ver el total actual en la sección [Pruebas](#pruebas) de la Unidad 2) y pruebas en un dispositivo con Expo Go.

## Estructura del proyecto

```
App.tsx                  Navegación (stack) y carga inicial
src/
├── components/          TaskItem, SortMenu, PhotoPicker, PhotoThumbnail, LocationField, PermissionNotice, FormActions
├── screens/             TaskListScreen (lista), TaskFormScreen (formulario)
├── reducers/            taskReducer: acciones LOAD, ADD, EDIT, DELETE
├── hooks/               useTasks, useSortedTasks, usePhotoAttachment, useLocationCapture, usePermissionRefresh, useKeyboardHeight
├── services/            photoPicker, photoStorage, location, maps, haptics, permissions (único lugar que importa expo-*)
├── types/               Task, SortOrder, tipos de navegación
├── constants/           Colores, espaciados, límites y textos
└── utils/               migrateTasks (migración de datos de la Unidad 1)
docs/                    1_BRIEF.md, 2_DOMAIN.md, 3_STACK.md, 4_DESIGN.md, 5_MVP.md y capturas
```

## Componentes principales

| Elemento | Dónde se usa en el proyecto |
|---|---|
| Header del `Stack.Navigator` | Cabecera superior configurada en `App.tsx` con React Navigation |
| `FlatList` | Lista principal con renderizado virtualizado en `TaskListScreen` |
| `TaskItem` | Tarjeta de tarea con título, descripción y botones Editar/Eliminar |
| `TextInput` | Campos de entrada para título y descripción en `TaskFormScreen` |
| `TouchableOpacity` | Botones de acción (Guardar, Eliminar, Editar) y botón flotante "+" |
| `Modal` | Diálogo de confirmación en `TaskItem` y menú de selección en `SortMenu` |
| Botón "Ordenar" con `SortMenu` | Botón interactivo en el header de `TaskListScreen` para ordenar tareas |

El estado se maneja con `useReducer` dentro del hook `useTasks`. Las pantallas reciben solo las funciones `saveTask` y `deleteTask`, sin saber cómo se guardan los datos.

## Conceptos fundamentales de React Native y Expo

### Arquitectura y entorno
- **React Native (`0.88.0`):** compila la interfaz a vistas nativas de Android e iOS en lugar de renderizar HTML dentro de un WebView. El código de la aplicación está escrito en TypeScript con tipado estricto.
- **Expo (`~58.0.19`) en Managed Workflow:** administra la compilación nativa y el ciclo de vida del proyecto sin necesidad de mantener carpetas `android/` o `ios/` manuales.
- **Expo Go:** cliente de desarrollo instalado en el dispositivo móvil que ejecuta el bundle JavaScript vía red local o túnel (`npx expo start`), acelerando las pruebas en hardware real.

### Terminología y conceptos clave
- **Componente funcional:** funciones de JavaScript/TypeScript que retornan elementos de interfaz; por ejemplo, `TaskItem` en `src/components/TaskItem.tsx`.
- **JSX:** sintaxis declarativa similar a XML utilizada para estructurar los elementos visuales dentro del código TypeScript (`.tsx`).
- **Props:** parámetros inmutables pasados de un componente padre a un hijo; por ejemplo, `{ task, onEdit, onDelete }` en `TaskItemProps`.
- **State (`useState`):** memoria local y reactiva de un componente; por ejemplo, `const [title, setTitle] = useState(existing?.title ?? '')` en `TaskFormScreen.tsx`.
- **Hooks:**
  - `useReducer`: gestiona el estado mediante acciones tipadas y un reducer puro; usado en `src/hooks/useTasks.ts` junto con `taskReducer`.
  - `useEffect`: manejo de sincronización y efectos secundarios; usado en `useTasks.ts` para cargar y guardar en `AsyncStorage`.
  - `useMemo`: memorización de valores derivados costosos; usado en `src/hooks/useSortedTasks.ts` para ordenar la lista sin recalcular en renders innecesarios.
  - `useCallback`: estabilización de referencias de funciones pasadas como props; usado en `useTasks.ts` para `saveTask` y `deleteTask`.
- **StyleSheet (`StyleSheet.create`):** objeto de estilos reutilizable creado una sola vez fuera del ciclo de render y tipado por TypeScript.
- **FlatList:** lista virtualizada eficiente que monta y desmonta ítems según el scroll; usada en `TaskListScreen.tsx`.
- **Navegación en pila (React Navigation):** pila nativa gestionada por `@react-navigation/native-stack` (`createNativeStackNavigator`) en `App.tsx`, permitiendo transiciones nativas entre `TaskList` y `TaskForm`.

### Componentes clave del proyecto

| Elemento | Para qué se usa | Dónde se utiliza |
|---|---|---|
| `View` | Contenedor estructural básico equivalente a un `div` con Flexbox nativo | `App.tsx`, `TaskListScreen.tsx`, `TaskFormScreen.tsx`, `TaskItem.tsx`, `SortMenu.tsx` |
| `Text` | Renderizado de cadenas de texto y etiquetas accesibles | Todas las pantallas y componentes de `src/` |
| `TextInput` | Campo de entrada editable para título y descripción con límite de caracteres | `src/screens/TaskFormScreen.tsx` |
| `TouchableOpacity` | Elemento interactivo con respuesta táctil y opacidad al pulsar | `TaskListScreen.tsx` (FAB y header), `TaskItem.tsx`, `TaskFormScreen.tsx`, `SortMenu.tsx` |
| `FlatList` | Renderizado virtualizado y optimizado de la colección de tareas | `src/screens/TaskListScreen.tsx` |
| `Modal` | Vista superpuesta sobre la pantalla actual para diálogos flotantes | `src/components/TaskItem.tsx` (confirmar borrado) y `src/components/SortMenu.tsx` (orden) |

## Patrones de diseño aplicados

| Patrón | Dónde se aplica | Qué problema resuelve |
|---|---|---|
| **Reducer** | `src/reducers/taskReducer.ts` | Centraliza las mutaciones de la lista en una función pura y predecible mediante acciones (`LOAD`, `ADD`, `EDIT`, `DELETE`). |
| **Custom Hook** | `src/hooks/useTasks.ts` y `src/hooks/useSortedTasks.ts` | Separa la lógica de negocio, persistencia y ordenamiento de los componentes visuales de interfaz. |
| **Props hacia abajo, eventos hacia arriba** | `App.tsx` → `TaskListScreen.tsx` → `TaskItem.tsx` | Desacopla la vista de la persistencia: las pantallas consumen datos y emiten eventos (`saveTask`, `deleteTask`). |
| **Componentes controlados** | `src/screens/TaskFormScreen.tsx` | El valor de los inputs (`title`, `description`) refleja estrictamente el estado local de React en cada pulsación. |
| **Estado local de UI vs. estado de dominio** | `src/components/TaskItem.tsx` | El estado visual efímero (`expanded`) no contamina el reducer global ni la base de datos de tareas. |
| **Datos derivados con useMemo** | `src/hooks/useSortedTasks.ts` | Evita mutar el arreglo original y reordena la colección solo cuando cambian las tareas o el criterio de orden. |
| **Persistencia segura con flag `isLoaded`** | `src/hooks/useTasks.ts` | Previene que el arreglo vacío inicial sobrescriba el almacenamiento persistente antes de completar la lectura inicial. |
| **Medición con texto gemelo invisible** | `src/components/TaskItem.tsx` | Permite detectar si un texto supera las líneas permitidas en Android e iOS sin depender del reporte truncado de `onTextLayout`. |

### Reducer (`src/reducers/taskReducer.ts`)
Centraliza las transiciones de estado de forma pura y determinista, recibiendo el estado anterior y una acción tipada.

```typescript
export function taskReducer(state: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case 'LOAD':
      return action.payload;
    case 'ADD':
      return [...state, action.payload];
    case 'EDIT':
      return state.map((t) => (t.id === action.payload.id ? action.payload : t));
    case 'DELETE':
      return state.filter((t) => t.id !== action.payload);
  }
}
```

### Custom Hooks (`src/hooks/useTasks.ts` y `src/hooks/useSortedTasks.ts`)
Encapsulan la interacción con `AsyncStorage`, la suscripción a eventos y las transformaciones de datos fuera del árbol de renderizado.

```typescript
  // Cargar tareas al montar
  useEffect(() => {
    async function loadTasks() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEYS.tasks);
        dispatch({ type: 'LOAD', payload: migrateTasks(raw ? JSON.parse(raw) : []) });
      } catch {
        dispatch({ type: 'LOAD', payload: [] });
      } finally {
        setIsLoaded(true);
      }
    }

    loadTasks();
  }, []);
```

### Props hacia abajo, eventos hacia arriba (`App.tsx` y `src/screens/TaskListScreen.tsx`)
La pantalla raíz `App.tsx` provee las tareas y despachadores hacia las pantallas secundarias mediante props, manteniendo la jerarquía desacoplada.

```typescript
        <Stack.Screen
          name="TaskList"
          options={{ title: STRINGS.appTitle }}
        >
          {(props) => (
            <TaskListScreen {...props} tasks={tasks} onDelete={deleteTask} />
          )}
        </Stack.Screen>
```

### Componentes controlados (`src/screens/TaskFormScreen.tsx`)
El formulario sincroniza bidireccionalmente el valor de los campos de texto con el estado local de React, permitiendo limpiar errores y contar caracteres de forma reactiva.

```typescript
      <TextInput
        style={[styles.input, titleError && styles.inputError]}
        placeholder={STRINGS.titlePlaceholder}
        placeholderTextColor={COLORS.textMuted}
        value={title}
        onChangeText={handleTitleChange}
        maxLength={LIMITS.titleMaxLength}
        autoFocus
        accessibilityLabel={STRINGS.titleLabel}
      />
```

### Estado local de UI vs. estado de dominio (`src/components/TaskItem.tsx`)
El estado de expansión `expanded` vive únicamente en `TaskItem` mediante `useState`, ya que es un detalle visual que no debe persistirse en el almacenamiento ni alterar a las demás tareas.

```typescript
export default function TaskItem({ task, onEdit, onDelete }: TaskItemProps) {
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [titleTruncated, setTitleTruncated] = useState(false);
  const [descTruncated, setDescTruncated] = useState(false);
```

### Datos derivados con useMemo (`src/hooks/useSortedTasks.ts`)
El cálculo del ordenamiento crea una copia superficial (`[...tasks]`) dentro de `useMemo`, preservando el arreglo original del reducer y recalculando la vista solo ante cambios en `tasks` u `order`.

```typescript
export function useSortedTasks(tasks: Task[], order: SortOrder): Task[] {
  return useMemo(() => {
    const copy = [...tasks];
    switch (order) {
      case 'newest':
        return copy.sort((a, b) => b.createdAt - a.createdAt);
      case 'oldest':
        return copy.sort((a, b) => a.createdAt - b.createdAt);
      case 'alphabetical':
        return copy.sort((a, b) => a.title.localeCompare(b.title, 'es', { sensitivity: 'base' }));
    }
  }, [tasks, order]);
}
```

*Nota:* Los casos "newest" y "oldest" ordenan por `createdAt`; las tareas de la Unidad 1 (sin `createdAt`) se migran con `Number(id)` en `migrateTasks`.

### Persistencia segura con flag `isLoaded` (`src/hooks/useTasks.ts`)
Un `useEffect` de guardado condicionado estrictamente al flag `isLoaded` evita la pérdida accidental de información al iniciar la aplicación.

```typescript
  // Persistir solo tras la carga inicial para evitar sobrescribir con el estado vacío
  useEffect(() => {
    if (!isLoaded) return;
    AsyncStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks)).catch(() => null);
  }, [tasks, isLoaded]);
```

### Medición con texto gemelo invisible (`src/components/TaskItem.tsx`)
En nuestras pruebas en Android, observamos que al definir `numberOfLines`, el evento `onTextLayout` no reportaba más líneas que el límite visible configurado, haciendo que la condición de desborde nunca se cumpliera. Para solucionarlo, renderizamos un elemento gemelo oculto sin `numberOfLines` que calcula las líneas reales del texto original, a costo de duplicar la medición del texto en la vista.

```typescript
          {/* Textos gemelos invisibles para medición precisa sin numberOfLines */}
          <Text
            style={[styles.title, styles.measuringText]}
            onTextLayout={handleTitleMeasurement}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            {task.title}
          </Text>
```

## Decisiones de diseño y usabilidad

- **Descripción opcional:** en listas de pendientes muchas tareas son breves y autoexplicativas ("Comprar pan", "Llamar al médico"), por lo que forzar una descripción aumentaría la fricción innecesariamente.
- **Límites de caracteres (80/300) y validación inline:** se incorporaron contadores en tiempo real que informan al usuario antes de alcanzar el tope. Si el título está vacío, se resalta el campo con borde rojo y un mensaje inferior en lugar de desplegar diálogos bloqueantes (`Alert`).
- **Confirmación antes de eliminar:** previene la pérdida accidental de datos mostrando un modal que resalta entre comillas y en negrita el título de la tarea a borrar.
- **Expansión inline selectiva ("Ver más / Ver menos"):** el botón interactivo aparece únicamente cuando el texto supera las 2 líneas en título o 3 en descripción, conservando tarjetas compactas sin sacrificar legibilidad.
- **Contraste accesible (WCAG AA) y áreas táctiles:** colores configurados en `src/constants/index.ts` (`primary: #2B6CB0`, `danger: #C53030`, `text: #1A1A1A`) que garantizan un contraste superior a 4.5:1 frente a superficies blancas y fondos claros. Todos los botones cumplen un área táctil mínima de 44 × 44 dp.
- **Menú de ordenamiento accesible:** permite clasificar las tareas por antigüedad o alfabéticamente desde el header cuando hay 2 o más ítems. El criterio seleccionado vive en memoria de vista y vuelve a "más recientes primero" al reiniciar la app, manteniendo la lista por defecto alineada a la cronología de creación.

## Limitaciones y trabajo futuro

1. **Estado de completitud de tareas:** actualmente las tareas solo pueden crearse, editarse o eliminarse; una mejora natural es añadir una casilla de verificación (*checkbox*) para marcarlas como completadas.
2. **Persistencia del criterio de orden:** el ordenamiento seleccionado en `SortMenu` se mantiene durante la sesión activa en memoria, pero no se guarda en `AsyncStorage`, volviendo a "más recientes" al reabrir la app.
3. **Categorización o etiquetas por tarea:** incorporar etiquetas de colores o categorías (ej. "Trabajo", "Personal", "Urgente") para facilitar la organización de volúmenes mayores de tareas.

## Unidad 2: APIs del dispositivo

En esta unidad la app suma cuatro funcionalidades que usan APIs internas del dispositivo: foto adjunta, ubicación con mapas, háptica y permisos. Todo funciona en Expo Go, sin development build.

### Alcance

El profesor indicó que solo se evalúan las APIs internas del dispositivo (no servicios web) y que el README es el informe de entrega. Por eso la app no tiene backend ni llamadas de red propias.

La pauta pide plugins de Capacitor, que son para apps web dentro de un WebView. Como el proyecto es React Native, usamos los módulos de Expo equivalentes:

| Plugin de Capacitor | Módulo de Expo usado | ¿Lo pide la pauta? | Justificación |
|---|---|---|---|
| `@capacitor/camera` | `expo-image-picker` | Sí | Abre la cámara y la galería con los selectores del sistema; la galería no requiere permiso de lectura. |
| `@capacitor/geolocation` | `expo-location` | Sí | Posición actual con permiso solo en primer plano y `reverseGeocodeAsync` para la dirección legible. |
| `@capacitor/filesystem` | `expo-file-system` | No, agregado nuestro | Copia la foto a la carpeta de documentos de la app para que persista aunque se borre el original. |
| `@capacitor/haptics` | `expo-haptics` | No, agregado nuestro | Vibración de éxito al guardar y de advertencia al eliminar. |

Para abrir la app de mapas y los ajustes del sistema se usa `Linking` de React Native, que no requiere instalación.

### Funcionalidades

#### Foto adjunta

Al crear o editar una tarea, el botón "Tomar foto" abre la cámara y "Elegir de galería" abre el selector del sistema (`expo-image-picker`). La imagen elegida se copia a la carpeta de documentos de la app con la API actual de `expo-file-system` (`File`, `Directory`, `Paths`, no la `legacy`); la tarea guarda solo la **URI de esa copia**, nunca la URI temporal del selector, para que la foto siga disponible aunque el original se borre.

- **Una foto por tarea:** la nueva foto reemplaza a la anterior; el botón "Quitar" la elimina sin reemplazo.
- **Borrado del archivo copiado:** al quitar la foto, reemplazarla por otra o eliminar la tarea, se borra el archivo de la copia anterior. El borrado es tolerante a archivo inexistente. En la práctica (`usePhotoAttachment`), el archivo anterior se borra recién al guardar (`commit`); si se sale del formulario sin guardar, se borran solo las copias nuevas creadas en esa sesión y se conserva el archivo original.
- **Miniatura con placeholder:** la lista y el formulario muestran una miniatura de 56 × 56 dp (`PhotoThumbnail`); si `photoUri` existe pero el archivo ya no está en disco, se muestra un placeholder en vez de un espacio roto.
- **Galería sin permiso de lectura:** `launchImageLibraryAsync` usa el selector del sistema, que no requiere permiso de lectura; solo la cámara pide permiso.

| Formulario con foto | Lista con miniatura | Selector de galería |
|:---:|:---:|:---:|
| <img src="docs/screenshots/u2-android-foto-formulario.jpg" width="180"> | <img src="docs/screenshots/u2-android-foto-lista.jpg" width="180"> | <img src="docs/screenshots/u2-android-galeria.jpg" width="180"> |

#### Ubicación y mapas

Al crear una tarea, el botón "Agregar ubicación" pide la posición actual (`expo-location`). Con ella se guardan `location` (latitud, longitud y precisión en metros) y `address`, la dirección legible que entrega `reverseGeocodeAsync`.

- **A pedido del usuario:** la ubicación se registra solo cuando se pulsa el botón, nunca al abrir la app. Es un dato sensible y la app no tiene ningún caso de uso que la necesite en segundo plano.
- **Tolerante a fallos:** si el GPS no responde en 15 segundos (`LOCATION_TIMEOUT_MS`) se muestra un mensaje y se puede reintentar o guardar sin ubicación. Si falla la geocodificación, por ejemplo sin internet, se conservan solo las coordenadas.
- **Opcional y editable solo al crear:** se puede quitar antes de guardar. Al editar una tarea, la ubicación es de solo lectura.
- **Abrir en mapas:** el botón "Abrir en mapas" aparece en el formulario y en la lista. Entrega las coordenadas a la app de mapas del dispositivo con `maps:` en iOS y `geo:` en Android.

**iOS (iPhone 14)**

| Formulario (solo lectura al editar) | Lista de tareas | Apple Maps |
|:---:|:---:|:---:|
| <img src="docs/screenshots/u2-ubicacion-formulario.jpeg" width="180"> | <img src="docs/screenshots/u2-ubicacion-lista.jpeg" width="180"> | <img src="docs/screenshots/u2-abrir-mapas.jpeg" width="180"> |

| Permiso rechazado | Modo avión (solo coordenadas) |
|:---:|:---:|
| <img src="docs/screenshots/u2-permiso-rechazado.jpeg" width="180"> | <img src="docs/screenshots/u2-modo-avion.jpeg" width="180"> |

**Android (Samsung)**

| Ubicación agregada (Android, simulada) | Abrir en mapas (Android) |
|:---:|:---:|
| <img src="docs/screenshots/u2-android-ubicacion-formulario.jpg" width="180"> | <img src="docs/screenshots/u2-android-abrir-mapas.jpg" width="180"> |

En modo avión el GPS sigue funcionando, pero la geocodificación no: la tarea se guarda con las coordenadas (`-29.96961, -71.25180 ± 4 m`) en lugar de la dirección.

#### Háptica

`expo-haptics` da retroalimentación al usuario en dos acciones (`src/services/haptics.ts`):

- **Guardar una tarea:** vibración de éxito (`Success`), solo si el formulario es válido.
- **Confirmar la eliminación:** vibración de advertencia (`Warning`), solo si se pulsa "Eliminar" en el modal; cancelar no vibra.

En dispositivos sin soporte háptico el error se ignora en silencio: no pasa nada ni se muestra un mensaje.

#### Arreglos del formulario

Al agregar los bloques de foto y ubicación, el formulario de `src/screens/TaskFormScreen.tsx` creció y el teclado empezó a tapar los controles ("Cancelar"/"Guardar"). Se corrigió así:

- **Android:** `FormActions` (botones "Cancelar"/"Guardar" extraídos a componente) se renderiza como pie fijo fuera del `ScrollView`, con `paddingBottom = keyboardHeight + insets.bottom` si el teclado está visible, o `insets.bottom` si está oculto. `keyboardHeight` lo calcula el hook `useKeyboardHeight` a partir del evento `keyboardDidShow`; en edge-to-edge no incluye la barra de navegación del sistema (el teclado la cubre), por eso se suma `insets.bottom` también con el teclado visible.
- **iOS:** no cambia nada; `FormActions` sigue dentro del `ScrollView`, que ya usa `automaticallyAdjustKeyboardInsets` para desplazarse sobre el teclado.
- La tecla "siguiente" del título pasa el foco a la descripción.
- Foto, ubicación y botones comparten una separación vertical uniforme con `gap` en un solo contenedor, en vez de márgenes sueltos en cada hijo.

| Botones visibles sobre el teclado (Android) |
|:---:|
| <img src="docs/screenshots/u2-android-teclado.jpg" width="180"> |

### Permisos y privacidad

- **Bajo demanda:** ningún permiso se pide al iniciar la app. Se piden al pulsar "Agregar ubicación" (o al usar la cámara) y bajo cada botón hay un texto que explica para qué se usará. Los textos que muestra el sistema se declaran en español en `app.json`; el de ubicación es "Se usará tu ubicación solo para registrar dónde creaste esta tarea."
- **Solo en primer plano:** la ubicación usa `requestForegroundPermissionsAsync`; no se usa ubicación en segundo plano.
- **Estados de permiso:** `PermissionStatus` distingue sin decidir, concedido, denegado y bloqueado (`canAskAgain: false`). La interfaz trata denegado y bloqueado igual: al pulsar de nuevo se vuelve a llamar a la API de permisos, y si el sistema no puede mostrar el diálogo, responde al instante y se muestra el aviso. Así el permiso funciona si el usuario lo cambia en los ajustes.
- **Aviso con "Abrir ajustes":** `PermissionNotice` muestra un mensaje inline, sin diálogos bloqueantes, y un botón que llama a `Linking.openSettings()`. La app sigue usable y la tarea se puede guardar sin ubicación.
- **`usePermissionRefresh`** (`src/hooks/usePermissionRefresh.ts`): al volver a primer plano con el aviso visible, relee el permiso del sistema. Si el usuario lo activó en los ajustes, el aviso desaparece solo, sin reiniciar la app.
- **Datos solo en el dispositivo:** `location`, `address` y `photoUri` se guardan en `AsyncStorage` y nunca se envían a un servidor, porque la app no tiene backend. La única salida es `reverseGeocodeAsync`, que usa el servicio de geocodificación del sistema operativo.

**Normativa chilena.** Hoy rige la [Ley 19.628, sobre protección de la vida privada](https://www.bcn.cl/leychile/navegar?idNorma=141599). Su reemplazo, la [Ley 21.719, que regula la protección y el tratamiento de los datos personales](https://www.bcn.cl/leychile/navegar?idNorma=1209272) (Biblioteca del Congreso Nacional), tiene como fecha de entrada en vigencia prevista el 1 de diciembre de 2026, aunque a la fecha de este informe existe un proyecto de ley en trámite para postergar esa entrada en vigencia, por lo que esa fecha no debe tomarse como definitiva. En cualquier caso, la app sigue los principios de ambas normas:

- **Finalidad:** la ubicación se usa solo para registrar dónde se creó la tarea, y así se informa al usuario antes de pedirla.
- **Minimización de datos:** solo se guarda lo necesario (coordenadas, precisión y dirección), nada en segundo plano y nada que el usuario no haya pedido.
- **Consentimiento:** el dato se obtiene únicamente cuando el usuario pulsa el botón y acepta el permiso del sistema; puede quitarlo antes de guardar.

#### Cámara y permisos

El permiso de cámara se pide bajo demanda, al pulsar "Tomar foto" (`requestCameraPermissionsAsync`), nunca al iniciar la app. Si el usuario lo rechaza, se muestra un aviso inline (`PermissionNotice`) con el botón "Abrir ajustes" (`Linking.openSettings()`); la galería (`launchImageLibraryAsync`) usa el selector del sistema y **no requiere permiso de lectura**, por lo que nunca muestra este aviso.

- **Denegado o bloqueado se tratan igual:** al pulsar "Tomar foto" de nuevo, siempre se vuelve a llamar a la API de permisos (`requestCameraPermissionsAsync`); si el sistema no puede mostrar el diálogo (`canAskAgain: false`), devuelve el resultado al instante y se muestra el mismo aviso. Así el permiso funciona si el usuario lo cambia en los ajustes (p. ej. a "Preguntar siempre").
- **El aviso se actualiza solo:** `usePhotoAttachment` se suscribe a `AppState` y relee el permiso al volver a primer plano mientras el aviso está visible, sin reiniciar la app.
- **Copia y borrado:** ver "Foto adjunta" más arriba; el permiso solo protege la apertura de la cámara, no la copia del archivo.

| Diálogo de permiso | Permiso rechazado | Cámara en uso |
|:---:|:---:|:---:|
| <img src="docs/screenshots/u2-android-camara-dialogo.jpg" width="180"> | <img src="docs/screenshots/u2-android-camara-rechazada.jpg" width="180"> | <img src="docs/screenshots/u2-android-camara-uso.jpg" width="180"> |

### Arquitectura

El acceso a los módulos nativos está aislado en una capa de servicios; las pantallas y los componentes nunca importan `expo-*`.

```
src/
├── services/    location.ts, maps.ts, haptics.ts, permissions.ts, photoPicker.ts, photoStorage.ts: único lugar que importa expo-location, expo-haptics, expo-image-picker, expo-file-system y Linking
├── hooks/       useLocationCapture.ts, usePermissionRefresh.ts, usePhotoAttachment.ts, useKeyboardHeight.ts: estado y flujo de la función, sobre los servicios
├── components/  LocationField.tsx, PermissionNotice.tsx, PhotoPicker.tsx, PhotoThumbnail.tsx, FormActions.tsx: UI pura
└── screens/     TaskFormScreen.tsx: compone hooks y componentes
```

- **Capa de servicios:** `captureLocation()` pide el permiso, obtiene la posición con timeout (`Promise.race`) y resuelve la dirección. `openInMaps()` y las funciones de `haptics.ts` encapsulan `Linking` y `expo-haptics`.
- **Hooks:** `useLocationCapture` guarda `location`, `address`, el estado del permiso, `busy` y el error. `TaskFormScreen` solo consume ese estado.
- **Resultados tipados:** los servicios no lanzan excepciones hacia la interfaz; devuelven una unión discriminada que el hook traduce a estado y a mensajes de `STRINGS`:

```typescript
export type LocationCaptureResult =
  | { status: 'ok'; location: TaskLocation; address?: string }
  | { status: 'denied' | 'blocked' }
  | { status: 'timeout' }
  | { status: 'error' };
```

- **Dependency Inversion:** las pantallas y los componentes dependen de hooks y servicios propios (`useLocationCapture`, `openInMaps`, `hapticSuccess`), no de `expo-*`. Por eso en las pruebas se simulan los módulos nativos o los servicios sin tocar la interfaz, y cambiar de librería solo afectaría a `src/services/`.

### Pruebas

`npm test` ejecuta **131 pruebas en 20 suites** con `jest-expo` y `@testing-library/react-native`. Los módulos nativos (`expo-image-picker`, `expo-file-system`, `expo-location`, `expo-haptics`, `Linking`, `AsyncStorage`) se simulan con `jest.mock`, así que ninguna prueba usa hardware ni red. De ellas, 13 son de la Unidad 1 (reducer, migración y persistencia), 54 cubren foto y permisos, 4 el pie fijo sobre el teclado, y 60 ubicación y háptica:

| Archivo | Pruebas | Casos |
|---|:---:|---|
| `src/reducers/__tests__/taskReducer.test.ts` | 6 | Acciones `LOAD`, `ADD`, `EDIT`, `DELETE` del reducer (Unidad 1) |
| `src/utils/__tests__/migrateTasks.test.ts` | 5 | Migración de tareas sin `createdAt`, IDs no numéricos, descarte de entradas inválidas (Unidad 1) |
| `src/hooks/__tests__/useTasks.test.ts` | 2 | Carga desde `AsyncStorage` y persistencia condicionada al flag `isLoaded` (Unidad 1) |
| `src/services/__tests__/permissions.test.ts` | 8 | Estado sin decidir, concedido, denegado y bloqueado traducido desde cada API de permiso |
| `src/services/__tests__/photoPicker.test.ts` | 10 | Cámara: permiso concedido, denegado y bloqueado (con reintento del request), cancelación, error; galería: selección y cancelación sin pedir permiso |
| `src/services/__tests__/photoStorage.test.ts` | 6 | Copia a la carpeta de documentos con nombre único, borrado tolerante a archivo inexistente |
| `src/components/__tests__/PhotoPicker.test.tsx` | 9 | Tomar foto, elegir de galería, miniatura, quitar foto, aviso de permiso rechazado |
| `src/components/__tests__/PhotoThumbnail.test.tsx` | 4 | Miniatura con imagen y placeholder si el archivo ya no existe en disco |
| `src/components/__tests__/PermissionNotice.test.tsx` | 5 | Mensaje inline y botón "Abrir ajustes" según el estado de permiso |
| `src/hooks/__tests__/usePhotoAttachment.test.ts` | 12 | Tomar foto, elegir de galería, quitar, `commit` borra el archivo anterior, `discard` borra las copias nuevas de la sesión, relectura del permiso al volver a primer plano |
| `src/hooks/__tests__/useKeyboardHeight.test.ts` | 3 | Altura del teclado al mostrarse y ocultarse, limpieza de la suscripción al desmontar |
| `src/components/__tests__/FormActions.test.tsx` | 1 | Renderiza "Cancelar"/"Guardar" y dispara sus callbacks |
| `src/services/__tests__/location.test.ts` | 11 | Permiso concedido, denegado y bloqueado (con reintento del request), timeout del GPS, error del GPS, `accuracy` nulo, dirección compuesta desde sus partes, fallo y timeout de `reverseGeocodeAsync` |
| `src/services/__tests__/maps.test.ts` | 3 | URL `geo:` en Android, `maps:` en iOS, sin app de mapas |
| `src/services/__tests__/haptics.test.ts` | 3 | Éxito, advertencia y dispositivo sin soporte háptico |
| `src/hooks/__tests__/useLocationCapture.test.ts` | 10 | Captura exitosa, `busy`, permiso denegado y bloqueado, timeout y reintento, error del GPS, geocodificación fallida, quitar, ubicación inicial al editar |
| `src/hooks/__tests__/usePermissionRefresh.test.ts` | 6 | Relee al volver a primer plano solo con el aviso visible, usa el estado más reciente, elimina la suscripción al desmontar |
| `src/components/__tests__/LocationField.test.tsx` | 13 | Agregar, `busy`, dirección o coordenadas, precisión, abrir en mapas, quitar, aviso de permiso, errores de timeout y GPS, modo solo lectura |
| `src/components/__tests__/TaskItem.test.tsx` | 5 | Háptica de advertencia al confirmar (y no al cancelar), ubicación en la lista con y sin dirección |
| `src/screens/__tests__/TaskFormScreen.test.tsx` | 9 | Háptica de éxito solo con título válido, guardar con y sin ubicación, permiso rechazado no impide guardar, quitar ubicación, solo lectura al editar, foco "siguiente" |

<img src="docs/screenshots/u2-jest-coverage.png" width="500">

Cobertura global: 91,96 % sentencias, 85,78 % ramas, 86,95 % funciones y 92,71 % líneas.

Las pruebas en iOS las hizo Camilo (iPhone 14) y las de Android, Cristóbal (Samsung).

**Pruebas manuales en iPhone 14 con Expo Go:**

| Escenario | Qué se verificó | Captura | Resultado |
|---|---|:---:|:---:|
| Agregar ubicación | Al pulsar "Agregar ubicación" aparece el diálogo del sistema; al aceptar se muestran la dirección y la precisión, y quedan guardadas en la tarea | `u2-ubicacion-formulario.jpeg` | Aprobada |
| Abrir en Apple Maps | "Abrir en mapas" desde la lista y el formulario abre Apple Maps con el punto de la tarea | `u2-abrir-mapas.jpeg` | Aprobada |
| Vibración al guardar y eliminar | Vibra al guardar una tarea válida y al confirmar la eliminación; no vibra al cancelar | Sin captura | Aprobada |
| Edición de solo lectura | Al editar una tarea con ubicación se ve la dirección y "Abrir en mapas", sin "Agregar" ni "Quitar" | Sin captura | Aprobada |
| Permiso rechazado | Aparece el mensaje inline con "Abrir ajustes"; la app no se bloquea y se puede guardar sin ubicación | `u2-permiso-rechazado.jpeg` | Aprobada |
| Permiso activado desde ajustes | Tras activarlo en los ajustes y volver a la app, el aviso desaparece y la ubicación se puede agregar | Sin captura | Aprobada |
| Modo avión | Se obtiene la posición, pero sin dirección: se guardan y muestran solo las coordenadas | `u2-modo-avion.jpeg` | Aprobada |
| Teclado del formulario | El teclado no tapa los campos ni los botones, el formulario se desplaza y "siguiente" pasa a la descripción | Sin captura | Aprobada |
| Diálogo de permiso de cámara | Al pulsar "Tomar foto" por primera vez aparece el diálogo nativo del sistema | Sin captura | Aprobada |
| Permiso de cámara rechazado | Aparece el aviso inline con "Abrir ajustes"; la app no se bloquea y se puede guardar sin foto | Sin captura | Aprobada |
| Foto en el formulario y en la lista | La foto se ve en el formulario antes de guardar y como miniatura en la lista | Sin captura | Aprobada |
| Foto persiste tras reabrir Expo Go | Al cerrar Expo Go por completo y volver a abrir la app, la miniatura sigue visible | Sin captura | Aprobada |

**Pruebas manuales en Android (Samsung, Expo Go):**

| Escenario | Qué se verificó | Captura | Resultado |
|---|---|:---:|:---:|
| Diálogo de permiso de cámara | Al pulsar "Tomar foto" por primera vez aparece el diálogo nativo del sistema | `u2-android-camara-dialogo.jpg` | Aprobada |
| Permiso de cámara rechazado | Aparece el aviso inline con "Abrir ajustes"; la app no se bloquea y se puede guardar sin foto | `u2-android-camara-rechazada.jpg` | Aprobada |
| Cámara en uso | Al conceder el permiso se abre la cámara del dispositivo | `u2-android-camara-uso.jpg` | Aprobada |
| Selector de galería | "Elegir de galería" abre el selector del sistema sin pedir permiso | `u2-android-galeria.jpg` | Aprobada |
| Foto en el formulario | La foto tomada con la cámara se ve en el formulario antes de guardar | `u2-android-foto-formulario.jpg` | Aprobada |
| Foto en la lista | La tarea guardada muestra la miniatura en la lista | `u2-android-foto-lista.jpg` | Aprobada |
| Ubicación agregada | Al pulsar "Agregar ubicación" se guarda y muestra la posición | `u2-android-ubicacion-formulario.jpg` | Aprobada |
| Abrir en mapas | "Abrir en mapas" abre la app de mapas del dispositivo con el punto de la tarea | `u2-android-abrir-mapas.jpg` | Aprobada |
| Botones sobre el teclado | "Cancelar"/"Guardar" quedan visibles en un pie fijo con el teclado abierto | `u2-android-teclado.jpg` | Aprobada |
| Foto persiste tras reabrir Expo Go | Al cerrar Expo Go por completo y volver a abrir la app, la miniatura sigue visible | Sin Captura | Aprobada |
| Permiso de cámara activado desde ajustes | Tras activarlo en los ajustes del sistema y volver a la app, el aviso desaparece solo, sin reiniciar la app | Sin Captura | Aprobada |

En las capturas de Android, la ubicación fue simulada con coordenadas de una plaza pública.

### Proceso

Trabajo en ramas y Pull Requests en GitHub, con commits según Conventional Commits. El responsable es quien escribió los commits del PR.

| PR | Rama | Responsable | Contenido |
|:---:|---|---|---|
| #3 | `chore/evu2-setup` | Camilo | Alcance de la Unidad 2 en el brief y el stack, modelo `Task` con `createdAt`, `photoUri`, `location` y `address`, y configuración de Jest |
| #4 | `docs/evu2-5-docs` | Cristóbal | Documentación reorganizada en 5 archivos numerados (`docs/1_BRIEF.md` a `docs/5_MVP.md`) |
| #5 | `feat/permissions-base` | Cristóbal | Base compartida de permisos: tipo `PermissionStatus`, servicio `permissions.ts` y componente `PermissionNotice` |
| #6 | `feat/photo-attachment` | Cristóbal | Foto adjunta con cámara y galería: `expo-image-picker`, `expo-file-system`, `PhotoPicker` y `usePhotoAttachment` |
| #7 | `feat/location` | Camilo | Ubicación, mapas y háptica, `usePermissionRefresh` |
| #8 | `docs/evu2-readme` | Camilo y Cristóbal | README de la Unidad 2: foto, cámara y permisos, capturas en Android, cobertura de pruebas y este PR |
| #9 | `fix/android-keyboard` | Cristóbal | Pie fijo (`FormActions` + `useKeyboardHeight`) para que "Cancelar"/"Guardar" queden sobre el teclado en Android |

## Unidad 3: Emuladores, depuración y pruebas automatizadas

En esta unidad no se agregan funcionalidades: se prueba y depura la app en emuladores Android, con una suite de pruebas automatizadas con Appium como pieza central.

### Alcance

La pauta nombra herramientas del ecosistema Ionic; estas son las equivalentes que usamos:

| Pauta | Usado en el proyecto | Para qué |
|---|---|---|
| Ionic | React Native + Expo | Framework de la app (permitido por el profesor desde la Unidad 1) |
| Capacitor | Módulos `expo-*` y `Linking` | APIs del dispositivo (Unidad 2) |
| Jest | Jest con `jest-expo` y `@testing-library/react-native` | Pruebas unitarias y de componentes con módulos nativos simulados |
| Appium | Appium 3.9.1 + driver UiAutomator2 8.7.3 + WebdriverIO 9.32.0 + Mocha | Pruebas E2E en emuladores Android |

**APK release en vez de Expo Go.** Appium necesita una app instalada en el emulador, así que ahora se compila la app (`npm run android:build`). Primero se validó el entorno con un build debug ([`docs/EVU3_SETUP_WINDOWS.md`](docs/EVU3_SETUP_WINDOWS.md)); la suite usa el APK release, que no depende de Metro. Es un cambio aditivo (excepción EVA 3 en [`AGENTS.md`](AGENTS.md)): la app sigue funcionando en Expo Go.

Por indicación del profesor, el centro de la EVA 3 son las pruebas automatizadas; por eso quedan fuera de alcance el backend, la sincronización y el cifrado. Sin simulador de iOS, por no tener macOS.

### Configuración de emuladores

| Dispositivo | Sistema | Pantalla | Equipo | Qué se ejecutó |
|---|---|---|---|---|
| Pixel_8 (AVD) | Android 17 / API 37, x86_64 | 1080x2400, 420 dpi | Cristóbal | Suite de 8, specs de permisos y ubicación por separado, y suite de 21 (3 corridas verificadas) |
| Pixel_API34 (AVD) | Android 14 / API 34, x86_64 | 1080x2400, 420 dpi | Cristóbal | Suite de 8, suite de 19 (antes de #21) y suite de 21 (3 corridas verificadas) |
| Pixel4_API30 (AVD) | Android 11 / API 30, x86_64, Google APIs | 1080x2280, 440 dpi | Camilo (i3-10110U, 12 GB, WHPX; renderizado por software) | Suite de 8 y suite de 21 (13 pasan, 8 omitidas por capacidad, 0 fallan) |
| iPhone 14 (físico) | iOS 27.2.1 | — | Camilo | Pruebas manuales en Expo Go (Unidad 3): 9/9 (crear, título vacío, editar, foto, ubicación, abrir en Apple Maps, ordenar, persistencia al cerrar y reabrir, y eliminar con modal) |

Datos de los AVD leídos con `adb shell getprop` y `wm size`/`wm density` ([`docs/EVU3_ESTADO.md`](docs/EVU3_ESTADO.md), sección 2).

**Build-Tools 37.0.0**

<img src="docs/img/eva3/sdk-build-tools-37.png" alt="Android Studio, SDK Tools: Android SDK Build-Tools 37.0.0 instalado" width="600">

**NDK 27.1.12297006**

<img src="docs/img/eva3/sdk-ndk-27.png" alt="Android Studio, SDK Tools: NDK 27.1.12297006 instalado" width="600">

**CMake 3.31.6**

<img src="docs/img/eva3/sdk-cmake-3-31-6.png" alt="Android Studio, SDK Tools: CMake 3.31.6 instalado" width="600">

| Device Manager: Pixel_8 y Pixel_API34 |
|:---:|
| <img src="docs/img/eva3/device-manager-avds.png" alt="Device Manager de Android Studio con los AVD Pixel 8 (API 37) y Pixel_API34 (API 34)" width="420"> |

**Qué se simula en los emuladores:**

| Simulación | Cómo |
|---|---|
| Estado limpio por prueba | `resetApp()`: `terminateApp`, espera a que el sistema suelte la tarea, `pm clear` y `activateApp` (ver Depuración 1) |
| Permiso concedido | `adb shell pm grant` |
| Permiso denegado | Diálogo real del sistema; el botón se tomó de `uiautomator dump` (`com.android.permissioncontroller:id/permission_deny_button`) |
| Permiso bloqueado | `adb shell pm set-permission-flags <paquete> <permiso> user-fixed` |
| Ubicación | Proveedores de prueba de Android (`cmd location providers`, `network` y `gps`) con una posición en Santiago. `adb emu geo fix` no fue fiable: 0 de 10 entregas bajo Appium, frente a 3 de 3 en ~2 s con los proveedores de prueba |
| Tamaños de pantalla | AVD con distinta resolución y densidad (tabla anterior) |

**Problemas del entorno en Windows** (detalle en [`docs/EVU3_SETUP_WINDOWS.md`](docs/EVU3_SETUP_WINDOWS.md)):

| Problema | Solución |
|---|---|
| PowerShell bloqueaba `npm` | `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` |
| Timeout al descargar Gradle | `networkTimeout=120000` en `gradle-wrapper.properties` |
| Dos builds de Gradle a la vez (bloqueo) | `gradlew --stop` y regla de un build a la vez |
| Java intentaba IPv6 al descargar el SDK | `JAVA_TOOL_OPTIONS=-Djava.net.preferIPv4Stack=true` |
| Rutas de más de 260 caracteres en la compilación C++ | Rutas largas en Windows, CMake 3.31.6 (Ninja 1.12.1) y proyecto en `C:\dev\todo` |
| AVD `Medium_Phone_API_37.0` se cerraba al abrir | Se reemplazó por `Pixel_8` |
| Pixel4_API30: el driver Vulkan de la GPU integrada no es compatible | El emulador dibuja por software |

| App en Pixel_API34 | Suite en Pixel4_API30 |
|:---:|:---:|
| <img src="docs/img/eva3/pixel-api34-app.png" width="180"> | <img src="docs/img/eva3/pixel4-api30-e2e.png" width="420"> |

| iOS: lista | iOS: validación | iOS: eliminar |
|:---:|:---:|:---:|
| <img src="docs/img/eva3/ios-lista.jpeg" width="180"> | <img src="docs/img/eva3/ios-validacion.jpeg" width="180"> | <img src="docs/img/eva3/ios-eliminar.jpeg" width="180"> |

### Depuración

#### Caso 1: `fab-add-task` no aparece (splash bloqueado por `pm clear`)

- **Síntoma:** de forma intermitente la prueba no encontraba el botón "+" (`fab-add-task`) y la app quedaba en el splash de Expo. En Pixel_API34 falló en 3 de 8 corridas completas, en pruebas distintas.
- **Herramientas:** captura y árbol de la pantalla guardados por el hook `afterTest` de WebdriverIO, `adb logcat -b all`, `adb shell dumpsys activity activities` y `am start -W`.
- **Hipótesis descartadas:** arranque lento (`am start -W` en 10 arranques en frío: 539 a 1555 ms) y un diálogo del sistema (la captura muestra el splash, sin diálogo). `autoLaunch:false` quitó un arranque innecesario, pero el fallo se repitió.
- **Causa (logcat):** `pm clear` con la tarea de la app aún viva dispara "Destroy timeout of remove-task" entre 1,03 y 1,07 s después. Si el proceso nuevo arranca justo antes, el sistema lo mata (`am_kill ... remove task`) y queda el splash.
- **Solución:** `resetApp()` (`e2e/helpers/app.ts`) espera, sondeando `dumpsys activity activities`, a que el sistema suelte la tarea antes del `pm clear`.
- **Resultado:** antes, 3 fallos en 8 corridas en Pixel_API34; después, 0 fallos en 8 ciclos de desinstalar + suite (5 en Pixel_API34 y 3 en Pixel_8) y 0 eventos "Destroy timeout" en sus logcats. La muestra es pequeña: no descarta una tasa baja.
- **Evidencia:** [`depuracion1-logcat-carrera.txt`](docs/evidencia/depuracion1-logcat-carrera.txt), [`depuracion1-medicion_a.txt`](docs/evidencia/depuracion1-medicion_a.txt), [`depuracion1-medicion_bcd.txt`](docs/evidencia/depuracion1-medicion_bcd.txt), [`depuracion1-ciclos_api34.txt`](docs/evidencia/depuracion1-ciclos_api34.txt), [`depuracion1-ciclos_pixel8.txt`](docs/evidencia/depuracion1-ciclos_pixel8.txt).

| Splash bloqueado (captura del hook) |
|:---:|
| <img src="docs/img/eva3/depuracion1-splash-bloqueado.png" width="180"> |

#### Caso 2: rendimiento de `TaskItem`

- **Hipótesis (por lectura del código):** cada tarjeta de la lista renderiza, además del título y la descripción visibles, un texto "gemelo" oculto (`opacity: 0`) por cada uno, solo para medir con `onTextLayout` si hay truncado. Hipótesis: esos nodos extra encarecen el scroll con muchas tareas.
- **Herramientas:** `adb shell dumpsys gfxinfo` (frames totales, janky y percentiles) con un scroll fijo por `input swipe` (10 ciclos; cada ciclo son 2 swipes de 1200 px, de y=1900 a y=700 y de vuelta, en x=540, 600 ms por swipe), y contadores de montajes, `onTextLayout` y `setState` leídos por logcat en APK instrumentados.
- **Método:** 50 tareas sembradas por la UI (30 con descripción de 228 caracteres), emulador Pixel_8, APK release. A/B de 15 repeticiones intercaladas (A, B, A, B…), `adb install -r` antes de cada una y comprobación de que "Tarea 50" seguía en la lista. A = `main`; B = variante que monta los gemelos solo hasta medir (propuesta 1). Criterio fijado de antemano: mejora si la mediana de janky % baja 5 puntos o más y los rangos no se solapan; si no, "sin diferencia detectable".
- **Resultado: sin diferencia detectable.** Mediana de janky %: A 31,56 % y B 31,68 %; los rangos se solapan (A 13,43-74,04 %; B 15,81-59,41 %). Los percentiles p50/p90/p95/p99 tampoco muestran una diferencia clara (tabla en `docs/EVU3_ESTADO.md`, sección 11).
- **Hallazgo de los contadores:** al montar las 50 tarjetas, los `onTextLayout` son los mismos en A y B (84), pero los `setState` de medición pasan de 84 a 168 (B actualiza dos estados por medición).
- **Limitaciones:** `gfxinfo` mide el hilo de UI y de render, no el JS. La línea base cambió entre sesiones (mediana de janky % de 15,09 % con n=7 en la primera y 31,56 % con n=15 en el A/B) sin causa conocida. El control con 5 tareas es débil: la lista apenas desplaza y los gestos rebotan en el borde. El emulador tiene p50 de 21 ms (más de 16,7 ms) incluso con 5 tareas. La variación entre repeticiones (13 a 74 %) es mayor que el efecto buscado.
- **Conclusión:** no se aplicó ninguna optimización a `TaskItem`; la variante probada no se fusionó y queda como diff en `docs/evidencia/caso2-variante-propuesta1.diff`.
- **Evidencia:** [`caso2-datos.md`](docs/evidencia/caso2-datos.md), [`ab-resumen.txt`](docs/evidencia/ab-resumen.txt), [`ab-tabla.md`](docs/evidencia/ab-tabla.md), [`count-A-logcat.txt`](docs/evidencia/count-A-logcat.txt), [`count-B-logcat.txt`](docs/evidencia/count-B-logcat.txt), [`caso2-variante-propuesta1.diff`](docs/evidencia/caso2-variante-propuesta1.diff); scripts en `e2e/perf/`.

#### Caso 3: teclado cubre el aviso de permiso

- **Síntoma:** con el teclado abierto (estado inicial del formulario: el título tiene `autoFocus`), el aviso de permiso de ubicación y su botón "Abrir ajustes" no se ven. En Pixel_8 el aviso llega con borde superior en y=1348 e inferior en y=1342 (alto negativo) con teclado, y con `[1348,1572]` sin teclado. También ocurre en Pixel4_API30 (Android 11): tras denegar, `permission-notice-location` no está en el árbol y `input-title` conserva el foco.
- **Herramientas:** `uiautomator dump` (`bounds`), capturas, logcat, y un caso E2E de regresión con el teclado abierto (en el APK anterior, ubicación falla y cámara pasa).
- **Hipótesis descartadas:** que el aviso de cámara también se perdiera (queda más arriba y su caso pasó con el APK anterior) y que se perdiera contenido (existe y es alcanzable al desplazar).
- **Causa:** el pie fijo queda sobre el teclado y el `ScrollView` se achica (en Pixel_8, hasta y=1342, con el pie desde 1384); el aviso cae bajo su borde. El campo conserva el foco y, según lo observado con el intento A, el diálogo del sistema devuelve el teclado (inferencia, no medición directa).
- **Intento A (descartado):** `scrollToEnd` al aparecer el aviso (`onContentSizeChange` y `onLayout`). Pasaron los casos nuevos, pero apareció una regresión: en el escenario c (aviso de permiso, tocar el título) los `bounds` del campo eran `[0,0]`, título fuera de vista.
- **Solución B:** `Keyboard.dismiss()` al pulsar "Agregar ubicación", "Tomar foto" y "Elegir de galería", antes de pedir el permiso (`dismissKeyboardThen` en `TaskFormScreen.tsx`). Se retiró el código de scroll.
- **Resultado (Pixel_8):** escenarios a a e visibles (c pasó de `[0,0]` a `[403,529]`; en e el teclado no vuelve y el aviso queda en `[1348,1572]`); `permissions.e2e.ts` 8/8 en 3 corridas tras arranque en frío; suite completa de 21: 3/3 verdes (232, 236, 253 s), sin líneas `ANR` en sus logcats. Jest: 142 pruebas. Con A hubo 1 fallo en 7 corridas completas: un ANR de la app Ajustes del sistema ("Settings isn't responding") dejó su diálogo sobre la pantalla; se atribuye al emulador y no volvió en las corridas 4 a 7; muestra pequeña, sin relación demostrada con el cambio.
- **Tradeoff:** al tocar un campo con el aviso ya visible, el teclado se reabre y el aviso puede volver a quedar bajo el pliegue hasta desplazar. No se midió el aviso tras reabrir el teclado. Además, antes de reiniciar el emulador, `permissions.e2e.ts` falló en 5 de 5 corridas (APK instalado sin verificar) (en 4, el caso de cámara y, en cascada, el `beforeEach`; en 1, el primer caso por `fab-add-task` aún no visible); tras un arranque en frío pasó 8/8 en 3 de 3 corridas. Se atribuye al estado del emulador, sin descartar del todo una influencia de B.
- **Segundo dispositivo (Pixel4_API30, dato de Camilo):** el defecto también está ahí (1080x2280, Android 11): tras denegar el permiso, `permission-notice-location` no está en el árbol; el `ScrollView` del formulario mide `[0,237][1080,1280]`, `btn-add-location` `[44,1140][431,1261]`, el pie fijo empieza en y=1324 y `input-title` conserva el foco ([`depuracion3-pixel4-xml.txt`](docs/evidencia/depuracion3-pixel4-xml.txt)).
- **Después en Pixel4_API30 (dato de Camilo):** con el APK de `main` (`8640d03d…`), los dos casos con el teclado abierto (ubicación y cámara denegadas) pasan ([`pixel4-api30-suite21.txt`](docs/evidencia/pixel4-api30-suite21.txt)).
- **Después en Pixel_API34:** `permissions.e2e.ts` solo, una corrida por APK, con el hash instalado verificado. APK baseline anterior a #21 (`2d8e0a7b…`): 4 pasan y 4 fallan (ubicación bloqueada, ubicación denegada en el diálogo, "Abrir ajustes" y ubicación denegada con el teclado abierto). APK de `main` (`8640d03d…`), tras desinstalar e instalar: 8 de 8 ([`matriz-final.txt`](docs/evidencia/matriz-final.txt)).
- **Evidencia:** [`depuracion3-corrida3-anr-ajustes.txt`](docs/evidencia/depuracion3-corrida3-anr-ajustes.txt), [`depuracion3-gradle-build.txt`](docs/evidencia/depuracion3-gradle-build.txt), [`depuracion3-pixel4-xml.txt`](docs/evidencia/depuracion3-pixel4-xml.txt).

| Teclado abierto: aviso fuera de vista | Tras el scroll (intento A) | Teclado cerrado: aviso visible |
|:---:|:---:|:---:|
| <img src="docs/img/eva3/depuracion3-1-teclado-abierto.png" width="180" alt="Formulario con el teclado abierto y sin el aviso de permiso"> | <img src="docs/img/eva3/depuracion3-2-tras-scroll.png" width="180" alt="Formulario desplazado al final con el aviso visible"> | <img src="docs/img/eva3/depuracion3-3-teclado-cerrado.png" width="180" alt="Formulario con el teclado cerrado y el aviso visible"> |
| Demuestra el defecto en Pixel_8: el aviso queda bajo el borde del `ScrollView`. | Demuestra que el scroll muestra el aviso, pero deja el título fuera de vista. | Demuestra que el aviso existe y solo lo tapaba el teclado. |

| Solución B: título visible | Defecto en Pixel4_API30 | ANR de Ajustes (corrida 3, intento A) |
|:---:|:---:|:---:|
| <img src="docs/img/eva3/depuracion3-4-opcionB-titulo-visible.png" width="180" alt="Formulario con el aviso y el título visibles tras Keyboard.dismiss"> | <img src="docs/img/eva3/depuracion3-pixel4-aviso-oculto.jpeg" width="180" alt="Pixel4_API30 con el teclado abierto y sin el aviso de permiso"> | <img src="docs/img/eva3/depuracion3-corrida3-anr-ajustes.png" width="180" alt="Diálogo 'Settings isn't responding' sobre la pantalla"> |
| Demuestra que con B el título (escenario c) queda visible. | Demuestra el mismo defecto en un segundo dispositivo (captura de Camilo). | Demuestra el único fallo de la suite con A: un ANR del sistema, no de la app. |

### Pruebas automatizadas

**Jest:** `npm test` ejecuta **142 pruebas en 21 suites** (3 más que antes, que verifican `Keyboard.dismiss()` en el formulario; [`docs/EVU3_ESTADO.md`](docs/EVU3_ESTADO.md), sección 10).

**Appium (E2E).** La suite vive en `e2e/` (WebdriverIO + Mocha) y prueba el APK release en el emulador. Cada prueba parte de un estado limpio con `resetApp()`; los selectores son los `testID` de la app, leídos de la jerarquía real de la pantalla; si una prueba falla, el hook `afterTest` guarda captura y árbol de la pantalla en `e2e/logs/`.

```bash
npm --prefix e2e install
npm --prefix e2e run driver:install
# Emulador encendido con el APK instalado. E2E_APK: ruta del APK; E2E_UDID: por defecto emulator-5554
npm run e2e
```

| Spec | Pruebas | Qué cubre |
|---|:---:|---|
| `smoke.e2e.ts` | 1 | La app abre y muestra el título y el botón "+" |
| `tasks.e2e.ts` | 7 | Crear, título vacío, editar, eliminar (cancelar y confirmar), persistencia al reabrir, ordenar por los 3 criterios, "Ver más / Ver menos" |
| `permissions.e2e.ts` | 8 | No pide permisos al iniciar; ubicación denegada (aviso, "Abrir ajustes" y guardar sin ubicación); ubicación bloqueada sin diálogo; "Abrir ajustes" abre los ajustes del sistema y se vuelve a la app; cámara denegada (la galería sigue disponible); cámara bloqueada; y dos casos con teclado abierto (aviso visible sobre el pie fijo) para ubicación y cámara denegadas |
| `location.e2e.ts` | 5 | Registrar ubicación (dirección o coordenadas con precisión); se muestra en la lista; quitarla antes de guardar; "Abrir en mapas" lanza un intent `geo:`; solo lectura al editar |

**Resultados, suite de 8 (smoke + tareas):**

| Dispositivo | Corridas | Resultado | Tiempo total |
|---|---|---|---|
| Pixel_8 | 3 seguidas | 3/3 verdes | 1:54, 1:56, 1:57 |
| Pixel_8 | 3 ciclos de desinstalar + suite | 3/3 verdes | 111 a 124 s |
| Pixel_API34 | 3 seguidas | 3/3 verdes | 1:38, 1:44, 1:40 |
| Pixel_API34 | 5 ciclos de desinstalar + suite | 5/5 verdes | 119 a 125 s |
| Pixel4_API30 | 3 | 3/3 verdes | 5:02, 4:13, 4:12 |

El tiempo total incluye levantar Appium y crear la sesión de cada spec. Pixel4_API30 es más lento por el equipo anfitrión y el renderizado por software, no por la app.

**Resultados, suite de 21 (smoke, tareas, permisos y ubicación), APK de `main` (sha256 `8640d03d…`):**

| Dispositivo | Corrida | Pasan | Fallan | Omitidas | Tiempo | Hash del APK instalado |
|---|:---:|:---:|:---:|:---:|---|---|
| Pixel_8 | 1 | 21 | 0 | 0 | 320 s | leído en el dispositivo, antes y después |
| Pixel_8 | 2 | 21 | 0 | 0 | 276 s | leído en el dispositivo (antes, a mano justo antes de lanzar; después, tras la corrida) |
| Pixel_8 | 3 | 21 | 0 | 0 | 238 s | leído en el dispositivo, antes y después |
| Pixel_API34 | 1 | 21 | 0 | 0 | 264 s | leído en el dispositivo, antes y después |
| Pixel_API34 | 2 | 21 | 0 | 0 | 267 s | leído en el dispositivo, antes y después |
| Pixel_API34 | 3 | 21 | 0 | 0 | 268 s | leído en el dispositivo, antes y después |
| Pixel4_API30 | 1 | 13 | 0 | 8 | 10:36 (tiempo total de la corrida) | el del archivo instalado con `adb install -r`, no leído en el dispositivo |

Pixel_8 cuenta 3 corridas válidas de 5 intentadas con `main`: la 1 es de la serie con desinstalación e instalación manual y la 2 y la 3 se hicieron después, tras un arranque en frío; las otras 2 se descartaron (una se colgó a las 14 pruebas y la otra encontró el dispositivo sin conexión; causa no investigada). Las 8 omitidas de Pixel4_API30 son por capacidad: ese Android no tiene `cmd location providers` ni `pm set-permission-flags` (ubicación 5 y permisos 3). Fuentes: [`matriz-final.txt`](docs/evidencia/matriz-final.txt) y [`pixel4-api30-suite21.txt`](docs/evidencia/pixel4-api30-suite21.txt). Como control, al quitar el bloqueo del permiso en el caso "ubicación bloqueada" la prueba falla; al restaurarlo vuelve a pasar ([`docs/EVU3_ESTADO.md`](docs/EVU3_ESTADO.md), sección 9).

**Método y limitaciones de las corridas finales:**

- La primera serie de corridas finales se descartó al verificar los hashes instalados: Pixel_8 tenía la variante instrumentada del caso 2 (`612cb096…`), no `main`; en Pixel_API34 el APK no se había verificado y el conjunto de fallas (4 casos de ubicación de `permissions.e2e.ts`) coincide con el del baseline anterior a #21. Se repitió con desinstalación, instalación manual y hash verificado antes y después.
- Se observó que el hash instalado no cambió tras corridas con `E2E_APK`; es coherente con que Appium no reinstala un APK con el mismo `versionCode` (no probado). Práctica: desinstalar, instalar y verificar el hash antes de cada serie.
- Pixel_8, corridas descartadas con `main`: en la 2, "edita una tarea" agotó los 90 s y el `screenshot` del hook también agotó su espera (14 pruebas completas, adb "error: closed"); en la 3, `emulator-5554` quedó `offline` y no había procesos del emulador. Causa no investigada.
- Observación: con el emulador Pixel_8 de horas encendido, 3 casos de cámara de `permissions.e2e.ts` fallaron (3 corridas completas: 18 pasan y 3 fallan; solo `permissions` sobre `main`: 5 pasan y 3 fallan). El APK instalado en esas corridas no se verificó. Tras el arranque en frío, las corridas pasaron 21 de 21 (en la primera serie con la variante instrumentada del caso 2; después, con main verificado en las corridas 2 y 3 de Pixel_8). No se probó la causa.
- La corrida 1 de Pixel_API34 de una serie anterior se perdió (su registro se borró) y no se usa.
- Una sola corrida válida por combinación de APK e instalación en `permissions.e2e.ts` solo (Pixel_API34); no se midió la variación entre corridas.

**Límites de la suite E2E:** el timeout del GPS no se reproduce con una fuente de ubicación activa y queda cubierto por Jest; la dirección depende del geocodificador del sistema, por eso se acepta dirección o coordenadas; el sistema oculta la URI del intent de mapas en logcat, así que las coordenadas las verifica el test Jest de `maps.ts`.

### Seguridad

Auditoría ligera ([`docs/EVU3_ESTADO.md`](docs/EVU3_ESTADO.md), sección "Auditoría de seguridad"):

| Revisión | Resultado | Acción |
|---|---|---|
| `npm audit` (raíz) | 28 vulnerabilidades: 1 crítica, 4 altas, 23 moderadas. 18 en jest/jest-expo y 10 en el árbol de producción (`--omit=dev`) | Riesgo aceptado (abajo) |
| `npm audit` (`e2e/`) | 33: 17 altas, 16 moderadas, todas en dependencias de desarrollo (Appium, WebdriverIO, Mocha) | Riesgo aceptado: ningún arreglo sin cambio de versión mayor |
| Secretos | Sin claves ni tokens en el árbol ni en el historial (`git grep`, `git log --all -p`) | — |
| `.gitignore` | `.env` no estaba ignorado | Agregado |
| Permisos del APK release | Sin `ACCESS_BACKGROUND_LOCATION` ni `RECORD_AUDIO`; aparece `SYSTEM_ALERT_WINDOW`, que la app no usa | Anotado: quitarlo exige recompilar el APK |

Las 10 vulnerabilidades "de producción" están, según su ruta de dependencias (`npm explain`), en herramientas de desarrollo (Expo CLI, Metro y el middleware de desarrollo de React Native), no en el código de la app; no se revisó el bundle del APK para confirmarlo. `npm audit fix` actualizaba `expo` y `jest-expo` y agregaba módulos nativos, lo que obligaba a recompilar y repetir el E2E, así que se revirtió.

Las pruebas E2E de permisos (no se pide ningún permiso al iniciar; la denegación y el bloqueo se manejan sin fallar) y los tests Jest del servicio de permisos son pruebas de seguridad automatizadas (mínimo privilegio), complementarias a la auditoría.

### Proceso

El responsable es quien escribió los commits del PR.

| PR | Rama | Responsable | Revisión y fusión | Contenido |
|:---:|---|---|---|---|
| #11 | `docs/evu3-scope` | Cristóbal | Camilo | Plan de la Unidad 3, notas del entorno en Windows y excepción EVA 3 en `AGENTS.md` |
| #12 | `chore/android-native-config` | Cristóbal | Camilo | `android.package`, permisos de ubicación y script `android:build` |
| #13 | `chore/e2e-testids` | Cristóbal | Camilo | `testID` en la interfaz y 8 pruebas Jest |
| #14 | `test/e2e-setup` | Cristóbal | Camilo (resolvió el conflicto de `package.json`) | Paquete `e2e/` (Appium + WebdriverIO + Mocha) y prueba smoke |
| #15 | `test/e2e-tasks` | Cristóbal | Camilo | `tasks.e2e.ts` (7 pruebas) |
| #16 | `test/e2e-stability` | Cristóbal | Camilo | Corrección de `resetApp()` (Depuración 1) y diagnóstico de fallos |
| #17 | `docs/evu3-pixel4-api30` | Camilo | Fusionado por Camilo | Corridas en Pixel4_API30 |
| #18 | `chore/security-audit` | Camilo | Fusionado por Cristóbal | Auditoría de seguridad y `.env` en `.gitignore` |
| #19 | `test/e2e-device-apis` | Cristóbal | Fusionado por Cristóbal | Specs de permisos y ubicación |
| #20 | `docs/evu3-readme` | Camilo | Fusionado por Cristóbal | Sección de la Unidad 3 del README |
| #21 | `fix/form-keyboard-notices` | Cristóbal | Fusionado por Cristóbal | Corrección del teclado (Depuración 3) y regresión E2E |
| #22 | `docs/readme-eva3-update` | Cristóbal | Fusionado por Cristóbal | Actualización de la sección de la EVA 3 del README |
| #23 | `perf/taskitem-measure` | Cristóbal | Fusionado por Cristóbal | Caso 2 (rendimiento de `TaskItem`), resultado negativo y scripts `e2e/perf/` |
| #24 | `test/e2e-api30-skip` | Camilo | Fusionado por Camilo | Omitir casos E2E cuando faltan comandos de adb en el dispositivo |
| #25 | `docs/readme-final` | Cristóbal | Fusionado por Cristóbal | README y estado finales de la EVA 3 con la matriz de la suite de 21 verificada |
| #26 | `docs/readme-sdk-images` | Cristóbal | Fusionado por Cristóbal | Capturas del SDK y del Device Manager en el README |

La tabla cubre hasta el #26; el PR que la actualiza no se lista a sí mismo.

## Uso de agentes de IA

Usamos agentes de IA como herramienta de apoyo durante el desarrollo, siguiendo una metodología estructurada: antes de escribir cualquier línea de código, establecimos el flujo de control en [`AGENTS.md`](AGENTS.md), obligando a que cualquier intervención leyera y respetara estrictamente los requisitos de [`docs/1_BRIEF.md`](docs/1_BRIEF.md) y las convenciones arquitectónicas de [`docs/3_STACK.md`](docs/3_STACK.md).

La revisión humana y las pruebas en un dispositivo real fueron parte de cada etapa. Por ejemplo, al probar con Expo Go en un teléfono Android detectamos que el botón "Ver más" no aparecía en tareas largas. Nuestra hipótesis fue que, con `numberOfLines`, el evento `onTextLayout` no informaba las líneas del texto completo, así que pedimos al agente medir con un texto gemelo invisible sin `numberOfLines`. Después del cambio, comprobamos en el teléfono que el botón aparecía solo en los textos largos.

También medimos el contraste de los colores: el blanco sobre el azul y el rojo originales daba 3,29:1 y 3,73:1, por debajo del mínimo de 4,5:1 definido en `docs/4_DESIGN.md`. Se oscurecieron a `#2B6CB0` y `#C53030` (5,42:1 y 5,47:1). Cada cambio se verificó con `npx tsc --noEmit` y revisado a través de Pull Requests en GitHub antes de integrarse a la rama principal.

En la Unidad 3 los agentes trabajaron con bloques de instrucciones con reglas fijas (no inventar datos, no debilitar aserciones, sin commit ni push sin confirmación, un build de Gradle a la vez). Los diffs de código se revisaron antes de cada commit por Cristóbal, con apoyo de un segundo asistente de IA distinto del agente que escribía el código, y el commit solo se hacía tras su confirmación; los PR los revisó Camilo. Los controles de mutación (por ejemplo, quitar `blockLocation()` y comprobar que el caso falla) se verificaron con el hash del archivo antes y después. Toda cifra del informe sale de una tabla verificada en [`docs/EVU3_ESTADO.md`](docs/EVU3_ESTADO.md): así se corrigió un "3 de 12" sin sustento por "3 de 8".

## Coevaluación del equipo

El documento de autoevaluación y coevaluación del trabajo en equipo se encuentra disponible en el repositorio en la ruta [`docs/Coevaluación_EVA1.pdf`](docs/Coevaluaci%C3%B3n_EVA1.pdf).
