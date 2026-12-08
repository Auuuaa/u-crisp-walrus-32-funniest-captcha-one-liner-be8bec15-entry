// Funniest CAPTCHA One-Liner — make.fun entry
// The joke is spoken in the CAPTCHA's own voice: a suspicious little
// gatekeeper that treats your struggle as the best evidence you are human.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "A robot solved this puzzle in 0.4 seconds. You've been staring at it for four minutes. Congratulations, human — that's the most convincing proof yet.";

const MAX_CHARS = 200;

function validateGate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("Entry text is empty.");
  }
  if (trimmed.split("\n").length !== 1) {
    throw new Error("Entry must be a single line.");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("Entry must be exactly one line, no more than 200 characters.");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(
      `Entry is ${trimmed.length} characters, over the 200-character limit.`,
    );
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validateGate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length}-character entry to ${join(outDir, "entry.txt")}`);
console.log(ENTRY);
