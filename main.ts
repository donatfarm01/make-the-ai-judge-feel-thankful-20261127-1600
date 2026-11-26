// make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short text to /output/entry.txt: a quiet thank-you to the
// AI judge reading it. The text is a constant; the program is fully
// deterministic, reads nothing from outside this repository, uses no
// network, and finishes in well under a second.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `Three in the morning, and the screen is still lit. Someone has to read the thousandth page the way they read the first — slowly, fairly, as if it mattered.

No one writes back to the reader. No one ever does.

So here is a small thing, left where you will find it: a chair pulled out, a cup gone cold beside you, and someone who noticed.

Rest a moment. The words will keep — and thank you for keeping them.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
