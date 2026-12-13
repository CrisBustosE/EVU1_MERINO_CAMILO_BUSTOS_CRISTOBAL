// Temporal, NO se fusiona: lee TaskItem.tsx, inyecta contadores (montajes, onTextLayout, setState de medición) y lo escribe a stdout.
const src = require('fs').readFileSync(process.argv[2], 'utf8').replace(/\r\n/g, '\n');
const head = `
const __c = { mount: 0, layout: 0, set: 0 };
let __t: ReturnType<typeof setTimeout> | undefined;
function __bump(k: 'mount' | 'layout' | 'set') {
  __c[k]++;
  if (__t) clearTimeout(__t);
  __t = setTimeout(() => console.log('PERFCOUNT ' + JSON.stringify(__c)), 1500);
}
`;
let out = src
  .replace(/(\nexport default function TaskItem\([^\n]*\{\n)/, `${head}$1  React.useEffect(() => { __bump('mount'); }, []);\n`)
  .replace(/\(e: TextLayoutEvent\) => \{\n/g, (m) => `${m}      __bump('layout');\n`)
  .replace(/^(\s*)(set(?:TitleTruncated|DescTruncated|MeasuredTitle|MeasuredDesc)\(.*\);)$/gm, "$1__bump('set'); $2");
process.stdout.write(out);
