// DealLedger — hand-in program for black-friday-deal-finder-01.
//
// The site itself is the static app/ folder (plain files, ES modules,
// no build step, nothing loaded over the network). This program's
// whole job is delivery: copy app/ and screenshots/ into the output
// directory and write dossier.json there with the kit's vendored
// library, byte for byte the way the scorer rebuilds it. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'),
    { recursive: true });
}

// The caps are the scorer's own (kit gate.json): at most 4 screenshots
// of 256 KiB, at most 993 app files and 16 MiB of app, dossier text
// capped at 160 KiB before the judge's view is taken from it.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
