import { execFileSync } from 'node:child_process';
import { browser, expect } from '@wdio/globals';
import { UDID } from '../config';
import { resetApp } from '../helpers/app';
import {
  PLACE_PATTERN,
  addLocation,
  grantLocation,
  openForm,
  skipUnlessSupported,
  startMockLocation,
  stopMockLocation,
} from '../helpers/device';
import { byTestId, byText } from '../helpers/selectors';
import { taskId } from '../helpers/tasks';

// La precisión varía según la fuente que responda (proveedor simulado o GPS del emulador): se comprueba el formato "± N m".
const PLACE_WITH_ACCURACY = new RegExp(`(${PLACE_PATTERN.source}).*± \\d+ m`);

/** Formulario nuevo, con título, ubicación simulada agregada y guardado. */
async function createTaskWithLocation(title: string): Promise<string> {
  await openForm();
  await byTestId('input-title').setValue(title);
  await addLocation();
  await byTestId('btn-save').click();
  await byText(title).waitForDisplayed();
  return taskId(title);
}

describe('Ubicación', () => {
  before(function () {
    skipUnlessSupported(this, 'cmd', 'location', 'providers');
    startMockLocation();
  });

  after(() => {
    stopMockLocation();
  });

  beforeEach(async () => {
    await resetApp();
    grantLocation();
  });

  it('con permiso concedido registra la ubicación y muestra dirección o coordenadas con su precisión', async () => {
    await openForm();
    await addLocation();

    await expect(byTestId('location-text')).toHaveText(PLACE_WITH_ACCURACY);
    await expect(byTestId('location-text')).toHaveAttribute('content-desc', expect.stringContaining('Ubicación de la tarea: '));
    await expect(byTestId('btn-open-maps')).toBeDisplayed();
    await expect(byTestId('btn-remove-location')).toBeDisplayed();
    await expect(byTestId('btn-add-location')).not.toExist();
    await expect(byTestId('permission-notice-location')).not.toExist();
  });

  it('la ubicación guardada se muestra en la lista junto a la tarea', async () => {
    const id = await createTaskWithLocation('Con ubicación');

    await expect(byTestId(`task-location-${id}`)).toHaveText(PLACE_WITH_ACCURACY);
  });

  it('quitar la ubicación antes de guardar vuelve al botón y la tarea se guarda sin ubicación', async () => {
    await openForm();
    await byTestId('input-title').setValue('Ubicación quitada');
    await addLocation();
    await byTestId('btn-remove-location').click();

    await expect(byTestId('location-text')).not.toExist();
    await expect(byTestId('btn-add-location')).toBeDisplayed();

    await byTestId('btn-save').click();
    await byText('Ubicación quitada').waitForDisplayed();
    const id = await taskId('Ubicación quitada');
    await expect(byTestId(`task-location-${id}`)).not.toExist();
  });

  it('"Abrir en mapas" lanza un intent VIEW con esquema geo: hacia la app de mapas', async () => {
    await openForm();
    await addLocation();

    execFileSync('adb', ['-s', UDID, 'logcat', '-b', 'all', '-c']);
    await byTestId('btn-open-maps').click();

    // El sistema redacta la URI en el log (`dat=geo:`): las coordenadas no son verificables aquí; las cubre el test Jest de maps.ts.
    await browser.waitUntil(
      () =>
        execFileSync('adb', ['-s', UDID, 'logcat', '-b', 'all', '-d', '-v', 'threadtime'], {
          encoding: 'utf8',
          maxBuffer: 64 * 1024 * 1024,
        })
          .split('\n')
          .some((line) => line.includes('ActivityTaskManager: START') && /act=android\.intent\.action\.VIEW dat=geo:/.test(line)),
      { timeout: 10000, timeoutMsg: 'No se vio un START con act=VIEW dat=geo:' },
    );
  });

  it('al editar, la ubicación es de solo lectura y se conserva', async () => {
    const id = await createTaskWithLocation('Tarea con sitio');
    const before = await byTestId(`task-location-${id}`).getText();

    await byTestId(`task-edit-${id}`).click();
    await expect(byTestId('location-text')).toBeDisplayed();
    await expect(byTestId('btn-open-maps')).toBeDisplayed();
    await expect(byTestId('btn-add-location')).not.toExist();
    await expect(byTestId('btn-remove-location')).not.toExist();

    await byTestId('input-title').setValue('Tarea editada');
    await byTestId('btn-save').click();
    await byText('Tarea editada').waitForDisplayed();
    await expect(byTestId(`task-location-${id}`)).toHaveText(before);
  });
});
