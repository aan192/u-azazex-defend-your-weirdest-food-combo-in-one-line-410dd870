// Defend Your Weirdest Food Combo in One Line: writes the winning food-combo
// defense recorded in PREP_NOTES.md verbatim to /output/entry.txt in a single
// line, with robust path handling and length safety.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const defense =
  "Hot sauce on vanilla ice cream: the cold kills the burn in two seconds, the sugar forgives the heat, and my mother — who called it a crime — asked for seconds.";

if (defense.length > 199) {
  throw new Error(`Defense exceeds 199 characters: ${defense.length}`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), defense, "utf8");
