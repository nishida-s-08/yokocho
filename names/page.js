import { toKana, known } from '../src/names.js'; import { reading } from './reading.js';
const $ = s => document.querySelector(s), n = $('#n'), big = $('#big'), b = $('#big b'); let k = '';
function show() {
  const v = n.value.trim(), latin = /^[\p{Script=Latin}\p{M}\s.'’\-]+$/u.test(v); k = latin ? toKana(v) : '';
  $('#out').style.visibility = k ? '' : 'hidden'; if (!k) return;
  const r = reading(k); $('#read').textContent = k + '  ' + r + (known(v) ? '' : ' (from the letters)'); $('#read').lang = 'ja'; $('#go').href = '../?lang=en#n=' + encodeURIComponent(v);
  b.textContent = k; b.style.fontSize = Math.min(64, 272 / (k.length * 1.04)) + 'px'; $('#copy').textContent = 'Copy katakana';
}
n.addEventListener('input', show); n.addEventListener('focus', () => n.select()); $('#f').addEventListener('submit', e => { e.preventDefault(); if (k) location.href = $('#go').href; });
$('#copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(k); $('#copy').textContent = 'Copied'; } catch { $('#copy').textContent = k; } }); show();
