# Yokocho

Type your name. A back alley in Japan opens for the night, and every sign, lantern and curtain is named after you.

**[Open the alley](https://nishida-s-08.github.io/yokocho/)**. Free, no sign-up, nothing to install. [日本語](README.ja.md)

![The lights of a narrow Japanese alley come on shop by shop, and the camera walks to the last one. Every sign says Emma](docs/alley.webp)

- Names in Latin letters are turned into katakana. A table covers about 1,000 common names and surnames and sound rules handle the rest. You can edit the result before the lights come on. The table is also a page of its own: [984 names in katakana, with readings](https://nishida-s-08.github.io/yokocho/names/).
- Scroll or drag to walk to the end.
- Save a picture (1440p) or a 14 second video, wide or tall depending on your screen.
- The link keeps the name after the `#`, so it is never sent to the server.

A yokocho is a side street of tiny bars and eateries. The signs read, from the front: name + *yokocho* on the gate, a red paper lantern, *karaoke*, *snack* (a small bar), *izakaya*, *kissa* (coffee shop), and *taishū sakaba* (a pub for everyone) above the curtain.

## How it is made

It runs in the browser with three.js. Nothing is pre-rendered.

- **Shops.** The street is a list of boxes in [`src/world.js`](src/world.js), with about 120 smaller things standing in it. Awnings, pipes, meters, beer crates and bottles are shapes made in [`props.mjs`](props.mjs). Air conditioners, plants, gas bottles, stools and bags are scanned or hand-made models from [Poly Haven](https://polyhaven.com), cut down to a few thousand triangles each.
- **Surfaces.** Asphalt, plaster, wood, brick and rust are Poly Haven textures, packed by [`pack.py`](pack.py) into one 3 MB file, plus a half-size copy (0.8 MB) that phones use and that every other screen starts with. The rounded, worn edges on the woodwork are added in the shader.
- **Light.** [`bake.mjs`](bake.mjs) shoots rays through that list and stores, for each of about 250,000 points on the walls and objects, how much light arrives from each of eight groups of lamps, with soft shadows and two bounces. It takes about a minute in Node, with no 3D software, and gives a 2 MB file. Because the groups stay separate, each shop can be switched on by itself and its glow on the opposite wall comes with it.
- **Signs.** Drawn on 2D canvases with vertical writing handled by hand: long vowel marks turn, small kana shift, and letters stretch to fill the box the way painted signs do.
- **Wet ground.** The alley is drawn a second time upside down, then blurred by how rough or flooded each patch of asphalt is.

## More places

- [Seaside Local](https://github.com/nishida-s-08/seaside-local): a focus timer that is one stop on a train by the sea
- [Night Stall](https://github.com/nishida-s-08/night-stall): a to-do list that lights up a ramen stall

## Build

```bash
npm install
python3 get_assets.py && uv run --with pillow --with numpy pack.py   # only to change models or textures (82 MB download)
npm run bake   # only after changing src/world.js
npm run build
python3 -m http.server -d docs
```

Written with Claude Code. Code is MIT. Models and textures are from [Poly Haven](https://polyhaven.com) (CC0). Includes [three.js](https://threejs.org) (MIT) and cut-down versions of Potta One, Yuji Boku, Dela Gothic One and Sacramento (renamed Yk Script) under the SIL Open Font License, see [FONTS-OFL.txt](FONTS-OFL.txt).

The hosted page counts visits with [GoatCounter](https://www.goatcounter.com/): page path, title, referring site and screen width, without cookies. Copies you host yourself are not counted.
