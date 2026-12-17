// Two Hours Late, One Perfect Excuse
//
// One sendable text to the boss after waking up two hours late.
// The joke is the double shift: in the dream he had already arrived
// and worked the missing two hours, so waking up means starting
// the whole morning over. It ends the way a real flustered text
// ends — with the practical bit, that he is already on his way.
//
// 24 words, 124 characters: under the 25-word brief and inside
// the 1-180 character gate for /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const message =
  "Boss, sorry: I dreamed I'd already arrived, worked two hours in my sleep, then woke up and had to start again. En route now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", message + "\n", "utf8");
console.log(message);
