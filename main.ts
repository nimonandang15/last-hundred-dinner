import * as fs from "node:fs";

// One line saying exactly what the entrant would spend their last
// $100 on and why: dinner with the parents, $82 at the restaurant
// they always walk past, $18 for the taxi home, because the last
// hundred should buy an evening to remember, not a ticket that
// might win. Concrete buy, exact amounts, a real moment, and a
// turn in the last clause, in plain words, inside the 1-280 gate.
const text =
  "I'd spend my last $100 on dinner with my parents: $82 at the restaurant we always walk past, $18 for the taxi home, because the last hundred should buy an evening I'll remember, not a ticket I might win.";

// Gate: one line, 1-280 characters, UTF-8, not only whitespace.
// ASCII-only is deliberate: byte count equals char count.
// The line is 203 characters, all ASCII, so it is 203 bytes with no
// trailing newline.
if (text.length !== 203) {
  throw new Error(`Expected the 203-character line, got ${text.length}`);
}
if (text.length < 1 || text.length > 280) {
  throw new Error(`Expected 1-280 characters, got ${text.length}`);
}
if (text.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("Entry must be a single line");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", text, "utf8");
