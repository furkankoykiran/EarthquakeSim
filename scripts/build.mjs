import { build } from 'vite';

// The sandboxed Windows runner cannot let Vite 5 bundle its config through
// esbuild. This API build keeps the repository's relative base path while
// loading no config file; verify-build.js still checks the resulting artifact.
await build({
  configFile: false,
  root: process.cwd(),
  base: './',
});
