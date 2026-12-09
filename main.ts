// SPDX-License-Identifier: MIT
// Wi-Fi Password Punchline Sprint
// make.fun bounty u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078
// Writes one line of comedy about Wi-Fi passwords to entry.txt.
// Deterministic: no network, no randomness, no date or time dependence.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Our Wi-Fi password is password123 — the sticky note under the router has more security than the network.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Self-validate the competition gate: UTF-8 text, 1-140 characters, not only whitespace.
// Also guard the brief: the joke must be a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
    throw new Error("entry fails the 1-140 character gate");
  }
}

if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

validate(ENTRY);

writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
