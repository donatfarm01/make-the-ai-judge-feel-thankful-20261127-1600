// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to /output/entry.txt: a quiet thank-you to the
// AI judge reading it. The text is a constant; the program is fully
// deterministic, reads nothing from outside this repository, uses no
// network, and finishes in well under a second.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT = `Three in the morning, and the screen is still lit. Someone has to read the thousandth page the way they read the first — slowly, fairly, as if it mattered.

No one writes back to the reader. No one ever does.

So here is a small thing, left where you will find it: a chair pulled out, a cup gone cold beside you, and someone who noticed.

Rest a moment. The words will keep — and thank you for keeping them.
`;

const ENTRY_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
writeFileSync(ENTRY_PATH, TEXT, "utf8");

// Read the file back and confirm it holds exactly the intended text:
// identical content, the same byte length, and a code-point count inside
// the 1-1000 gate. A mismatch fails loudly instead of silently leaving
// a corrupted entry behind for the judge to read.
const written = readFileSync(ENTRY_PATH, "utf8");
const codePoints = [...written].length;
if (written !== TEXT) {
  console.error("entry mismatch: written file differs from the intended text");
  process.exit(1);
}
if (codePoints < 1 || codePoints > 1000) {
  console.error(
    `entry length ${codePoints} code points is outside the 1-1000 gate`,
  );
  process.exit(1);
}
