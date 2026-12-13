import { config as base } from '../wdio.conf';

// Misma configuración que las specs, pero solo las de perf y SIN reset de datos al abrir/cerrar la sesión.
export const config: typeof base = {
  ...base,
  specs: ['./seed.e2e.ts'],
  outputDir: '../logs',
  mochaOpts: { ...base.mochaOpts, timeout: 1_800_000 },
  capabilities: [{ ...base.capabilities[0], 'appium:noReset': true }],
};
