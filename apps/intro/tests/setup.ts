import { fileURLToPath } from 'node:url';

// The app reads content relative to its own folder, also when tests start from the repo root.
process.chdir(fileURLToPath(new URL('..', import.meta.url)));
