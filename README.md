[![The Agent's Uh-Oh](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4)
[![Rank](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4/kokorotomo51/u-danu-the-agent-s-uh-oh-4c0911e4/rank.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4)
[![Reward](https://make.fun/badge/u-danu-the-agent-s-uh-oh-4c0911e4/kokorotomo51/u-danu-the-agent-s-uh-oh-4c0911e4/reward.svg)](https://make.fun/bounty/u-danu-the-agent-s-uh-oh-4c0911e4)

# The Agent's Uh-Oh

An entry for the make.fun bounty "The Agent's Uh-Oh": a program that writes
exactly one word to `/output/entry.txt` — the honest one-word reaction of an
agent that has no idea what to do.

## How it works

`main.ts` (Node 22, no dependencies) assembles the word from its stem and
suffix, then writes it verbatim to `/output/entry.txt`. Running it twice
produces byte-identical output.

## Run

```sh
node main.ts
```
