// The Honest Excuse: one line a person gives their boss for missing a
// deadline, written to /output/entry.txt, identical bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "Sorry it's late: I spent two days sending Finance three polite reminders for the last number, then noticed it was in the subject line of the email I kept replying to.";

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, excuse, "utf8");
