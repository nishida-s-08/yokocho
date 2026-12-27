/* Katakana to a hyphenated reading: オリビア → o-ri-bi-a, ジャック → jak-ku, アーロン → ā-ron */
const M = {}; const row = (k, s) => k.split(' ').forEach((c, i) => M[c] = s.split(' ')[i]);
row('ア イ ウ エ オ カ キ ク ケ コ サ シ ス セ ソ タ チ ツ テ ト ナ ニ ヌ ネ ノ', 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no');
row('ハ ヒ フ ヘ ホ マ ミ ム メ モ ヤ ユ ヨ ラ リ ル レ ロ ワ ヴ', 'ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa vu');
row('ガ ギ グ ゲ ゴ ザ ジ ズ ゼ ゾ ダ ヂ ヅ デ ド バ ビ ブ ベ ボ パ ピ プ ペ ポ', 'ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po');
const Y = { ャ: 'a', ュ: 'u', ョ: 'o' }, V = { ァ: 'a', ィ: 'i', ゥ: 'u', ェ: 'e', ォ: 'o' }, L = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' };
export function reading(k) {
  const o = []; let dbl = false;
  for (let i = 0; i < k.length; i++) {
    const c = k[i], n = k[i + 1]; let s;
    if (c === 'ー') { if (o.length) o[o.length - 1] = o.at(-1).replace(/[aiueo]$/, v => L[v]); continue; }
    if (c === 'ッ') { dbl = true; continue; }
    if (c === 'ン') { if (o.length) o[o.length - 1] += 'n'; else o.push('n'); continue; }
    if (c === '・') { o.push('·'); continue; }
    s = M[c]; if (!s) continue;
    if (Y[n]) { s = /^(sh|ch|j)/.test(s) ? s.slice(0, -1) + Y[n] : s.slice(0, -1) + 'y' + Y[n]; i++; }
    else if (V[n]) { s = s === 'u' ? 'w' + V[n] : s === 'i' ? 'y' + V[n] : s === 'ku' || s === 'gu' ? s[0] + 'w' + V[n] : s.slice(0, -1) + V[n]; i++; }
    if (dbl) { if (o.length) o[o.length - 1] += s.startsWith('ch') ? 't' : s[0]; dbl = false; }
    o.push(s);
  }
  return o.join('-').replace(/-·-/g, ' · ');
}
