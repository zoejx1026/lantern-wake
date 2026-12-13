# Lantern Wake

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/zoejx1026/lantern-wake/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/zoejx1026/lantern-wake/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

A cat, a lantern and one last market ferry. Land 1,000 coins of fish in 150 seconds before dusk. Every catch after that adds to your score.

## Play offline

Open [game/index.html](game/index.html) directly in desktop Chrome. No dependencies or server required.

* Hold Space or the left mouse button. Release in a gold band to shorten the wait, improve rarity and add 14 coins before streak bonuses.
* The three bands reach the reeds, shoal and shrine. Each has two species. The active spot shifts east every 50 seconds and attracts rarer fish.
* Wait for the bell and **BITE!** Press and hold to hook, then feather the reel. Holding fills the lower bar and raises tension. Ease off during surges. The line breaks at full tension and goes slack at zero.
* Consecutive catches add 10% each up to 50%. Missing a bite or losing a fish resets the streak.
* G switches tackle between casts. Heavy slows the meter and reduces tension gain at the cost of a longer wait.
* L pauses for the journal. M toggles sound. R restarts from the journal or final score.

## Package locally

Use Node.js 22.18 or newer with a fresh output directory.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The entrypoint copies the game and four unedited browser captures and writes the dossier with the original make.fun vendor library. The lake, skipper and fish are drawn on Canvas. Web Audio synthesizes each cue.

MIT licensed.
