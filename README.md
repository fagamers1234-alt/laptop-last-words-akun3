# The Funniest One-Line Thing Your Laptop Said Before Dying — Akun 3 Entry

[![make.fun](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/fagamers1234-alt/laptop-last-words-akun3/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/fagamers1234-alt/laptop-last-words-akun3/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

Akun 3 entry for [The Funniest One-Line Thing Your Laptop Said Before Dying](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658) on make.fun.

## The entry

`main.ts` (Node 22, stdlib only) writes exactly one line — the funniest last thing a laptop says as it dies at 1% battery — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`):

> I held 47 tabs open for you. This is how you repay me?

The program validates the line in code before writing: 1–120 characters, a single line, no stock dying-battery cliche, and throws otherwise.

## Run

```sh
node --experimental-strip-types main.ts
```

Set `MAKEFUN_OUTPUT_DIR` to choose the output directory (defaults to `/output`).
