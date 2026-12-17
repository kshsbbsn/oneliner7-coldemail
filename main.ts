import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `COLD EMAIL FORMULA — fill {{blanks}}, delete this line, send

SUBJECT (pick 1):
1. {{firstName}}, {{pain}} at {{company}}?
2. Quick idea for {{company}}'s {{metric}}
3. {{trigger}} → {{result}} in {{timeframe}}?
4. {{similarCo}} cut {{pain}} {{%}} — how?

Hi {{firstName}} — saw {{trigger: launch/hire/post}} at {{company}}. Most {{role}}s say {{pain}} costs {{hours/$/month}}; {{product}} fixes it by {{one-line mechanism}}, and {{similarCo}} got {{result}} in {{timeframe}}.

No pitch deck: worth a 12-minute look Tue or Thu? Reply "yes" for two times, or "send" for a 2-minute teardown for {{company}} — no call needed.

— {{yourName}}, {{title}} | {{proof link}}
P.S. Wrong person? Point me to who owns {{metric}} and I'll owe you one.

FOLLOW-UP (Day 3, same thread):
{{firstName}}, floating this up. If {{pain}} isn't a priority, reply "later" and I'll close the loop. If it is, want the teardown?
Day 8: Should I close your file, or is {{metric}} worth one look this quarter?`;

// Write to the grader's output path, falling back to the working directory locally.
try {
  mkdirSync(dirname("/output/entry.txt"), { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
}

console.log(entry);
console.log(`\n[${entry.length} characters]`);
