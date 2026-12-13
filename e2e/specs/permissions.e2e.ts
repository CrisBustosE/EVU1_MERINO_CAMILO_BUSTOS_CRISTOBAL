import { browser, driver, expect } from '@wdio/globals';
import { resetApp } from '../helpers/app';
import {
  DIALOG_DENY,
  blockLocation,
  blockPermissions,
  foregroundPackage,
  isGranted,
  openForm,
} from '../helpers/device';
import { byTestId, byText } from '../helpers/selectors';
import { taskId } from '../helpers/tasks';
import { APP_PACKAGE } from '../config';

const LOCATION_DENIED = 'No se puede acceder a la ubicación. Puedes guardar la tarea sin ella o abrir ajustes para permitir el acceso.';
const CAMERA_DENIED = 'No se puede acceder a la cámara. Puedes elegir una foto de la galería o abrir ajustes para permitir el acceso.';

/** Con la tarea ya escrita se comprueba que el rechazo no bloquea el guardado. */
async function saveWithoutAttachment(title: string): Promise<void> {
  await byTestId('input-title').setValue(title);
  await byTestId('btn-save').click();
  await byText(title).waitForDisplayed();
}

describe('Permisos', () => {
  beforeEach(async () => {
    await resetApp();
  });

  it('no pide ningún permiso al iniciar la app ni al abrir el formulario', async () => {
    await expect(byTestId('fab-add-task')).toBeDisplayed();
    await openForm();

    await expect(byTestId(DIALOG_DENY)).not.toExist();
    await expect(byTestId('permission-notice-location')).not.toExist();
    await expect(byTestId('permission-notice-camera')).not.toExist();
    expect(isGranted('android.permission.ACCESS_FINE_LOCATION')).toBe(false);
    expect(isGranted('android.permission.CAMERA')).toBe(false);
  });

  it('ubicación denegada en el diálogo: aviso con "Abrir ajustes" y se puede guardar sin ubicación', async () => {
    await openForm({ hideKeyboard: true });
    await byTestId('btn-add-location').click();
    await byTestId(DIALOG_DENY).click();

    await expect(byTestId('permission-notice-location')).toBeDisplayed();
    await expect(byTestId('permission-notice-location-settings')).toBeDisplayed();
    await expect(byText(LOCATION_DENIED)).toBeDisplayed();
    await expect(byTestId('location-text')).not.toExist();

    await saveWithoutAttachment('Sin ubicación');
    const id = await taskId('Sin ubicación');
    await expect(byTestId(`task-location-${id}`)).not.toExist();
  });

  it('ubicación bloqueada: el aviso aparece al instante, sin diálogo del sistema', async () => {
    blockLocation();
    await openForm({ hideKeyboard: true });
    await byTestId('btn-add-location').click();

    await expect(byTestId('permission-notice-location')).toBeDisplayed();
    await expect(byText(LOCATION_DENIED)).toBeDisplayed();
    await expect(byTestId(DIALOG_DENY)).not.toExist();
  });

  it('"Abrir ajustes" lleva a los ajustes del sistema y se puede volver a la app', async () => {
    blockLocation();
    await openForm({ hideKeyboard: true });
    await byTestId('btn-add-location').click();
    await byTestId('permission-notice-location-settings').click();

    await browser.waitUntil(() => foregroundPackage() !== APP_PACKAGE, {
      timeout: 10000,
      timeoutMsg: 'Los ajustes del sistema no se abrieron',
    });
    await driver.back();
    await browser.waitUntil(() => foregroundPackage() === APP_PACKAGE, { timeout: 10000 });
    await expect(byTestId('input-title')).toBeDisplayed();
  });

  it('cámara denegada en el diálogo: aviso, la galería sigue disponible y se puede guardar sin foto', async () => {
    await openForm({ hideKeyboard: true });
    await byTestId('btn-take-photo').click();
    await byTestId(DIALOG_DENY).click();

    await expect(byTestId('permission-notice-camera')).toBeDisplayed();
    await expect(byTestId('permission-notice-camera-settings')).toBeDisplayed();
    await expect(byText(CAMERA_DENIED)).toBeDisplayed();
    await expect(byTestId('btn-pick-gallery')).toBeDisplayed();

    await saveWithoutAttachment('Sin foto');
  });

  it('cámara bloqueada: el aviso aparece al instante, sin diálogo del sistema', async () => {
    blockPermissions('android.permission.CAMERA');
    await openForm({ hideKeyboard: true });
    await byTestId('btn-take-photo').click();

    await expect(byTestId('permission-notice-camera')).toBeDisplayed();
    await expect(byTestId(DIALOG_DENY)).not.toExist();
  });
});
