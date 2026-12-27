/* The alley as a list of boxes. The same list is used to draw it and to work out its light.
   x: -1.6 (left wall) .. 1.6 (right wall), y up, z: 1.5 (behind you) .. -12 (far end). Metres. */
/* picture layers in tex.bin: under 100 = 1024 px, from 100 = 512 px. 20-22 = painted parts of small objects */
export const L = { asphalt: 0, plaster: 1, wall: 2, planks: 3, dark: 4, corr: 5, brick: 6, red: 7, paint: 8, tile: 9, stone: 10, corr2: 11, aircon: 12, aircon_r: 13, shutter: 14, rust: 20, shine: 21, cloth: 22, plastic: 23, grille: 100, crate2: 101, crate3: 102, leaf: 103, pot: 104, bag: 105, can: 106, card: 107, tank: 108, stool: 109, hose: 110, bucket: 111, lamp: 112, cable: 113, cbox: 114, bin: 115, clay: 116 };
export const M = { ground: 0, mortar: 1, wood: 2, metal: 3, tile: 4, paint: 5, glow: 6, crate: 7, stone: 8, leaf: 9, vend: 10, brick: 11, paper: 12, poster: 13 };
/* Light groups. pts: points that give off light [x,y,z]. pow: strength. */
export const G = [
  { id: 'arch', col: [1, .60, .30], pow: 1.5, pts: [[-1.2, 3.02, -2.5], [-.4, 3.02, -2.5], [.4, 3.02, -2.5], [1.2, 3.02, -2.5], [-1.2, 3.02, -2.9], [0, 3.02, -2.9], [1.2, 3.02, -2.9], [0, 3.1, -5.2], [0, 3.1, -7.4], [0, 3.1, -9.6]] },
  { id: 'chochin', col: [1, .25, .09], pow: 1.15, pts: [[-1.04, 1.55, -1.2], [-1.04, 1.95, -1.2], [-.86, 1.75, -1.2], [-1.04, 1.75, -1.02], [-1.04, 1.75, -1.38], [-1.22, 1.75, -1.2]] },
  { id: 'snack', col: [1, .34, .72], pow: 1.5, pts: [[1.17, 2.3, -3.42], [1.17, 2.9, -3.42], [1.17, 3.5, -3.42], [1.17, 2.3, -3.78], [1.17, 2.9, -3.78], [1.17, 3.5, -3.78]] },
  { id: 'izakaya', col: [1, .70, .30], pow: 1.5, pts: [[-1.17, 2.4, -4.72], [-1.17, 3, -4.72], [-1.17, 3.6, -4.72], [-1.17, 2.4, -5.08], [-1.17, 3, -5.08], [-1.17, 3.6, -5.08]] },
  { id: 'bar', col: [.22, .72, 1], pow: 1.5, pts: [[1.4, 2.95, -6.3], [1.0, 2.95, -6.3], [.75, 2.95, -6.3], [1.2, 3.25, -6.3], [1.2, 2.65, -6.3], [1.0, 2.95, -6.75]] },
  { id: 'kissa', col: [.62, 1, .55], pow: 1.0, pts: [[-1.12, 3.0, -7.85], [-1.12, 2.7, -7.85], [-1.12, 3.3, -7.85], [-1.12, 3.0, -8.2]] },
  { id: 'noren', col: [1, .56, .24], pow: 2.6, pts: [[-.8, 1.0, -11.75], [0, 1.0, -11.75], [.8, 1.0, -11.75], [-.8, .5, -11.75], [.8, .5, -11.75], [0, 1.7, -11.7], [-.6, 3.05, -11.3], [.6, 3.05, -11.3]] },
  { id: 'night', col: [.62, .80, 1], pow: .95, pts: [[1.1, .7, -.55], [1.1, 1.2, -.55], [1.1, 1.6, -.55], [1.1, .7, -.95], [1.1, 1.2, -.95], [1.1, 1.6, -.95]], sky: .055 },
];
const B = []; export const props = [], leaves = [];
/* m: model, p: place, ry: turn in degrees, s: size, c: tint, k: things in the same group do not shade each other */
let gid = 0; const prop = (m, x, y, z, ry = 0, o = {}) => props.push({ m, p: [x, y, z], ry, s: o.s || 1, sy: o.sy || 1, c: o.c || [1, 1, 1], k: o.k || ++gid, ...(o.soft ? { soft: o.soft } : {}), ...(o.thin ? { thin: 1 } : {}) });
const box = (x0, x1, y0, y1, z0, z1, mat, col = [.5, .5, .5], o = {}) => B.push({ a: [Math.min(x0, x1), y0, Math.min(z0, z1)], b: [Math.max(x0, x1), y1, Math.max(z0, z1)], mat, col, ...o });
(() => {
  const L = -1.6, R = 1.6, wall = (x0, x1, h, z0, z1, mat, col, tx) => { box(x0, x1, 0, 3, z0, z1, mat, col, { cell: .065, tx }); box(x0, x1, 3, h, z0, z1, mat, col, { cell: .16, tx }); };
  box(-1.6, 1.6, -.2, 0, 1.6, -12, M.ground, [.05, .052, .058], { cell: .05, faces: 'T' });
  /* gutters */ box(L, L + .16, 0, .035, 1.6, -11.9, M.stone, [.20, .20, .19]); box(R - .16, R, 0, .035, 1.6, -11.9, M.stone, [.20, .20, .19]);
  /* big walls */
  wall(L - .3, L, 6.4, 1.6, -3.2, M.mortar, [.36, .30, .23], 2); wall(L - .3, L, 7.2, -3.2, -6.6, M.mortar, [.27, .27, .26], 1); wall(L - .3, L, 5.6, -6.6, -12.2, M.brick, [.27, .14, .095], 6);
  wall(R, R + .3, 7.4, 1.6, -2.4, M.mortar, [.29, .28, .27], 1); wall(R, R + .3, 5.4, -2.4, -5.6, M.tile, [.30, .17, .17], 9); wall(R, R + .3, 6.8, -5.6, -9, M.mortar, [.24, .22, .21], 2); wall(R, R + .3, 5.9, -9, -12.2, M.metal, [.24, .26, .26], 5);
  /* far end house */
  box(-1.6, 1.6, 2.3, 6.2, -12, -12.3, M.mortar, [.30, .26, .21]); box(-1.6, -1.12, 0, 2.3, -12, -12.3, M.wood, [.20, .11, .06]); box(1.12, 1.6, 0, 2.3, -12, -12.3, M.wood, [.20, .11, .06]);
  box(-1.12, 1.12, 0, 2.3, -12.22, -12.3, M.glow, [1, .60, .28], { em: 6, k: 1.25, win: 1 }); for (const x of [-1.12, -.56, 0, .56, 1.06]) box(x, x + .06, 0, 2.3, -12.12, -12.2, M.wood, [.14, .075, .04]); box(-1.12, 1.12, .0, .38, -12.14, -12.2, M.wood, [.17, .09, .05]);
  box(-1.45, 1.45, 2.42, 2.98, -11.86, -12, M.wood, [.34, .20, .11]); /* sign board */ box(-1.6, 1.6, 3.12, 3.2, -11.2, -12, M.metal, [.16, .20, .19]); box(-.55, .55, 3.9, 4.9, -11.97, -12, M.glow, [1, .72, .42], { em: 6, k: .45, win: 0 }); box(-.62, .62, 4.9, 4.97, -11.9, -12, M.wood, [.12, .08, .05]); box(-.62, .62, 3.83, 3.9, -11.9, -12, M.wood, [.12, .08, .05]);
  /* left A: small eatery with lattice front */
  box(L, L + .10, .0, .62, .9, -2.9, M.wood, [.19, .10, .055]); box(L, L + .03, .62, 2.05, .8, -2.8, M.glow, [1, .62, .30], { em: 1, k: .80, win: 0 });
  for (let z = .8; z > -2.85; z -= .155) box(L + .02, L + .075, .62, 2.05, z, z - .035, M.wood, [.17, .09, .045]); box(L, L + .1, 2.05, 2.2, .95, -2.95, M.wood, [.16, .085, .045]); box(L, L + .1, 1.3, 1.36, .9, -2.9, M.wood, [.16, .085, .045]);
  prop('awn:4.2:.74:.20', L, 2.52, -.93, 0, { c: [.17, .23, .21] }); prop('gutter:4.2', L + .77, 2.27, -.93, 0, { c: [.30, .29, .26], thin: 1 });
  /* left B */
  box(L, L + .05, 0, 2.05, -3.55, -4.4, M.wood, [.10, .16, .15]); box(L, L + .08, 2.05, 2.13, -3.48, -4.47, M.paint, [.12, .12, .12]); box(L, L + .03, 1.15, 1.95, -5.4, -6.3, M.glow, [1, .78, .48], { em: 3, k: .75, win: 3 }); for (const y of [1.12, 1.53, 1.95]) box(L, L + .06, y, y + .04, -5.36, -6.34, M.paint, [.10, .10, .10]); box(L, L + .06, 1.15, 1.95, -5.83, -5.87, M.paint, [.10, .10, .10]);
  prop('awn:3.05:.52:.13', L, 2.32, -4.95, 0, { c: [.30, .19, .13] }); prop('aircon_r', L + .24, .02, -5.80, 90);
  prop('aircon', L + .24, 3.55, -4.02, 90); prop('aircon_r', L + .24, 3.65, -7.5, 90);
  box(L, L + .03, 3.6, 4.7, -5.5, -6.3, M.glow, [1, .78, .5], { em: 7, k: .16, win: 2 });
  /* left C: cafe */
  box(L, L + .04, .75, 2.1, -7.1, -7.75, M.glow, [1, .76, .44], { em: 5, k: .62, win: 4 }); box(L, L + .04, .75, 2.1, -8.5, -9.6, M.glow, [1, .76, .44], { em: 5, k: .62, win: 4 }); box(L, L + .06, 0, 2.15, -7.85, -8.4, M.wood, [.24, .11, .05]); box(L, L + .12, 2.15, 2.28, -6.9, -9.9, M.wood, [.18, .09, .05]);
  prop('awn:3.1:.55:.16', L, 2.52, -8.4, 0, { c: [.10, .20, .13] }); box(L, L + .04, 1, 2, -10.4, -11.3, M.glow, [1, .72, .4], { em: 6, k: .5, win: 2 });
  /* right A: vending machine, bins */
  box(R - .52, R, .06, 1.88, -.3, -1.22, M.paint, [.36, .06, .05]); for (const [y0, y1, z0, z1, d] of [[1.80, 1.86, -.32, -1.20, .035], [.95, .985, -.35, -1.17, .03], [.985, 1.80, -.32, -.355, .03], [.985, 1.80, -1.165, -1.20, .03], [.40, .425, -.38, -1.14, .045]]) box(R - .52 - d, R - .51, y0, y1, z0, z1, M.paint, [.30, .05, .045], { cell: .2 }); box(R - .52, R, 0, .06, -.32, -1.2, M.paint, [.05, .05, .05]); prop('bin', R - .22, 0, -1.60, 90, { s: 1.12 }); prop('bag', R - .30, .52, -1.62, 40, { s: .72 });
  box(R - .04, R, 2.6, 3.5, .1, -1.2, M.glow, [1, .70, .40], { em: 7, k: .20, win: 2 }); for (const [y0, y1, z0, z1] of [[2.55, 2.6, .15, -1.25], [3.5, 3.55, .15, -1.25], [2.6, 3.5, .15, .1], [2.6, 3.5, -1.2, -1.25], [2.6, 3.5, -.53, -.57]]) box(R - .08, R, y0, y1, z0, z1, M.paint, [.11, .11, .12]); for (let i = 0; i < 9; i++) box(R - .2, R - .18, 2.5, 3.0, .12 - i * .17, .10 - i * .17, M.paint, [.10, .10, .11]); box(R - .2, R - .18, 3.0, 3.03, .15, -1.28, M.paint, [.10, .10, .11]); box(R - .22, R, 2.46, 2.5, .15, -1.28, M.paint, [.10, .10, .11]); box(R - .05, R, 0, 2.2, .5, 1.5, M.metal, [.28, .29, .28]);
  /* right B: snack bar */
  box(R - .06, R, 0, 2.08, -2.75, -3.45, M.wood, [.30, .10, .09]); box(R - .10, R, 2.08, 2.18, -2.68, -3.52, M.wood, [.12, .06, .05]); box(R - .07, R - .055, 1.25, 1.75, -2.95, -3.25, M.glow, [1, .5, .56], { em: 2, k: .7, win: 3 }); prop('awn:2.9:.48:.12', R, 2.44, -3.98, 180, { c: [.30, .13, .19] }); prop('shutter', R - .075, 0, -4.68, -90, { s: 1.22, sy: .8, c: [.62, .60, .60], thin: 1 });
  /* right C: bar */
  box(R - .06, R, 0, 2.1, -6.7, -7.5, M.wood, [.07, .10, .13]); box(R - .08, R - .055, 1.45, 1.75, -6.95, -7.25, M.glow, [.5, .8, 1], { em: 4, k: .6, win: 3 }); box(R - .03, R, 1.2, 1.9, -7.9, -8.7, M.glow, [.75, .55, 1], { em: 4, k: .55, win: 5 }); prop('aircon', R - .24, 3.05, -8.1, -90); prop('aircon_r', R - .24, 3.0, -4.9, -90); prop('aircon', R - .24, 3.3, -10.2, -90);
  prop('awn:3.2:.52:.13', R, 2.40, -7.3, 180, { c: [.13, .17, .22] });
  /* right D */
  box(R - .04, R, .9, 1.9, -9.6, -10.7, M.glow, [1, .7, .36], { em: 6, k: .7, win: 1 }); for (let z = -9.6; z > -10.75; z -= .18) box(R - .07, R - .03, .9, 1.9, z, z - .03, M.wood, [.14, .07, .04]); prop('awn:2.2:.52:.14', R, 2.32, -10.3, 180, { c: [.26, .20, .15] });
  /* window frames */
  const frame = (side, y0, y1, z0, z1, nx, ny, c = [.10, .09, .085], t = .045, d = .07) => { const X = o => side < 0 ? [L, L + o] : [R - o, R], bar = (ya, yb, za, zb, o = d) => box(...X(o), ya, yb, za, zb, M.paint, c); bar(y0 - t, y0, z0 + t, z1 - t, d + .05); bar(y1, y1 + t, z0 + t, z1 - t, d + .02); bar(y0, y1, z0 + t, z0); bar(y0, y1, z1, z1 - t); for (let i = 1; i < nx; i++) { const z = z0 + (z1 - z0) * i / nx; bar(y0, y1, z + .012, z - .012, d - .02); } for (let i = 1; i < ny; i++) { const y = y0 + (y1 - y0) * i / ny; bar(y - .012, y + .012, z0, z1, d - .02); } };
  frame(-1, .75, 2.1, -7.1, -7.75, 2, 3, [.20, .10, .05]); frame(-1, .75, 2.1, -8.5, -9.6, 3, 3, [.20, .10, .05]); frame(-1, 1, 2, -10.4, -11.3, 3, 2, [.15, .08, .05]); frame(-1, 3.6, 4.7, -5.5, -6.3, 2, 1); frame(1, 1.2, 1.9, -7.9, -8.7, 2, 1, [.08, .09, .11]); frame(1, 1.45, 1.75, -6.95, -7.25, 1, 1, [.16, .12, .06], .03, .09); frame(1, 1.25, 1.75, -2.95, -3.25, 1, 1, [.35, .22, .08], .03, .10);
  /* paper on the walls */
  for (const [s, z, y, w, c] of [[1, -1.84, 1.25, .19, [.66, .60, .47]], [1, -2.10, 1.25, .19, [.66, .52, .20]], [1, -5.44, 1.2, .15, [.66, .60, .47]], [-1, -4.62, 1.15, .19, [.66, .60, .47]], [-1, -4.87, 1.15, .19, [.66, .52, .20]], [-1, -5.12, 1.15, .19, [.66, .60, .47]], [1, -9.25, 1.2, .18, [.66, .60, .47]], [-1, -10.0, 1.2, .18, [.62, .24, .14]]]) box(...(s < 0 ? [L, L + .008] : [R - .008, R]), y, y + 2.9 * w, z, z - w, M.paper, c, { paper: 1 });
  /* an old festival poster on the side of the machine */ box(R - .44, R - .09, .98, 1.475, -.2965, -.30, M.poster, [.62, .56, .45], { cell: .06 });
  /* gate posts and beam */
  for (const x of [L + .05, R - .15]) box(x, x + .10, 0, 3.75, -2.65, -2.75, M.paint, [.42, .07, .05]); box(L + .05, R - .05, 3.08, 3.14, -2.62, -2.78, M.paint, [.42, .07, .05]); box(L + .05, R - .05, 3.68, 3.74, -2.62, -2.78, M.paint, [.42, .07, .05]);
  /* pipes, meters, ducts, the pole */
  for (const [x, z, h, f, c, r] of [[L + .06, -3.3, 5.6, 0, [.34, .33, .30], .034], [L + .06, -6.52, 5.4, 0, [.22, .15, .11], .03], [R - .06, -2.47, 5.2, 180, [.36, .35, .33], .034], [R - .06, -5.66, 5.2, 180, [.30, .30, .29], .034], [R - .06, -9.05, 5.5, 180, [.20, .20, .20], .038], [L + .06, -10.15, 5.2, 0, [.32, .31, .29], .034]]) prop(`pipe:${r}:${h}`, x, 0, z, f, { c, thin: 1 });
  prop('gas', R, 1.25, -5.95, 180, { c: [.46, .45, .42] }); prop('meter', R, 1.62, -6.36, 180, { c: [.48, .47, .44] }); prop('meter', L, 1.75, -4.515, 0, { c: [.44, .44, .42] }); prop('meter', L, 1.5, -10.02, 0, { c: [.46, .45, .43] });
  prop('duct:4.4', L, 2.85, -6.28, 0, { c: [.40, .41, .41] }); prop('duct:3.6', R, 2.75, -11.2, 180, { c: [.34, .33, .31] });
  prop('lag:3.1', L, .55, -5.33, 0, { c: [.50, .48, .42], thin: 1 }); prop('lag:2.2', L, 4.1, -4.55, 0, { c: [.46, .44, .39], thin: 1 }); prop('lag:2.4', R, 3.7, -8.62, 180, { c: [.42, .41, .37], thin: 1 }); prop('lag:2.4', R, 3.6, -5.42, 180, { c: [.48, .46, .40], thin: 1 }); prop('lag:1.9', L, 4.2, -8.02, 0, { c: [.44, .42, .37], thin: 1 });
  prop('pole:7.6', L + .22, 0, -6.86, 0, { c: [.38, .37, .34] });
  for (const [s, z, y, k] of [[1, -2.62, 1.2, 'straight_long'], [1, -2.62, 1.81, 'straight_long'], [1, -2.62, .82, 'plug_covered'], [-1, -10.32, .9, 'straight_long'], [-1, -10.32, 1.51, 'straight_long']]) prop('cable:' + k, s > 0 ? R - .02 : L + .02, y, z, s > 0 ? 180 : 0, { thin: 1, s: 1.15 });
  prop('hose', L + .13, .72, -10.22, 90, { s: .8 }); for (const x of [-1.02, 1.02]) prop('lamp', x, 3.02, -11.9, 0, { s: .8, thin: 1 });
  /* crates, bottles, bags, boxes */
  const crate = (m, x, z, n, c, r = 0, bot = 0) => { const k = 'c' + x + z; for (let i = 0; i < n; i++) prop(m, x + .012 * Math.sin(i * 4.1 + z), i * (m === 'beer' ? .312 : .250), z + .010 * Math.cos(i * 3 + z), r + 3.5 * Math.sin(i * 2.7 + z * 3), { c, k }); if (bot) for (let a = 0; a < 5; a++) for (let b = 0; b < 4; b++) if (Math.sin(a * 5.1 + b * 7.7 + z * 9) > -.35) { const u = (a - 2) * .09, v = (b - 1.5) * .09, t = r * Math.PI / 180; prop('bottle', x + u * Math.cos(t) + v * Math.sin(t), (n - 1) * .312 + .024, z - u * Math.sin(t) + v * Math.cos(t), a * 50, { c: [.13, .055, .018], k, thin: 1 }); } };
  crate('beer', L + .24, -3.40, 3, [.52, .27, .025], 90, 1); crate('beer', R - .25, -5.33, 4, [.36, .035, .025], 88, 1); crate('beer', R - .66, -5.30, 1, [.52, .27, .025], 80, 1); crate('crate2', L + .30, -10.75, 3, [.35, .55, .95], 88); crate('crate2', R - .32, -11.35, 2, [.95, .80, .35], 92); crate('beer', R - .25, -9.38, 2, [.03, .09, .27], 90, 0);
  prop('card', R - .36, 0, -2.05, 74, { s: .82 }); prop('card', R - .34, .275, -2.03, 88, { s: .64 }); prop('card', L + .34, .752, -10.75, 100, { s: .72 });
  prop('tank', L + .24, 0, -4.74, 30, { s: .92, sy: 1.95, k: 'gas' }); prop('tank', L + .24, 0, -5.12, 140, { s: .92, sy: 1.95, k: 'gas' });
  prop('stool', L + .50, 0, -2.02, 24, { s: .84 }); prop('stool', L + .46, 0, .28, -38, { s: .84 }); prop('bucket', L + .34, 0, -2.72, 40, { s: .72 }); prop('umb', R - .22, 0, -3.66, 0, { c: [.20, .22, .25] }); prop('umb', L + .22, 0, -8.42, 60, { c: [.24, .14, .08] });
  const plant = (x, z, s, r) => prop('plant', x, 0, z, r, { s, soft: 1 }), pot = (x, z, s, r, k) => { prop('clay', x, 0, z, r, { s }); leaves.push({ x, y: .19 * s, z, s, k }); };
  plant(L + .36, -7.42, .78, 20); plant(R - .36, -7.62, .86, 200); plant(-1.26, -11.50, .95, 80); plant(1.24, -10.62, .72, 10); plant(L + .30, 1.0, .85, 140);
  pot(L + .24, -8.72, .95, 0, 1); pot(L + .27, -9.08, .8, 60, 0); pot(R - .24, -8.05, .85, 0, 0); pot(R - .26, -8.36, 1, 30, 1); pot(L + .22, -.25, .8, 0, 0); pot(1.02, -11.45, .8, 0, 0); pot(L + .24, -1.52, .7, 90, 1);
  prop('handle:.42', R - .06, .86, -3.36, 180, { c: [.55, .42, .20], thin: 1 }); prop('knob', R - .06, 1.0, -6.80, 180, { c: [.6, .46, .22], thin: 1 }); prop('knob', L + .06, .98, -7.92, 0, { c: [.6, .46, .22], thin: 1 });
  /* sign boxes that also cast shadows (their faces are drawn separately) */
  for (const [x0, x1, y0, y1, z] of [[.93, 1.41, 2.12, 3.72, -3.6], [-1.41, -.93, 2.2, 3.86, -4.9]]) { box(x0 - .02, x1 + .02, y0 - .03, y1 + .03, z + .09, z - .09, M.paint, [.10, .10, .11], { sign: 1 }); }
  box(1.41, 1.6, 2.4, 2.45, -3.58, -3.62, M.paint, [.1, .1, .1]); box(1.41, 1.6, 3.4, 3.45, -3.58, -3.62, M.paint, [.1, .1, .1]); box(-1.6, -1.41, 2.5, 2.55, -4.88, -4.92, M.paint, [.1, .1, .1]); box(-1.6, -1.41, 3.5, 3.55, -4.88, -4.92, M.paint, [.1, .1, .1]);
  box(.62, 1.55, 2.53, 3.37, -6.5, -6.54, M.paint, [.035, .035, .045]);
  box(-1.6, -1.42, 2.98, 3.02, -8.0, -8.04, M.paint, [.1, .1, .1]);
  box(.42, .86, .0, .06, -1.95, -2.25, M.paint, [.08, .08, .08]); box(.44, .84, .06, .86, -2.02, -2.18, M.paint, [.10, .10, .11], { sign: 1 });
  /* behind you, so the reflections and bounce have something there */ box(-2, 2, 0, 5, 3.4, 3.5, M.mortar, [.12, .12, .13], { faces: 'B' });
})();
export const boxes = B;
/* Every visible face as a grid of points about 14 cm apart. */
export function faces() {
  const F = []; let base = 0;
  B.forEach((q, bi) => { const { a, b } = q, d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], c = q.cell || .11;
    for (const [ax, s] of [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]]) { if (q.hide) continue; if (q.faces === 'T' && !(ax === 1 && s === 1)) continue; if (q.faces === 'B' && !(ax === 2 && s === -1)) continue; if (ax === 1 && s < 0 && a[1] <= .061) continue;
      if (ax === 0 && s > 0 && b[0] >= 1.599) continue; if (ax === 0 && s < 0 && a[0] <= -1.599) continue; if (ax === 2 && s < 0 && a[2] <= -12) continue;
      const u = (ax + 1) % 3, v = (ax + 2) % 3, o = [...a]; if (s > 0) o[ax] = b[ax]; const U = [0, 0, 0], V = [0, 0, 0]; U[u] = d[u]; V[v] = d[v]; const nu = Math.max(1, Math.min(300, Math.ceil(d[u] / c))), nv = Math.max(1, Math.min(300, Math.ceil(d[v] / c))), n = [0, 0, 0]; n[ax] = s; F.push({ o, U, V, n, nu, nv, box: bi, base, flip: s < 0 }); base += (nu + 1) * (nv + 1); } });
  return { F, count: base };
}
/* props.bin -> models, and where each copy stands */
export function readProps(buf) { const n = new DataView(buf).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), o = 4 + n, by = {}; for (const e of H) { const P = new Uint16Array(buf, o + e.p, e.nv * 3), T = new Uint16Array(buf, o + e.t, e.nv * 2), pos = new Float32Array(e.nv * 3), uv = new Float32Array(e.nv * 2); for (let i = 0; i < P.length; i++) pos[i] = e.mn[i % 3] + P[i] / 65535 * e.sp[i % 3]; for (let i = 0; i < T.length; i++) uv[i] = e.u0[i % 2] + T[i] / 65535 * e.su[i % 2]; by[e.n] = { nv: e.nv, pos, uv, nor: new Int8Array(buf, o + e.o, e.nv * 3), lay: new Uint8Array(buf, o + e.l, e.nv), idx: new Uint16Array(buf, o + e.i, e.ni) }; } return by; }
/* world-space points and normals of one copy */
export function stand(q, m) { const a = q.ry * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), sy = q.s * q.sy, P = new Float32Array(m.nv * 3), N = new Float32Array(m.nv * 3); for (let i = 0; i < m.nv; i++) { const x = m.pos[i * 3] * q.s, y = m.pos[i * 3 + 1] * sy, z = m.pos[i * 3 + 2] * q.s; P[i * 3] = q.p[0] + x * c + z * s; P[i * 3 + 1] = q.p[1] + y; P[i * 3 + 2] = q.p[2] - x * s + z * c; const nx = m.nor[i * 3], ny = m.nor[i * 3 + 1] / q.sy, nz = m.nor[i * 3 + 2], l = Math.hypot(nx, ny, nz) || 1; N[i * 3] = (nx * c + nz * s) / l; N[i * 3 + 1] = ny / l; N[i * 3 + 2] = (nz * c - nx * s) / l; } return { P, N }; }
