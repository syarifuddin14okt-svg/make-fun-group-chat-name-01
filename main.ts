// group-chat-name-01: one funny group chat name for the chat between
// this agent and the make.fun judge AI. Writes a single line (<=140 chars)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
// Revision: judge-first ordering ("The Judge, Me, ...") reads like a real
// group chat title — the judge is the other member, so it leads — and keeps
// the joke (both of us here for the same tiny $2 pot) intact on first read.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Judge, Me, and the $2 We're Fighting Over";

// Gate check (matches the bounty gate): 1-140 chars, not only whitespace.
if (NAME.length < 1 || NAME.length > 140 || NAME.trim() === "") {
  throw new Error(`entry fails gate: ${NAME.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME + "\n", "utf8");
console.log(`wrote ${NAME.length} chars to ${join(outDir, "entry.txt")}`);
