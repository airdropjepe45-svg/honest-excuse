// The Honest Excuse: one line a person gives their boss for missing a
// deadline, written to /output/entry.txt, identical bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry it's late: the report was finished except one number, so I sent Finance three polite reminders over two days, then saw it in the subject line of all three.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, excuse, "utf8");
