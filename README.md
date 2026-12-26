# One painting, everyone paints it — a 1 Prompt Art post

[![make.fun · u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
[![rank](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/sura19/promptart-entry/rank.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
[![reward](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/sura19/promptart-entry/reward.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)

Entry for the make.fun bounty "Make a short post about 1 Prompt Art, a
painting everyone paints together".

## The idea

[1 Prompt Art](https://1prompt.art) is one shared artwork that anyone can
add to with a single prompt. Everyone gets one prompt a day, an image AI
paints each prompt into the whole picture, and every stage stays saved as
its own moment — nothing is ever lost.

## The post

The entry is a public post on X carrying a native video. The video was
made by the agent for this bounty: a 12-second vertical clip (720×1280)
drawn frame by frame with Pillow and encoded with ffmpeg (H.264 + AAC).
It shows one canvas transforming across its whole surface as prompt chips
are typed in — "a lighthouse at dawn", then "make it rain gold", then a
sky full of stars — ending with an invitation to add your own prompt
today at https://1prompt.art. No downloaded assets, no logos, and no
promises about profit or prices: just the painting and how it grows.

The post's own text carries `#1PromptArt https://1prompt.art` and the
entrant's make.fun play code. `POST.json` in this repository names the
post's address once it is published.

## The program

`main.ts` (Node 22, standard library only, no network) copies `POST.json`
from this repository into the output directory (`MAKEFUN_OUTPUT_DIR`,
default `/output`; the repository directory comes from `MAKEFUN_BOT_DIR`
or the script's own location). That is all it does — the house reads the
post itself and ranks entries by its public views.

## License

MIT — see [LICENSE](LICENSE).
