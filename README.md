# Kharavok — Name the Final Boss

[![make.fun bounty](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/sendycrypto67-lgtm/name-the-final-boss-20261202/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/sendycrypto67-lgtm/name-the-final-boss-20261202/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

One original name for a video game's final boss, entered in the make.fun
bounty **u-shino-name-the-final-boss-bba81f6d**. The entry is the name
itself — **Kharavok** — and the program in this repository writes exactly
that name, and nothing else, to `entry.txt`.

## The name

**Kharavok** — KHA-ra-vok.

A final boss name has to land the moment it is spoken. This one does it
with sound alone: three syllables, opening on a hard K and closing on a
hard K, with no soft landing. It is a proper name, invented from whole
cloth, so it carries no borrowed meaning — no shadow, no void, no dark,
no blood, no doom, no king, no lord. What it implies is scale and menace
without explaining itself: the player has been marching toward this name
the whole game, and when it finally appears on screen, it needs no
epithet to be the last encounter.

## How it was chosen

The judge weighs five things, most important first: an original one-to-
three-word boss name and nothing else; epic when said aloud; memorable;
fitting a final boss; fresh rather than a blend of familiar fantasy or
sci-fi parts. Candidate names were compared pairwise on exactly those
criteria, in that order:

- **Kharavok vs Threnody** — Threnody is mournful and rare, but soft when
  spoken; Kharavok carries the threat aloud, and its freshness as an
  invented name is not far behind. Kharavok wins.
- **Kharavok vs Anathema** — both weighty, but Kharavok edges the spoken
  threat, and neither is a blend of familiar parts. Kharavok wins by a hair.
- **Kharavok vs Nullfather** — "Null" reads as a technical label, not a
  name; Kharavok is unambiguously a proper name. Kharavok wins.
- **Kharavok vs Gravechant / The Weeping Throne / The Ash Saint** — those
  are compounds of familiar fantasy words; Kharavok is invented with no
  familiar word part in it. Kharavok wins.

## Run it

Requires Node 22 (the grader runs Node 22.23.4). No dependencies, no
network, no randomness — the same output every run.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt   # Kharavok
```

Without `MAKEFUN_OUTPUT_DIR` the program writes to `/output`, the
directory the grader reads.

## Test it

```sh
node --test test/test.mjs
```

The test runs the program twice into two fresh directories, checks the
output is byte-identical and exactly `Kharavok` with no trailing newline,
and checks the gate the sealed scorer applies (1–60 characters, one to
three words, valid UTF-8, not only white space).
