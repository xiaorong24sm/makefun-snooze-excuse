// A Sock Coffin and Nine Minutes of Mourning
//
// One-line excuse for hitting snooze, built in three beats:
//   1. A toddler takes charge at a precise minute and stages a
//      solemn ceremony for the alarm clock.
//   2. The ceremony is absurdly small: a single sock serves as
//      the coffin, which makes the ritual both cute and binding.
//   3. The narrator honors the mourning period to a second exact
//      minute, so the delay reads as duty rather than laziness.
//
// The sentence is assembled from parts below rather than stored
// whole, then audited against the bounty gate before writing:
// exactly one line, 1-120 characters, no surrounding whitespace,
// and English only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Beat one: the toddler and the ceremony, pinned to 7:02.
const opening = "My toddler held a funeral for my alarm at 7:02";

// Beat two: the single sock that turns play into a real burial.
const burial = ", buried it in one sock,";

// Beat three: the mourning obligation, ending at 7:11 sharp.
// Nine minutes is the price of respecting the ceremony.
const mourning = " so I observed mourning until 7:11.";

function assembleExcuse(): string {
  return opening + burial + mourning;
}

// The two clock times in the line must agree with the title:
// mourning runs from the funeral minute to the rising minute,
// and that gap is the nine minutes the excuse costs. Checking
// it here keeps the joke's arithmetic honest if a time is edited.
function mourningMinutes(line: string): number {
  const times = [...line.matchAll(/(\d{1,2}):(\d{2})/g)].map(
    (match) => Number(match[1]) * 60 + Number(match[2]),
  );
  if (times.length !== 2) {
    throw new Error(`expected two clock times, found ${times.length}`);
  }
  const gap = times[1] - times[0];
  if (gap !== 9) {
    throw new Error(`mourning must last nine minutes, got ${gap}`);
  }
  return gap;
}

function audit(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(
      `entry must be 1-120 characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not have leading or trailing space");
  }
  // English only: reject CJK ideographs and related ranges.
  const cjk = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;
  if (cjk.test(line)) {
    throw new Error("entry must be English only");
  }
}

function main(): void {
  const line = assembleExcuse();
  audit(line);
  const minutes = mourningMinutes(line);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, line + "\n", "utf8");

  console.log(`wrote ${outputPath}`);
  console.log(`characters: ${line.length}`);
  console.log(`mourning minutes: ${minutes}`);
  console.log(line);
}

main();
