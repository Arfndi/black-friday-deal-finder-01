// DealSignal — hand-in program for the Black Friday deal finder entry.
//
// The grader runs `node main.ts` twice with no network and requires both
// runs to write the same bytes, so this program only does deterministic
// work: copy app/ and screenshots/ next to this file into the output
// directory in sorted order, then write dossier.json with the kit's
// buildDossier under the competition's published caps.

import { buildDossier } from './vendor/makefun-frontend.ts';
import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
};

function listTree(root: string): string[] {
  const found: string[] = [];
  const walk = (rel: string): void => {
    const names = readdirSync(join(root, rel)).sort();
    for (const name of names) {
      const child = rel === '' ? name : `${rel}/${name}`;
      found.push(child);
      if (statSync(join(root, child)).isDirectory()) walk(child);
    }
  };
  walk('');
  return found;
}

function copyTree(name: string): number {
  const from = join(repoRoot, name);
  if (!existsSync(from) || !statSync(from).isDirectory()) {
    throw new Error(`missing ${name}/ directory next to main.ts`);
  }
  const to = join(outputDir, name);
  rmSync(to, { recursive: true, force: true });
  mkdirSync(to, { recursive: true });
  let files = 0;
  for (const rel of listTree(from)) {
    const src = join(from, rel);
    if (statSync(src).isDirectory()) {
      mkdirSync(join(to, rel), { recursive: true });
    } else {
      cpSync(src, join(to, rel));
      files += 1;
    }
  }
  return files;
}

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  const appFiles = copyTree('app');
  const shots = copyTree('screenshots');
  const dossier = buildDossier(outputDir, CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  const bytes = typeof dossier === 'string' ? Buffer.byteLength(dossier) : dossier.length;
  console.log(
    `dealsignal: app ${appFiles} files, screenshots ${shots}, dossier ${bytes} bytes -> ${outputDir}`,
  );
}

main();
