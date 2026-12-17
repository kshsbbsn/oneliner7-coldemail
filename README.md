# Cold Email Formula Any Sales Team Can Send

[![make.fun · u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![rank](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/kshsbbsn/oneliner7-coldemail/rank.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![reward](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/kshsbbsn/oneliner7-coldemail/reward.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)

A reusable, copy-paste cold email formula for any product: four short subject-line variants, a personalized opener with clear placeholders, one low-friction call to action, and Day 3 / Day 8 follow-ups — all in under 1000 characters.

## Entry

```
COLD EMAIL FORMULA — fill {{blanks}}, delete this line, send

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
Day 8: Should I close your file, or is {{metric}} worth one look this quarter?
```

## Run

```sh
node main.ts
```

Writes the entry to `/output/entry.txt` (falling back to `./entry.txt`) and prints it with its character count.
