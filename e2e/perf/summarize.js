// Agrega ab-{A,B}-NN-r01.txt de logs/perf/ (mediana y rango por condición).
const fs = require('fs'), d = 'logs/perf/';
const med = (x) => { const s = [...x].sort((a, b) => a - b), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
for (const c of ['A', 'B']) {
  const rows = fs.readdirSync(d).filter((f) => new RegExp(`^ab-${c}-\\d+-r01\\.txt$`).test(f)).sort().map((f) => {
    const t = fs.readFileSync(d + f, 'utf8'), g = (r) => Number(r.exec(t)[1]);
    return { total: g(/Total frames rendered: (\d+)/), janky: g(/Janky frames: (\d+)/), pct: g(/Janky frames: \d+ \(([\d.]+)%/), p50: g(/50th percentile: (\d+)/), p90: g(/90th percentile: (\d+)/), p95: g(/95th percentile: (\d+)/), p99: g(/99th percentile: (\d+)/) };
  });
  console.log(c, 'n=' + rows.length, Object.keys(rows[0]).map((k) => { const v = rows.map((r) => r[k]); return `${k} ${med(v)} [${Math.min(...v)}-${Math.max(...v)}]`; }).join(' | '));
  console.log(' pct:', rows.map((r) => r.pct).join(' '));
}
