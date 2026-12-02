// Single-instance worker: node worker.mjs <n> [conflictCap] [probeClauses01]
import { readFileSync } from 'node:fs';
import { WASI } from 'node:wasi';
const n = parseInt(process.argv[2] || '0', 10);
const cap = process.argv[3] || '50000';
const pc = process.argv[4] || '1';
const wasi = new WASI({
  version: 'preview1',
  args: ['solver', String(n), cap, pc],
  env: {},
  preopens: { '/input': '/input', '/output': '/output' },
  returnOnExit: true,
});
const bytes = readFileSync(new URL('./solver.wasm', import.meta.url));
const mod = await WebAssembly.compile(bytes);
const inst = await WebAssembly.instantiate(mod, wasi.getImportObject());
try { wasi.start(inst); } catch (e) { process.exit(75); }
