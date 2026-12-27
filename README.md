# Yokocho

Type your name. A back alley in Japan opens for the night, and every sign, lantern and curtain is named after you.

**[Open the alley](https://nishida-s-08.github.io/yokocho/)**. Free, no sign-up, nothing to install. [日本語](README.ja.md)

![The lights of a narrow Japanese alley come on shop by shop, and the camera walks to the last one. Every sign says Emma](docs/alley.webp)

- Names in Latin letters are turned into katakana. A table covers about 1,000 common names and surnames and sound rules handle the rest. You can edit the result before the lights come on.
- Scroll or drag to walk to the end.
- Save a picture (1440p) or a 14 second video, wide or tall depending on your screen.
- The link keeps the name after the `#`, so it is never sent to the server. The page sends nothing anywhere.

A yokocho is a side street of tiny bars and eateries. The signs read, from the front: name + *yokocho* on the gate, a red paper lantern, *karaoke*, *snack* (a small bar), *izakaya*, *kissa* (coffee shop), and *taishū sakaba* (a pub for everyone) above the curtain.

## How it is made

No photos, textures or 3D models. The shops, the light and the wear on the walls are code.

- **Shops.** The street is a list of about 220 boxes in [`src/world.js`](src/world.js).
- **Light.** [`bake.mjs`](bake.mjs) shoots rays through that list and stores, for every point on every wall, how much light arrives from each of eight groups of lamps, with soft shadows and two bounces. It takes about ten seconds in Node and gives a file of about 330 KB. Because the groups stay separate, each shop can be switched on by itself and its glow on the opposite wall comes with it.
- **Signs.** Drawn on 2D canvases with vertical writing handled by hand: long vowel marks turn, small kana shift, and letters stretch to fill the box the way painted signs do.
- **Wet ground.** The alley is drawn a second time upside down, then blurred by how rough or flooded each patch of asphalt is.

## More places

- [Seaside Local](https://github.com/nishida-s-08/seaside-local): a focus timer that is one stop on a train by the sea
- [Night Stall](https://github.com/nishida-s-08/night-stall): a to-do list that lights up a ramen stall

## Build

```bash
npm install
npm run bake   # only after changing src/world.js
npm run build
python3 -m http.server -d docs
```

Written with Claude Code. Code is MIT. Includes [three.js](https://threejs.org) (MIT) and cut-down versions of Potta One, Yuji Boku, Dela Gothic One and Sacramento (renamed Yk Script) under the SIL Open Font License, see [FONTS-OFL.txt](FONTS-OFL.txt).
