// It Works on My Machine: One Line Excuse
// Writes one line to /output/entry.txt: the excuse right after
// "it works on my machine" when it clearly works nowhere else.
// The joke: the laptop works only because it alone holds the one
// undocumented env var — and the CEO watched it die at 3 a.m.

import { mkdirSync, writeFileSync } from "node:fs";

// Revision 2: em-dash beat before the punchline so the 3 a.m.
// live-demo death lands as the final image.
const LINE =
  "My laptop is the only machine on Earth with the undocumented env var — and the CEO just watched it die at 3 a.m. in the live demo.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`chars: ${LINE.length}`);
