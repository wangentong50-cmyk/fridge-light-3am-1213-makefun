import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Fridge-light testimony needs four beats in one line: the labelled
// leftover, the whispered excuse, who gets blamed, and the last-clause turn.
const leftover = "his sister's labelled lasagne";
const excuse = "stopping it going bad";
const entry =
  `I lit ${leftover} at 3 a.m. while he whispered '${excuse}' — ` +
  "at breakfast he'll blame the dog, dead since March.";

// Structural check: light speaks first, 3 a.m. is named, the blame lands
// on the dog, and the dead-since-March turn closes the line.
if (!entry.startsWith("I lit ")) throw new Error("gate: fridge light must speak");
if (!entry.includes("3 a.m.") || !entry.includes("blame the dog"))
  throw new Error("gate: time or breakfast blame missing");
if (!entry.endsWith("dead since March.")) throw new Error("gate: final turn missing");
// Gate: one line, 1-160 characters.
if (entry.length < 1 || entry.length > 160 || entry.includes("\n"))
  throw new Error(`gate: ${entry.length} chars outside 1-160 or multiline`);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644); // umask would otherwise strip it to 640
console.log(`wrote ${entry.length} chars to ${out}`);
