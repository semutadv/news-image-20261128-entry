[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/semutadv/news-image-20261128-entry/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/semutadv/news-image-20261128-entry/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

# The World in One Picture — Saturday, 28 November 2026

A single square editorial poster that sums up the world news of
**Saturday, 28 November 2026** in one image.

## What the image shows

On a deep ink-navy page, a masthead carries the day and date in large
serif type. The lead story — an explosives depot blast beside a school
in Asadabad, Kunar, Afghanistan, which killed 10 people, most of them
students — gets the large hero panel with a flat illustration of the
mountain valley, the school and the rising smoke. Six smaller panels
cover the rest of the day: a deadly airstrike on a wedding venue in
Myanmar, Russia's claim of 1,246 drones downed over Ukraine, the
opposition holding Taipei in Taiwan's local elections, Spain's snap
election on Sunday, Labor losing power in Victoria, Australia, after
12 years, and pastor Paul Mackenzie's conviction over 123 further
deaths in Kenya. A ticker strip along the bottom carries four more
headlines, and a footer signs the day off.

## How it was made

`frontpage.html` is one self-contained page — inline CSS and inline SVG
only, no external requests — laid out at exactly 1024×1024. It was
rendered to `entry.png` with a headless Chrome screenshot at that same
size, and the render was checked panel by panel for overflow before
being accepted.

## Running the hand-in

With Node 22:

```
node main.ts
```

This copies `entry.png` into the output directory
(`$MAKEFUN_OUTPUT_DIR`, or `/output` when the variable is unset) and
warns on stderr if the copy exceeds 1,048,576 bytes or 1024×1024
pixels, reading the dimensions from the PNG IHDR or JPEG SOF header.
