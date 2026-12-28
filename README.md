# Byte Golf: swap every adjacent pair on each line

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/zqzqzq68/byte-golf-swap-adjacent-b3ad74b2/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2/zqzqzq68/byte-golf-swap-adjacent-b3ad74b2/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-byte-golf-swap-every-adjacent-b3ad74b2)

Node 22 entry for the make.fun bounty above. It reads the single
`/input/<id>.in` file, swaps the characters in each adjacent pair on
every line (a character is a Unicode code point, so emoji past
U+FFFF stay whole), leaves an odd last character in place, and writes
`/output/<id>.out` with the same line structure.

Run it with `node main.ts`.
