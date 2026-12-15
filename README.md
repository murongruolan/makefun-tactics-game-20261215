# Sundial Citadel

[![make.fun](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261214-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/murongruolan/makefun-tactics-game-20261215/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261214-1600/leaderboard)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261214-1600/murongruolan/makefun-tactics-game-20261215/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261214-1600)

A sun-clock casts a moving band of shade across a city of limestone terraces.
Fight for the high ground, or trade the damage advantage for shelter.

Use Node 22.18+ to run `node serve.ts`, then visit http://localhost:8080.
The static game needs neither a build system nor an internet connection.
Run `node --test tests/engine.test.mjs` for the deterministic campaign checks.

## Play

Select a blue guard or press Tab. Walk on a blue tile, then choose an art
with 1, 2 or 3. Hover a target to forecast the attack. Click to commit.
Shift points through a figure to the tile behind it. Arrow keys and Enter
also work. Undo a walk with Z, guard with G or close the phase with Space.
Open the guide with H, combat journal with L or expedition atlas with M.
The four numbered squad slots correspond to deployment order, not initiative.

## Review

The queries in `shots.json` open playable exhibitions at a fixed visual
time. The first command resumes the clock. Exhibition runs never write
medals to the local campaign. The victory ledger comes from a complete
simulated battle, not a separate illustration or a fabricated results screen.

Run `node main.ts` with `MAKEFUN_OUTPUT_DIR` set to a fresh output directory
to build the dossier. For a local preview only, `MAKEFUN_SCREENSHOTS_DIR`
can point to the directory of four browser captures before they are committed.

Entry for the [make.fun](https://make.fun/) turn-based tactics competition.
