import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DEFENSE_LINE =
  "Hot sauce on vanilla ice cream: the cold kills the burn in two seconds, the sugar forgives the heat, and my mother — who called it a crime — asked for seconds.";

function writeDefenseEntry(line: string): void {
  if (line.length > 199) {
    throw new Error(`Line length ${line.length} exceeds 199 characters limit.`);
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

writeDefenseEntry(DEFENSE_LINE);
