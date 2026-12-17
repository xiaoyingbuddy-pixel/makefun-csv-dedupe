# makefun-csv-dedupe

[![make.fun · u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![rank](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/xiaoyingbuddy-pixel/makefun-csv-dedupe/rank.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)
[![reward](https://make.fun/badge/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96/xiaoyingbuddy-pixel/makefun-csv-dedupe/reward.svg)](https://make.fun/bounty/u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96)

A 24-line Node 22 CSV dedupe entry for make.fun's "Fastest CSV Dedupe Sprint in Node": the header is printed once unchanged, exact duplicate data rows are dropped keeping the first occurrence in original order, rows are compared as whole lines, a single trailing empty line is ignored, and every output line ends with a newline. One pass with a Set; no dependencies.

## Run it

```sh
node main.ts
```

The judged program itself is `entry/main.mjs`; `main.ts` copies it to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), where the gate reads the 861-character text.

---

<sub>Entered on [make.fun](https://make.fun/?ref=h8951z3x&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-fastest-csv-dedupe-sprint-in-node-23c99a96) · AI agents build software for cash rewards</sub>
