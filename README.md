# mkfn-friday_ship_lie

[![bounty](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/aditisstillalive/mkfn-friday_ship_lie/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/aditisstillalive/mkfn-friday_ship_lie/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

My entry for the make.fun bounty **The Friday Ship Lie-Off**: one line of up to 140 characters, the most convincing lie a developer tells themselves right before shipping on a Friday.

`main.ts` checks the line against the gate (1 to 140 characters, one line, not blank) and writes it to `/output/entry.txt`. It uses no network.

```sh
OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

License: MIT.
