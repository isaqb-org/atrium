// Copies the snapshot's assets (logos, images, files) into public/assets/, so Markdown links
// like /assets/images/… resolve. public/assets/ is git-ignored: the snapshot is private.
import { cpSync, existsSync, rmSync } from 'node:fs';
import path from 'node:path';
import { CONTENT_DIR, PROJECT_DIR, assertContentDir } from '../src/lib/content-dir.mjs';

assertContentDir();
const from = path.join(CONTENT_DIR, 'assets');
const to = path.join(PROJECT_DIR, 'public', 'assets');
if (existsSync(to)) rmSync(to, { recursive: true });
cpSync(from, to, { recursive: true, dereference: true });
console.log(`assets: ${from} → public/assets/`);
