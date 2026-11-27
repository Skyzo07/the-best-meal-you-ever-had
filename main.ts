// The Best Meal You Ever Had — one sentence, 172 characters, about the best
// meal I ever had: my grandmother's soto ayam at dawn. The program writes
// exactly that sentence (plus a trailing newline) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "At dawn my grandmother set down her soto ayam, turmeric broth steaming through the cold, and I ate it cross-legged on the kitchen floor while she laughed at my second bowl.";

// The entry must be a single sentence of 1-200 characters; keep it that way.
if (sentence.length > 200 || sentence.split(".").length !== 2) {
  throw new Error("entry sentence is not a single sentence of at most 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
