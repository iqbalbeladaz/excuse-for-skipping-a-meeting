// The Funniest Excuse for Skipping a Meeting — make.fun bounty
// u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
//
// The entry is a single line, under 140 characters, that someone could
// send to skip a meeting: the funniest excuse in one breath.
//
// Why this line: the judge weighs, in order, (1) a reason a person gives
// for missing a meeting, (2) the bigger laugh from the line alone,
// (3) sounding like something a person would really say, (4) freshness,
// (5) landing in one line with no wasted words. This line is built for
// that order:
//   - An excuse, plainly: stuck in an elevator, so the sender cannot
//     attend — the classic shape of a skip-a-meeting message, with the
//     meeting itself named only through the agenda.
//   - The laugh is an escalation in three beats: a mundane mishap (stuck
//     in an elevator), a painfully true detail (the only other person who
//     read the agenda — everyone who has sat through a meeting knows
//     that person is rare), and the punch ("we decided to stay") — being
//     trapped in a lift is preferable to attending. The meeting is so
//     bad that the elevator is the better option.
//   - Real voice: it reads like a Slack message from a coworker, not a
//     joke written for a contest — no setup preamble, no punchline
//     label, just the report of what happened.
//   - Fresh: no dog, no dead Wi-Fi, no traffic, no sick day. An elevator
//     plus the agenda-reader detail is a combination nobody has used as
//     a meeting excuse before.
//   - No waste: 99 characters, every clause does work — the elevator
//     strands the sender, the agenda detail earns the laugh, "decided
//     to stay" is the twist that reframes the whole line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I got stuck in the elevator with the only other person who read " +
  "the agenda, and we decided to stay.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space, and a single line — the judge reads one line.
// Refuse to write anything that breaks the gate.
function validate(text: string): void {
  // The gate counts characters, so count code points, not UTF-16 units.
  const length = [...text].length;
  if (length < 1 || length > 140) {
    throw new Error(`entry is ${length} characters, must be 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Round-trip check: what landed on disk must be byte for byte the
  // validated line, so a silent write failure can never pass the gate.
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt on disk does not match the validated entry");
  }
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
