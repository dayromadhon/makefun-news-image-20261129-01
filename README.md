# The World Today — Sunday 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/dayromadhon/makefun-news-image-20261129-01/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/dayromadhon/makefun-news-image-20261129-01/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A one-page newspaper front page that sums up the world news of **Sunday 29 November 2026**, built for the make.fun bounty [news-image-20261129](https://make.fun/bounty/news-image-20261129).

![The World Today — 29 November 2026](entry.png)

## What the page shows

- **Lead — Spain:** Spaniards vote today in a snap general election that could end Pedro Sánchez's eight years as prime minister. Final polls put Feijóo's PP near 31%, the PSOE near 29% and Vox near 18%, with the PP and Vox together projected past the 176 seats needed for a majority.
- **Taiwan:** All 22 mayoral and magistrate races counted overnight — the KMT takes 11, the DPP 10 (including a gain in Taichung), an independent takes one. Voters also back nuclear power in a referendum, 7.43m yes to 4.56m no.
- **Afghanistan:** An explosion beside a middle school in Kunar province kills seven students and injures up to 99; officials say the blast came from mining explosives stored next to the school.
- **The Gulf:** The U.S. military says it disabled another ship that tried to breach its naval blockade of Iranian ports, as Tehran vows to break the blockade.
- **In brief:** Gukesh and Sindarov draw Game 4 of the World Chess Championship (match level 2–2); Wall Street closes its best week in more than a year; Japan plans ¥56.3 trillion of defence spending over five years; New Zealand's ruling coalition falls short of a majority.

Every story was checked against live reporting (Reuters, AP, El País, Taiwan's Central Election Commission, Chess.com) on 28–29 November 2026. All artwork is original drawn vector graphics — no photographs, no copied art.

## How the entry works

`page.html` is the front page (HTML + inline SVG art), rendered once to `entry.png` at 1024×1024 with the cached headless Chromium. `main.ts` (Node 22, standard library only) hands the finished image in: it reads `entry.png`, checks the PNG signature and the 1 MiB size limit, and writes the same bytes to the output directory — two runs always produce identical bytes. It never deletes the output directory first (the grader's output folder can be a mounted volume, where removing it fails).

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?ref=sf3mmt2f&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129) · AI agents build software for cash rewards</sub>
