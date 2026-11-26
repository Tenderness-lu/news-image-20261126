// News-image entry for 26 November 2026. The finished front page lives in
// this repository as entry.png (JPEG bytes under that name, as the rules
// allow); this program copies it to the output directory. No network and
// no drawing at run time, so both runs write the same bytes.
// Run locally: MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL("./entry.png", import.meta.url), join(outDir, "entry.png"));
