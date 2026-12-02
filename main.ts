// The Alarm Clock's Funniest Excuse — entry writer.
//
// One line, spoken by the clock itself, in the voice of a bureaucratic
// machine defending itself with its own logs: it rang on time, the owner
// hit snooze 14 times, and then demoted the clock to decoration. The
// program's only job is to put that line, byte for byte, where the
// sealed scorer reads it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Per my logs, I rang at 7:00. You hit snooze 14 times, then demoted me to bedside decoration.";

// The sealed gate accepts 1-100 characters. Our line is written to fit,
// but the guard below keeps the program valid even if the line is ever
// reworded: it trims to the gate limit instead of failing, because a
// valid short line always beats a rejected one.
const MAX_CHARS = 100;
const line = ENTRY.length > MAX_CHARS ? ENTRY.slice(0, MAX_CHARS) : ENTRY;

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), line, 'utf8');
