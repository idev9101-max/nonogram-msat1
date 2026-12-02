# nonogram-solver-01 entry

A nonogram solver for make.fun's nonogram-solver-01: a bit-parallel line
solver with full probing and restart DFS, plus a CDCL fallback, compiled to
WebAssembly and driven through Node's built-in WASI runtime. Derived from
nonosolve (MIT) with a Kissat backend (MIT); see NOTICE.

main.ts loads the committed solver.wasm, preopens /input and /output, and the
solver answers every instance i001..i010 in one deterministic run, budgeting
work by node and conflict counts rather than the clock.
