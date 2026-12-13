import { expect } from '@wdio/globals';
import { resetApp, restartApp } from '../helpers/app';
import { byTestId, byText } from '../helpers/selectors';
import { createTask, deleteTask, editTask, listedTitles, sortBy, taskId } from '../helpers/tasks';

describe('Tareas', () => {
  beforeEach(async () => {
    await resetApp();
  });

  it('crea una tarea con título y descripción y la muestra en la lista', async () => {
    await createTask('Comprar pan', 'Integral');

    await expect(byText('Comprar pan')).toBeDisplayed();
    await expect(byText('Integral')).toBeDisplayed();
    await expect(byTestId('empty-list')).not.toExist();
    // Con una descripción corta no se ofrece "Ver más".
    await expect(byText('Ver más')).not.toExist();
  });

  it('con el título vacío muestra el error y no guarda la tarea', async () => {
    await byTestId('fab-add-task').click();
    await byTestId('btn-save').click();

    await expect(byTestId('error-title-required')).toBeDisplayed();
    await expect(byTestId('error-title-required')).toHaveText('El título es obligatorio.');
    // Sigue en el formulario.
    await expect(byTestId('input-title')).toBeDisplayed();

    await byTestId('btn-cancel').click();
    await expect(byTestId('empty-list')).toBeDisplayed();
  });

  it('edita una tarea y muestra el título nuevo', async () => {
    await createTask('Título original', 'Descripción');
    await editTask('Título original', 'Título editado');

    await expect(byText('Título editado')).toBeDisplayed();
    await expect(byText('Título original')).not.toExist();
    // La descripción se conserva.
    await expect(byText('Descripción')).toBeDisplayed();
  });

  it('eliminar: cancelar conserva la tarea y confirmar la quita', async () => {
    await createTask('Tarea a eliminar');

    await deleteTask('Tarea a eliminar', false);
    await expect(byText('Tarea a eliminar')).toBeDisplayed();

    await deleteTask('Tarea a eliminar', true);
    await expect(byText('Tarea a eliminar')).not.toExist();
    await expect(byTestId('empty-list')).toBeDisplayed();
  });

  it('la tarea persiste al cerrar y reabrir la app (sin borrar datos)', async () => {
    await createTask('Tarea persistente', 'Sigue aquí');
    await expect(byText('Tarea persistente')).toBeDisplayed();

    await restartApp();

    await expect(byText('Mis Tareas')).toBeDisplayed();
    await expect(byText('Tarea persistente')).toBeDisplayed();
    await expect(byText('Sigue aquí')).toBeDisplayed();
    await expect(byTestId('empty-list')).not.toExist();
  });

  it('ordena la lista según la opción elegida', async () => {
    await createTask('Banana');
    await createTask('Cereza');
    await createTask('Alfa');

    // Por defecto: más recientes primero.
    expect(await listedTitles()).toEqual(['Alfa', 'Cereza', 'Banana']);

    await sortBy('oldest');
    expect(await listedTitles()).toEqual(['Banana', 'Cereza', 'Alfa']);

    await sortBy('alphabetical');
    expect(await listedTitles()).toEqual(['Alfa', 'Banana', 'Cereza']);

    await sortBy('newest');
    expect(await listedTitles()).toEqual(['Alfa', 'Cereza', 'Banana']);
  });

  it('una descripción larga se puede expandir con "Ver más" y contraer con "Ver menos"', async () => {
    await createTask('Tarea larga', 'palabra '.repeat(35).trim());
    const id = await taskId('Tarea larga');
    const description = byTestId(`task-description-${id}`);

    await expect(byText('Ver más')).toBeDisplayed();
    const collapsed = (await description.getSize()).height;

    await byTestId(`task-expand-${id}`).click();
    await expect(byText('Ver menos')).toBeDisplayed();
    expect((await description.getSize()).height).toBeGreaterThan(collapsed);

    await byTestId(`task-expand-${id}`).click();
    await expect(byText('Ver más')).toBeDisplayed();
    expect((await description.getSize()).height).toBe(collapsed);
  });
});
