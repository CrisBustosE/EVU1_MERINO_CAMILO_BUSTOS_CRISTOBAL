import { driver } from '@wdio/globals';
import { byTestId, byText } from './selectors';

/** Crea la tarea y espera a volver a la lista con la tarea ya visible. */
export async function createTask(title: string, description = ''): Promise<void> {
  await byTestId('fab-add-task').click();
  await byTestId('input-title').setValue(title);
  if (description) await byTestId('input-description').setValue(description);
  await byTestId('btn-save').click();
  await byText(title).waitForDisplayed();
}

/** El id de la tarea sale de Date.now(); se deriva del resource-id del título visible en la lista. */
export async function taskId(title: string): Promise<string> {
  const resourceId = await byText(title).getAttribute('resource-id');
  return (resourceId ?? '').replace('task-title-', '');
}

export async function editTask(title: string, newTitle: string): Promise<void> {
  const id = await taskId(title);
  await byTestId(`task-edit-${id}`).click();
  await byTestId('input-title').setValue(newTitle);
  await byTestId('btn-save').click();
  await byText(newTitle).waitForDisplayed();
}

/** Abre el diálogo de eliminar y pulsa "Cancelar" o "Sí, eliminar". */
export async function deleteTask(title: string, confirm: boolean): Promise<void> {
  const id = await taskId(title);
  await byTestId(`task-delete-${id}`).click();
  const button = byTestId(confirm ? 'delete-confirm' : 'delete-cancel');
  await button.click();
  // El diálogo es un Modal (otra ventana): hasta que se cierra no se ve la lista.
  await button.waitForExist({ reverse: true });
}

const TITLES = 'android=new UiSelector().resourceIdMatches("task-title-.*")';

/** Títulos visibles en la lista, en orden de pantalla. */
export async function listedTitles(): Promise<string[]> {
  const elements = await driver.$$(TITLES);
  const titles: string[] = [];
  for (const el of elements) titles.push(await el.getText());
  return titles;
}

export type SortOption = 'newest' | 'oldest' | 'alphabetical';

/** Elige una opción y espera a que el menú (un Modal, otra ventana) se cierre y la lista vuelva a ser visible. */
export async function sortBy(option: SortOption): Promise<void> {
  await byTestId('btn-sort').click();
  await byTestId(`sort-option-${option}`).click();
  await byTestId(`sort-option-${option}`).waitForExist({ reverse: true });
  await byTestId('task-list').waitForDisplayed();
}
