#!/bin/bash
find node_modules -type d -name "ts-node" | while read dir; do
  if [ -f "$dir/esm/transpile-only.mjs" ]; then
    cat > "$dir/esm/transpile-only.mjs" << 'PATCH'
import {fileURLToPath} from 'url'
import {createRequire} from 'module'
const require = createRequire(fileURLToPath(import.meta.url))

/** @type {import('../dist/esm')} */
const esm = require('../dist/esm')
const hooks = esm.registerAndCreateEsmHooks({transpileOnly: true})

export function resolve(specifier, context, nextResolve) {
  if (hooks.resolve) {
    const result = hooks.resolve(specifier, context, nextResolve)
    if (result && typeof result.then === 'function') {
      return result.then(r => ({ ...r, shortCircuit: true }))
    }
    return { ...result, shortCircuit: true }
  }
  return nextResolve(specifier, context)
}

export const load = hooks.load
export const getFormat = hooks.getFormat
export const transformSource = hooks.transformSource
PATCH
    echo "Patched: $dir/esm/transpile-only.mjs"
  fi
done
