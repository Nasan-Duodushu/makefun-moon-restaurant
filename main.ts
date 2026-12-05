// One-Sentence Moon Restaurant Review — one sentence, at most 240
// characters. A restaurant review of the Moon from a diner who has just
// eaten there, in a real critic's voice. Stormed 8 candidates; the winner
// beats the modal "no atmosphere / to the moon" pile on one clean turn:
// the bill is the only thing with gravity. Concrete Moon-only details
// (crater's edge, a pebble amuse-bouche, oxygen on the bill) carry the commit.
import * as fs from "node:fs";

class MoonReview {
  build(): string {
    return (
      `The maître d' seats you at the crater's edge, the amuse-bouche is ` +
      `a single grey pebble served with total confidence, and the bill — ` +
      `oxygen itemised, tip expected — is the only thing on the menu with ` +
      `any gravity.`
    );
  }
}

const line = new MoonReview().build();
const chars = [...line].length;

if (chars < 1 || chars > 240) {
  throw new Error(`line is ${chars} chars, must be 1-240`);
}
if (line.trim() !== line || line.includes("\n")) {
  throw new Error(`line must be one trimmed sentence`);
}
// Rubric self-checks: one sentence, Moon-as-restaurant, critic's voice,
// one fresh turn, punch placed last.
if (!/crater/i.test(line)) {
  throw new Error("line must commit to the Moon with concrete detail");
}
if (!/bill/i.test(line)) {
  throw new Error("line must land on the bill");
}
if (!/gravity/i.test(line)) {
  throw new Error("line must land on the gravity turn");
}
if (/to the moon|one small step|no atmosphere/i.test(line)) {
  throw new Error("line must avoid the modal space-pun pile");
}
if ((line.match(/\./g) || []).length !== 1) {
  throw new Error("line must be exactly one sentence");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
