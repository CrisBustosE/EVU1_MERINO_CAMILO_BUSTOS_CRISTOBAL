import { execFileSync, spawnSync } from 'node:child_process';
import { driver } from '@wdio/globals';
import { APP_PACKAGE, UDID } from '../config';
import { byTestId } from './selectors';

const adb = (...args: string[]): string =>
  execFileSync('adb', ['-s', UDID, ...args], { encoding: 'utf8', stdio: 'pipe' });

const commandSupport = new Map<string, boolean>();

/**
 * Sondea `adb shell <command>` sin argumentos (solo imprime ayuda o un error de uso, no cambia el dispositivo).
 * No soportado si stdout o stderr dicen "Unknown command" (p. ej. `cmd location providers` en API 30). Caché por sesión.
 */
export function supportsCommand(...command: string[]): boolean {
  const key = command.join(' ');
  let supported = commandSupport.get(key);
  if (supported === undefined) {
    const { stdout, stderr } = spawnSync('adb', ['-s', UDID, 'shell', ...command], { encoding: 'utf8' });
    supported = !`${stdout}${stderr}`.includes('Unknown command');
    commandSupport.set(key, supported);
  }
  return supported;
}

/** Omite la prueba (o la suite, desde `before`) si el dispositivo no tiene el comando; el motivo queda en la salida. */
export function skipUnlessSupported(context: Mocha.Context, ...command: string[]): void {
  if (supportsCommand(...command)) return;
  console.log(`[omitido] ${command.join(' ')} no existe en este dispositivo`);
  context.skip();
}

const LOCATION_PERMISSIONS = ['android.permission.ACCESS_FINE_LOCATION', 'android.permission.ACCESS_COARSE_LOCATION'];

const MOCK_PROVIDERS = ['network', 'gps'];
// Santiago de Chile.
export const POSITION = { latitude: -33.4489, longitude: -70.6693, accuracy: 5 };
/** Lo que muestra la app: dirección legible (geocodificador del sistema, puede requerir red) o, si falla, las coordenadas. */
export const PLACE_PATTERN = /Santiago|-33\.44890, -70\.66930/;

// Diálogo del sistema (verificado con uiautomator dump en Pixel_API34, Android 14).
export const DIALOG_DENY = 'com.android.permissioncontroller:id/permission_deny_button';

export function grantLocation(): void {
  for (const permission of LOCATION_PERMISSIONS) adb('shell', 'pm', 'grant', APP_PACKAGE, permission);
}

/** "Bloqueado": denegado sin poder volver a preguntar (el sistema responde sin mostrar diálogo). */
export function blockPermissions(...permissions: string[]): void {
  for (const permission of permissions) {
    adb('shell', 'pm', 'set-permission-flags', APP_PACKAGE, permission, 'user-fixed');
  }
}

export const blockLocation = (): void => blockPermissions(...LOCATION_PERMISSIONS);

/**
 * Proveedores de prueba de Android (network y gps) activos y sin posición: una petición de ubicación no recibe nada
 * hasta `pushLocation()`. Se usan en vez de `adb emu geo fix`, que en este AVD no llega a la app de forma fiable.
 */
export function startMockLocation(): void {
  adb('shell', 'appops', 'set', '2000', 'android:mock_location', 'allow');
  for (const provider of MOCK_PROVIDERS) {
    try {
      adb('shell', 'cmd', 'location', 'providers', 'add-test-provider', provider);
    } catch {
      // Ya existía de una corrida interrumpida.
    }
    adb('shell', 'cmd', 'location', 'providers', 'set-test-provider-enabled', provider, 'true');
  }
}

export function stopMockLocation(): void {
  for (const provider of MOCK_PROVIDERS) {
    try {
      adb('shell', 'cmd', 'location', 'providers', 'remove-test-provider', provider);
    } catch {
      // Ya no existía.
    }
  }
  adb('shell', 'appops', 'set', '2000', 'android:mock_location', 'default');
}

export function pushLocation(): void {
  for (const provider of MOCK_PROVIDERS) {
    adb('shell', 'cmd', 'location', 'providers', 'set-test-provider-location', provider,
      '--location', `${POSITION.latitude},${POSITION.longitude}`, '--accuracy', String(POSITION.accuracy));
  }
}

/** Resumen de grants del paquete: `android.permission.X: granted=true|false`. */
export function isGranted(permission: string): boolean {
  return new RegExp(`${permission.replace(/\./g, '\\.')}: granted=true`).test(
    adb('shell', 'dumpsys', 'package', APP_PACKAGE),
  );
}

/** Paquete de la actividad en primer plano. */
export function foregroundPackage(): string {
  const line = adb('shell', 'dumpsys', 'activity', 'activities')
    .split('\n')
    .find((l) => l.includes('topResumedActivity='));
  return /u0 ([\w.]+)\//.exec(line ?? '')?.[1] ?? '';
}

/**
 * Rectángulo del elemento tal como lo informa UiAutomator2 (`[l,t][r,b]`). Un elemento recortado por un ScrollView
 * llega con alto cero o negativo, o ni siquiera aparece en el árbol: ambos casos devuelven alto <= 0.
 */
export async function boundsOf(testId: string): Promise<{ top: number; bottom: number }> {
  const element = byTestId(testId);
  if (!(await element.isExisting())) return { top: 0, bottom: 0 };
  const [, top = 0, , bottom = 0] = ((await element.getAttribute('bounds')) ?? '').match(/\d+/g)?.map(Number) ?? [];
  return { top, bottom };
}

/** Abre el formulario; el teclado queda abierto porque el título tiene autoFocus. */
export async function openForm(): Promise<void> {
  await byTestId('fab-add-task').click();
  await byTestId('input-title').waitForDisplayed();
}

/** Pulsa "Agregar ubicación" y envía la posición simulada hasta que aparece. La petición espera una actualización nueva. */
export async function addLocation(): Promise<void> {
  await byTestId('btn-add-location').click();
  await driver.waitUntil(
    async () => {
      pushLocation();
      return byTestId('location-text').isExisting();
    },
    { timeout: 20000, interval: 1000, timeoutMsg: 'La ubicación no apareció tras enviar la posición simulada' },
  );
}
