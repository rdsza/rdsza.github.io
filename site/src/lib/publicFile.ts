import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * True when a file exists under /public at build time.
 *
 * Used to gate download buttons (CV, research statement, slides) so a missing
 * PDF hides its button instead of shipping a 404. Drop the file in and the
 * button appears on the next build — no code change.
 */
const PUBLIC_DIR = fileURLToPath(new URL('../../public/', import.meta.url));

export function publicFileExists(publicPath: string): boolean {
  if (!publicPath) return false;
  const rel = publicPath.replace(/^\/+/, '');
  return existsSync(PUBLIC_DIR + rel);
}
