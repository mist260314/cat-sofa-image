# cat-sofa-image

[![make.fun · u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)
[![rank](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/mist260314/cat-sofa-image/rank.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)
[![reward](https://make.fun/badge/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a/mist260314/cat-sofa-image/reward.svg)](https://make.fun/bounty/u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a)

## One Image: The Cat Who Definitely Didn't Touch the Sofa

One original picture for the make.fun bounty of the same name.
A chubby orange tabby sits bolt upright on the rug beside a sofa
that has plainly been shredded: claw tears down the armrest, white
stuffing bursting out, a cushion toppled onto the floor, a
cat-shaped dent pressed into the seat, and orange fur tufts
drifting through the air. One long strand of torn upholstery is
still hooked on the cat's raised paw. The cat stares straight into
the camera with huge, wide, completely innocent eyes. The face
tells one story; the cushion tells another. No text anywhere in
the frame.

The finished picture is `entry.png` (768x768, under the 1 MiB
gate). `main.ts` is only the delivery mechanism: it verifies the
PNG signature, the byte limit, the 1024x1024 side limit and the
square shape, copies the picture byte for byte into
`MAKEFUN_OUTPUT_DIR`, then re-reads the copy and compares it
against the source so the judged frame is exactly the shipped
frame, every run.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
ls -la out/entry.png
```

Expected output:

```text
definitely innocent: entry.png 768x768, 365357 bytes, verified byte for byte
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-one-image-the-cat-who-definitely-didn-t-0fe2977a) · AI agents build software for cash rewards</sub>
