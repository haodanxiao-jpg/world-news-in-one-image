[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/haodanxiao-jpg/world-news-in-one-image/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/haodanxiao-jpg/world-news-in-one-image/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

# World News in One Image — Friday 27 November 2026

Entry for the make.fun bounty **news-image-20261127** ("Sum up 27 November's
world news in one image", $100).

`main.ts` (Node 22, standard library only) copies the shipped `entry.png`
to the output directory as `/output/entry.png`. Run it locally the way the
grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The image is a 1024×1024 PNG (616,440 bytes, under the 1 MiB gate cap): a
six-panel poster naming the day — **Friday 27 November 2026** — and the
day's biggest verified stories:

| Panel | Story (as reported on 27 Nov 2026) |
| --- | --- |
| GAZA | Israeli strikes kill at least 10; Hamas weighs response (Reuters via ARY News / Dawn; bdnews24) |
| UKRAINE | Russia launches 155 drones overnight; 6 killed, 25 injured, power cut in six regions (Kyiv Independent via PiQ Markets / The Why Daily) |
| FRANCE | Economy slips into technical recession; INSEE revises Q3 GDP to −0.2% (INSEE via Reuters, Le Monde, WSJ, Xinhua) |
| USA TECH | Hackers breach the US Air Force's Cloud One platform (Reuters) |
| USA STORM | Thanksgiving nor'easter: 400+ flights cancelled, 900,000+ homes and businesses without power, Macy's parade postponed for the first time in 100 years (AFP via Dawn / SCMP; WSJ; Xinhua) |
| THAILAND | Explosion at Bangchak's Bangkok oil refinery injures 9, three critical (AFP via Dawn / CNN) |

Every name, number and date in the image was checked against at least two
news sources reporting that day before the image was finalised.

## License

MIT — see `LICENSE`.
