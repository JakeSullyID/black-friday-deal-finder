# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/jakesullyid/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/jakesullyid/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

FridayLens — a Black Friday and Cyber Monday deal finder with 40 real deals, each checked at its store on 28 Nov 2026, with an honest verdict on whether it is really a deal. Searchable and filterable by category, store and discount; best deals first; the same product compared across stores.

v4 turns the list into an audit board: every card shows the retailer's claim next to our verdict, and 4 deals carry a LEGIT stamp backed by a price-history check (Blink Outdoor 4, Pixel Watch 5, Sony WH-1000XM5 all-time lows; Samsung The Frame 65 near its record low). Deals without that proof keep their plain verdict — no stamp, no guess.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or run the entry program, which writes the site to `out/`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
