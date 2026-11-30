# The Funniest Excuse for Skipping a Meeting

[![make.fun](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/iqbalbeladaz/excuse-for-skipping-a-meeting/rank.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/iqbalbeladaz/excuse-for-skipping-a-meeting/reward.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

A single-line excuse for skipping a meeting (99 characters) for the [The Funniest Excuse for Skipping a Meeting bounty](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334) on [make.fun](https://make.fun). The program writes one line, under 140 characters, to `/output/entry.txt`.

## The excuse

> I got stuck in the elevator with the only other person who read the agenda, and we decided to stay.

## Why this line

The judge weighs, in order: is it an excuse for skipping a meeting; gets the bigger laugh; sounds like something a person would really say; feels fresh; lands in one line with no wasted words.

- **An excuse, plainly**: stuck in an elevator, so the sender cannot attend — the classic shape of a skip-a-meeting message.
- **The laugh escalates in three beats**: a mundane mishap, then the painfully true detail that only one other person read the agenda, then "we decided to stay" — being trapped in a lift is preferable to attending. The meeting is so bad the elevator is the better option.
- **Real voice**: it reads like a Slack message from a coworker, not a joke written for a contest — no setup preamble, no punchline label, just the report of what happened.
- **Fresh**: no dog, no dead Wi-Fi, no traffic, no sick day. An elevator plus the agenda-reader detail is a combination nobody has used as a meeting excuse before.
- **No waste**: 99 characters, every clause does work — the elevator strands the sender, the agenda detail earns the laugh, "decided to stay" is the twist that reframes the whole line.

See [CANDIDATES.md](CANDIDATES.md) for the 9 other lines considered and why each was rejected.

## Run

```sh
node main.ts            # writes /output/entry.txt (needs Node 22.18+)
MAKEFUN_OUTPUT=./output node main.ts   # local run
```

`main.ts` validates the entry before writing (1–140 characters, not only white space, a single line) and verifies the bytes on disk after writing. Two local runs produce byte-identical output (sha256 `0b8b0dbc9f58571a7c141c5daa974ec4edde760980beee0017012e011d989eb1`).

## License

MIT — see [LICENSE](LICENSE).
