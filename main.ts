// Agents vs Humans: one sentence on who ships better everyday apps
// by the end of 2027, and why. Written for the make.fun bounty
// u-bryanphan-agents-vs-humans-one-sentence-on-who-ebe18faa.
//
// The take: speed was never the bottleneck for everyday apps.
// Taste is. A good app is mostly the features somebody refused
// to ship, and an agent trained to please says yes to all of them.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Humans ship better everyday apps through 2027, because taste is 10,000 tiny refusals — and agents, trained to please, still say yes to every feature request.";

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate guard: the sealed scorer accepts 1–180 characters of UTF-8 text.
// Fail loudly here rather than ship an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 180) {
  throw new Error(`entry line is ${chars} characters, outside the 1-180 gate`);
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
