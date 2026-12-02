// nonogram-solver-01 entry: a WebAssembly build of a bit-parallel nonogram
// solver (line solving, full probing, restart DFS, CDCL fallback), driven
// through Node's WASI runtime. Everything runs from committed files only.
import { readFileSync } from 'node:fs';
import { WASI } from 'node:wasi';

const wasi = new WASI({
  version: 'preview1',
  args: ['solver'],
  env: {},
  preopens: { '/input': '/input', '/output': '/output' },
  returnOnExit: true,
});
const bytes = readFileSync(new URL('./solver.wasm', import.meta.url));
const mod = await WebAssembly.compile(bytes);
const inst = await WebAssembly.instantiate(mod, wasi.getImportObject());
wasi.start(inst);
