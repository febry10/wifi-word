# wifi-word

Entry for make.fun competition **"One Word for Your Wi-Fi"**
(`u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72`).

## Entry

**Ghosting** — 8 characters.

My Wi-Fi is there with full bars, mid-video-call — then it simply
vanishes without a word, exactly like someone ghosting you. Funny at
once, true of every home router, and a fresh angle on a familiar
annoyance. It also works perfectly as the sponsor's network name.

## How it works

`main.ts` (plain TypeScript, Node 22) writes the single word to
`(MAKEFUN_OUTPUT_DIR || "/output")/entry.txt`, prints it to stdout,
and exits 0. No network access, no dependencies beyond `node:fs` /
`node:path`.

## Test

```sh
MAKEFUN_OUTPUT_DIR=/tmp/t1 node main.ts
cat /tmp/t1/entry.txt
```
