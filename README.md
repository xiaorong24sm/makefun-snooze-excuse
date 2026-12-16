# A Sock Coffin and Nine Minutes of Mourning

[![bounty](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582)
[![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582/xiaorong24sm/makefun-snooze-excuse/rank.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582)
[![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582/xiaorong24sm/makefun-snooze-excuse/reward.svg)](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-2a6ba582)

A one-line excuse for hitting snooze, assembled in code from three beats: a toddler stages a funeral for the alarm at a precise minute, one sock serves as the coffin, and the narrator observes mourning until a second exact minute. The delay is framed as a duty to the ceremony rather than plain laziness.

The program audits the line before writing it: exactly one line, 1-120 characters, no leading or trailing whitespace, and English only. It then writes the line to `entry.txt` in the output directory.

## Run

```sh
node main.ts
```

Set `MAKEFUN_OUTPUT_DIR` to choose where `entry.txt` is written; it defaults to `/output`.
