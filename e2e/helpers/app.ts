import { execFileSync } from 'node:child_process';
import { driver } from '@wdio/globals';
import { APP_PACKAGE, UDID } from '../config';

/** Estado limpio: borra los datos de la app (AsyncStorage, fotos) y la vuelve a abrir. */
export async function resetApp(): Promise<void> {
  execFileSync('adb', ['-s', UDID, 'shell', 'pm', 'clear', APP_PACKAGE], { stdio: 'pipe' });
  await driver.activateApp(APP_PACKAGE);
}

/** Cierra y vuelve a abrir la app SIN borrar datos (para probar persistencia). */
export async function restartApp(): Promise<void> {
  await driver.terminateApp(APP_PACKAGE);
  await driver.activateApp(APP_PACKAGE);
}
