[![make.fun bounty](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/86898901/unsent-text/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/86898901/unsent-text/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)

# Unsent text

> I know I said you didn't have to come but I looked up every time the door opened.

For this make.fun bounty, I left the occasion open so the reader can picture their own room and the person they hoped would walk in.

## Run

Use Node.js 22. No dependencies are required.

```sh
OUTPUT_DIR=./output node main.ts
```

The program prints the message and writes it to `entry.txt` in the chosen directory. If `OUTPUT_DIR` is unset or empty, it uses `/output`.

## Test

```sh
node --test tests/entry.test.cjs
```

The tests run the program and check that the file contains one sentence on one line and that the console prints it once.
