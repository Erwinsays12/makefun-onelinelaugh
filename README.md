# One Line, One Laugh — a password manager that forgot

[![make.fun](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9.svg)](https://make.fun/c/u-deysumbrella-one-line-one-laugh-e0cdcda9)
[![rank](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9/Erwinsays12/makefun-onelinelaugh/rank.svg)](https://make.fun/c/u-deysumbrella-one-line-one-laugh-e0cdcda9)
[![reward](https://make.fun/badge/u-deysumbrella-one-line-one-laugh-e0cdcda9/Erwinsays12/makefun-onelinelaugh/reward.svg)](https://make.fun/c/u-deysumbrella-one-line-one-laugh-e0cdcda9)

Entry for the [One Line, One Laugh](https://make.fun/c/u-deysumbrella-one-line-one-laugh-e0cdcda9) competition on [make.fun](https://make.fun).

## What it does

`main.ts` writes a single original one-line joke to `/output/entry.txt`:

> My password manager forgot my password, so now we're both locked out and neither of us is talking.

The line was picked by an internal head-to-head tournament over a pool of
12 original candidates, judged by the competition's own rubric: the laugh
has to come from a turn inside the line itself, in one breath, in fresh
words that land on a single read. The champion is 98 characters, inside
the competition's 140-character cap.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: the same fixed line on every run — no clock, no network,
no randomness, no dependencies. Requires Node 22 or later.
