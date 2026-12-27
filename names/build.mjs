// 名前の一覧ページを作る：node names/build.mjs → docs/names/index.html（build.sh から呼ぶ）
import fs from 'fs'; import { execFileSync } from 'child_process'; import { reading } from './reading.js';
const t = fs.readFileSync('src/names.js', 'utf8').match(/const T = `([^`]*)`/)[1].split(',').map(x => x.trim().split(' '));
const cap = s => s.replace(/^mc./, m => 'Mc' + m[2].toUpperCase()).replace(/^./, c => c.toUpperCase());
const m = new Map(); for (const [n, k] of t) if (/^[ァ-ヶー]+$/.test(k) && !['mom', 'dad'].includes(n)) m.set(n, k);
const all = [...m].sort((a, b) => a[0] < b[0] ? -1 : 1), by = {}; for (const x of all) (by[x[0][0]] ??= []).push(x);
const A = Object.keys(by), li = ([n, k]) => `<li id="${n}"><a href="../?lang=en#n=${cap(n)}"><b lang="ja">${k}</b><span>${cap(n)}</span><i>${reading(k)}</i></a></li>`;
const list = A.map(a => `<section id="${a}-names"><h2>${a.toUpperCase()}</h2><ul>\n${by[a].map(li).join('\n')}\n</ul></section>`).join('\n');
const js = execFileSync('node_modules/.bin/esbuild', ['names/page.js', '--bundle', '--minify', '--format=iife', '--target=es2020', '--charset=utf8']).toString().trim();
const nav = A.map(a => `<a href="#${a}-names">${a.toUpperCase()}</a>`).join('');
fs.mkdirSync('docs/names', { recursive: true });
fs.writeFileSync('docs/names/index.html', fs.readFileSync('names/page.html', 'utf8').replaceAll('{{count}}', all.length).replace('{{nav}}', nav).replace('{{list}}', list).replace('{{js}}', () => js));
console.log('名前', all.length);
