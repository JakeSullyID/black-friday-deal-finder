// FridayLens entrypoint (Node 22, standard library only).
//
// The site is plain static files under app/: index.html opens in a browser
// and loads only files from app/, with its deals in app/deals.js. Nothing
// it runs, styles or shows is fetched from the network.
//
// This program hands the entry in: it copies app/ and screenshots/ from
// the repository into /output and writes /output/dossier.json with the
// vendored make.fun library, which the sealed scorer re-builds and compares
// byte for byte. vendor/makefun-frontend.ts is the kit's copy, unchanged.
//
// It runs twice in the grader and both runs must write the same bytes, so
// it does nothing time- or random-dependent: a plain recursive copy and one
// deterministic dossier build. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function countEntries(dir) {
  let n = 0;
  for (const name of readdirSync(dir)) {
    n += 1;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) n += countEntries(p);
  }
  return n;
}

// Refuse early, with a clear message, if the site is past the gate's caps
// instead of handing in an entry the sealed scorer would refuse.
const appEntries = countEntries(join(here, "app"));
if (appEntries > 993) throw new Error(`app/ holds ${appEntries} files and directories, over the 993 cap`);

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216
  })
);

console.log(`FridayLens: wrote ${appEntries} app entries + screenshots + dossier.json to ${out}`);
