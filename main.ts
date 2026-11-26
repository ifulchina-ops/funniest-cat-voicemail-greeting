// Biscuit's voicemail — the funniest voicemail greeting a cat would record:
// one line, 112 characters, inside the event's 1-120 character gate.
// Biscuit is starving at 4 a.m., your glass is already on the floor, and
// the caller is told to meow after the beep — then feed him. Two jokes
// only a cat could tell, in the cat's own demanding voice, with the punch
// landing before the caller hangs up.
//
// The program writes that single line to /output/entry.txt. Nothing else:
// the judge reads two greetings at a time and keeps the funnier one.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Hi, it's Biscuit. It's 4 a.m., I'm starving, and your glass is on the floor. Meow after the beep — then feed me.";

function main(): void {
  // The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
  // not only white space, a single line. Fail loudly here rather than
  // shipping an entry the sealed scorer would mark invalid.
  if (ENTRY.length < 1 || ENTRY.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${ENTRY.length}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
}

main();
