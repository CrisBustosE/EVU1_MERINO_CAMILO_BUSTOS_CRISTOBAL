/**
 * Caso 2: mide frames de la lista con `dumpsys gfxinfo` (ver docs/evidencia/caso2-datos.md).
 * Uso: npx tsx perf/measure.ts <etiqueta> [repeticiones=7]
 * Por repetición: force-stop, abrir, esperar inactividad, gfxinfo reset, 10 ciclos de scroll, gfxinfo.
 * Crudo en logs/perf/<etiqueta>-rNN.txt; resumen (mediana y rango) por stdout y logs/perf/<etiqueta>-resumen.json.
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { APP_PACKAGE, UDID } from '../config';

const OUT = path.resolve(__dirname, '../logs/perf');
// Scroll fijo: 1080x2400. Dedo sube (contenido baja) y luego baja, 10 ciclos, 600 ms por gesto.
const X = 540, Y_TOP = 700, Y_BOTTOM = 1900, DURATION_MS = 600, CYCLES = 10;

const adb = (...args: string[]) =>
  execFileSync('adb', ['-s', UDID, ...args], { encoding: 'utf8', stdio: 'pipe', maxBuffer: 1 << 26 });
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const gfx = () => adb('shell', 'dumpsys', 'gfxinfo', APP_PACKAGE);
const totalFrames = (dump: string) => Number(/Total frames rendered: (\d+)/.exec(dump)?.[1] ?? NaN);

async function waitIdle(): Promise<number> {
  const t0 = Date.now();
  await sleep(4000);
  let last = -1, stable = 0;
  while (Date.now() - t0 < 60_000) {
    const n = totalFrames(gfx());
    stable = n === last ? stable + 1 : 0;
    if (stable >= 3) return Date.now() - t0;
    last = n;
    await sleep(1000);
  }
  throw new Error('la app no quedó inactiva en 60 s');
}

function parse(dump: string) {
  const num = (re: RegExp) => Number(re.exec(dump)?.[1] ?? NaN);
  const janky = /Janky frames: (\d+) \(([\d.]+)%\)/.exec(dump);
  return {
    total: num(/Total frames rendered: (\d+)/),
    janky: Number(janky?.[1] ?? NaN),
    jankyPct: Number(janky?.[2] ?? NaN),
    p50: num(/50th percentile: (\d+)ms/),
    p90: num(/90th percentile: (\d+)ms/),
    p95: num(/95th percentile: (\d+)ms/),
    p99: num(/99th percentile: (\d+)ms/),
  };
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b), m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

async function main() {
  const [label, repsArg] = process.argv.slice(2);
  if (!label) throw new Error('uso: tsx perf/measure.ts <etiqueta> [repeticiones]');
  const reps = Number(repsArg ?? 7);
  fs.mkdirSync(OUT, { recursive: true });
  adb('shell', 'input', 'keyevent', 'KEYCODE_WAKEUP');
  const swipes = Array.from({ length: CYCLES }, () =>
    `input swipe ${X} ${Y_BOTTOM} ${X} ${Y_TOP} ${DURATION_MS}; input swipe ${X} ${Y_TOP} ${X} ${Y_BOTTOM} ${DURATION_MS}`,
  ).join('; ');
  const rows: ReturnType<typeof parse>[] = [];
  for (let i = 1; i <= reps; i++) {
    adb('shell', 'am', 'force-stop', APP_PACKAGE);
    await sleep(1500);
    adb('shell', 'monkey', '-p', APP_PACKAGE, '-c', 'android.intent.category.LAUNCHER', '1');
    const idleMs = await waitIdle();
    adb('shell', 'dumpsys', 'gfxinfo', APP_PACKAGE, 'reset');
    const t0 = Date.now();
    adb('shell', swipes);
    const scrollMs = Date.now() - t0;
    const dump = gfx();
    fs.writeFileSync(path.join(OUT, `${label}-r${String(i).padStart(2, '0')}.txt`), dump);
    const row = parse(dump);
    rows.push(row);
    console.log(`r${i} idle=${idleMs}ms scroll=${scrollMs}ms`, JSON.stringify(row));
  }
  const keys = Object.keys(rows[0]) as (keyof (typeof rows)[0])[];
  const summary = Object.fromEntries(
    keys.map((k) => {
      const v = rows.map((r) => r[k]);
      return [k, { median: median(v), min: Math.min(...v), max: Math.max(...v) }];
    }),
  );
  fs.writeFileSync(path.join(OUT, `${label}-resumen.json`), JSON.stringify({ rows, summary }, null, 2));
  console.log(label, JSON.stringify(summary));
}

main();
