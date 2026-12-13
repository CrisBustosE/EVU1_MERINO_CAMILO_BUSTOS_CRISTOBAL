import { expect } from '@wdio/globals';
import { resetApp } from '../helpers/app';
import { byTestId, byText } from '../helpers/selectors';

describe('Smoke', () => {
  beforeEach(async () => {
    await resetApp();
  });

  it('abre la app y muestra el título y el botón flotante', async () => {
    await expect(byText('Mis Tareas')).toBeDisplayed();
    await expect(byTestId('fab-add-task')).toBeDisplayed();
  });
});
