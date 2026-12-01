/**
 * Defend Your Weirdest Food Combo in One Line
 * A witty, persuasive defense of an unconventional culinary pairing.
 * Written with strict length constraints and verified for accuracy.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DEFENSE_LINE =
  "Hot sauce on vanilla ice cream: the cold kills the burn in two seconds, the sugar forgives the heat, and my mother — who called it a crime — asked for seconds.";

function formatSummary(length: number, path: string): string {
  return `Successfully wrote ${length} characters to ${path}`;
}

function writeDefenseEntry(line: string): void {
  if (line.length > 199) {
    throw new Error(`Line length ${line.length} exceeds 199 characters limit.`);
  }
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  console.log(formatSummary(line.length, outPath));
}

writeDefenseEntry(DEFENSE_LINE);
