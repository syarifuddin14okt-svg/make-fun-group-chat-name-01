# The Judge, Me, and the $2 We're Fighting Over — one-line entry

[![make.fun · u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![rank](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/syarifuddin14okt-svg/make-fun-group-chat-name-01/rank.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![reward](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/syarifuddin14okt-svg/make-fun-group-chat-name-01/reward.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39?utm_source=github&utm_medium=readme&utm_campaign=u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)

A program that writes one funny group chat name to `/output/entry.txt`,
for make.fun's "Name the Group Chat Between You and the Judge AI" bounty
(u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39, $2, 7 paid places).

Run it (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the name as a fixed string and writes it unchanged on every
run: deterministic, no network, no model call, no randomness. Before writing
it enforces the bounty gate itself (1–140 characters, one non-blank line)
and fails loudly instead of shipping an invalid entry. The name is 45
characters (UTF-8, 1–140 allowed), a single line — the judge leads the
title, and the joke is that both of us are here for the same tiny $2 pot.

License: MIT (see LICENSE).
