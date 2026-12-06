// Advisories that scripts/audit-ci.mjs tolerates on purpose: GHSA id → the
// only package it may hit and why. The script checks every entry on each run.
//
// Two kinds of exception:
// - Without `patchOutOfReach`: it holds only while the advisory has no patched
//   version anywhere (the GitHub Advisory Database or, failing that, the npm
//   registry). As soon as one exists the build turns red until the lockfile
//   picks it up and the entry goes.
// - With `patchOutOfReach: true`: the advisory does have a patched version, but
//   it lives in a major that no dependent in package-lock.json accepts (every
//   range they declare caps the major below it), so no install can reach it.
//   The script reads those ranges from the lockfile; as soon as one dependent
//   accepts the patched major, the build turns red until the lockfile picks it
//   up and the entry goes.
export const ALLOWED = new Map([
  [
    'GHSA-c6wh-w8c3-cv3g',
    {
      package: 'glob',
      patchOutOfReach: true,
      reason:
        'glob solo está corregido desde la 14.0.6, y sus cinco dependientes ' +
        'del lockfile (@jest/reporters, jest-config y jest-runtime de Jest ' +
        '29, test-exclude de babel-plugin-istanbul y rimraf de la caché de ' +
        'ESLint 8) piden ^7, así que ninguna instalación puede llegar a la 14 ' +
        '(rimraf 3 y test-exclude 6 usan la API de callbacks que glob quitó ' +
        'en la 9). El fallo es que un patrón ignore absoluto no ignora nada ' +
        'si root o cwd llevan llaves, y de ellos solo test-exclude pasa ' +
        'ignore, en una función que Jest no llama. Se usa en los tests y en ' +
        'el lint, y no forma parte del bundle de la app.',
    },
  ],
]);
