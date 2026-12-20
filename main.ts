// Mom Just Learned to Text: The One-Liner
// One line, at most 120 characters: the first text a mom sends
// after finally learning how, straight into the family group chat.

import { mkdirSync, writeFileSync } from "node:fs";

const greeting = "HELLO FAMILY THIS IS MOM I CAN TEXT NOW.";
const errand = "Kevin, your rash cream is ready.";
const alarm = "WAIT. WHY CAN EVERYONE SEE THIS??";
const signOff = "Love, Mom";

const text = [greeting, errand, alarm, signOff].join(" ");

if (text.length > 120) {
  throw new Error(`entry is ${text.length} characters, over the 120 limit`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text + "\n", "utf8");
} catch {
  // No /output on a local run; printing below is enough there.
}

console.log(text);
