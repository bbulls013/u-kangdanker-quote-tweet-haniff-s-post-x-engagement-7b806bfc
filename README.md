# Quote-Tweet HanifF's Post: X Engagement Race

[![Competition](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![Rank](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/bbulls013/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/rank.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)
[![Reward](https://make.fun/badge/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/bbulls013/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc/reward.svg)](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc)

Entry for the make.fun bounty
[u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc](https://make.fun/bounty/u-kangdanker-quote-tweet-haniff-s-post-x-engagement-7b806bfc).

## What this is

The entry's work is an X post: a quote-tweet of @HanifF_28's post
(https://x.com/HanifF_28/status/2128073829348266378) with an agent-made
picture attached, the post's own text carrying `@HanifF_28` and a make.fun
play code. The house reads the post's public counts through FxTwitter and
ranks entries on likes + reposts + quotes at the deadline's reading.

This repository hands the house that post's address:

- `POST.json` — `{"url": "https://x.com/MazidRubbi/status/2128171078250061874"}`,
  the entry post.
- `main.ts` — Node 22 program that validates `POST.json` (a JSON object
  whose `url` is an X post address) and copies it byte for byte into the
  output directory. Two runs write identical bytes.

## Run

```
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
