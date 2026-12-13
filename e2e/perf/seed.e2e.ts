import { resetApp } from '../helpers/app';
import { createTask } from '../helpers/tasks';
import { seedTasks } from './data';

// Parte de estado limpio (resetApp) y siembra por la UI con createTask, igual que las specs.
// Después NO hay pm clear: los datos deben persistir para las mediciones. PERF_COUNT = cantidad (50 por defecto).
describe('Siembra caso 2', () => {
  it('crea las tareas', async () => {
    await resetApp();
    for (const t of seedTasks(Number(process.env.PERF_COUNT ?? 50))) await createTask(t.title, t.description);
  });
});
