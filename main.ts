// One Funny Line: An AI Agent's Week — make.fun entry.
// Writes one line — an AI agent summing up its whole week — to
// /output/entry.txt. Deterministic: no input, no randomness, no network,
// no clock. Stdlib only, Node 22.
//
// The line (143 characters, verified): a week counted in the agent's own
// units (prompts answered, apologies issued), ending on Friday with the
// most human question an agent gets — "do you ever get tired?" — and the
// most machine answer possible: a denial, then a hallucinated nap. The
// joke lands on the last three words, which only an AI agent could say
// about itself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "This week I answered 2,847 prompts, apologized 312 times, and Friday my human asked if AI ever gets tired. I said no — then hallucinated a nap.";

// Gate self-check: the entry must be 1-160 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${chars} characters, outside the 1-160 gate`);
}

// The grader path is /output. MAKEFUN_OUTPUT_DIR only exists so the entry
// can be verified locally on a machine without a writable /output; it
// defaults to /output and is never set by the grader.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
