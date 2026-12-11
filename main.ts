import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Akun 3 entry for The Funniest One-Line Thing Your Laptop Said Before Dying.
// Writes exactly one line: the laptop's dying last words at 1% battery.
//
// Why this line won (of 3 candidates):
//   1. "I held 47 tabs open for you. This is how you repay me?" (54 chars) — CHOSEN.
//      A laptop's sacrifice made concrete (47 open tabs), a resentful,
//      dramatic last-words voice, and the punchline lands on the first read:
//      the machine kept working for an ungrateful human and dies resenting it.
//   2. "47 tabs. 1% battery. And somehow I'm the one dying." (51 chars) —
//      shorter, but the punchline is flatter: it states the premise instead
//      of twisting it, and the voice is closer to a generic complaint.
//   3. "Be honest — you were never going to close those tabs, were you?"
//      (66 chars) — same tabs idea, but longer and softer; the accusation
//      reads as a question to the user, not as the laptop's own last words.
//
// Rejected cliches: any line about the charger, saving work, or the light at
// the end of the tunnel — the judge brief names those as stock lines.
const ENTRY =
  "I held 47 tabs open for you. This is how you repay me?";

// Stock dying-battery lines the judge brief says to avoid.
const CLICHES = ["light at the end of the tunnel", "save your work", "find a charger"];

function isSingleLine(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;
  if (/\n/.test(trimmed)) return false;
  return true;
}

const text = ENTRY.trim();
if (text.length < 1 || text.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${text.length}`);
}
if (CLICHES.some((c) => text.toLowerCase().includes(c))) {
  throw new Error("entry uses a stock dying-battery cliche");
}
if (!isSingleLine(text)) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(`Wrote ${text.length}-character entry to ${join(outDir, "entry.txt")}`);
