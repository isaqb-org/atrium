// Where the private isaqb.org snapshot lives (forgejo.isaqb.org/atrium/isaqb-org-site-content-for-migration, atrium#13).
// Never commit its content to this public repo: it holds trainer names, contact data and third-party logos.
import { existsSync } from 'node:fs';
import path from 'node:path';

// npm scripts and the Dockerfile run from the project folder; bundled chunks move, so do not use import.meta.url.
export const PROJECT_DIR = process.cwd();
export const CONTENT_DIR = path.resolve(PROJECT_DIR, process.env.CONTENT_DIR ?? '../../../sandbox/existing-site-2612');

export function assertContentDir() {
  if (!existsSync(path.join(CONTENT_DIR, 'content', 'pages', 'index.md'))) {
    throw new Error(
      `No isaqb.org snapshot at ${CONTENT_DIR}.\n` +
        'Run `make content` (clones the private repo into ../../../sandbox/existing-site-2612) or set CONTENT_DIR.',
    );
  }
}
