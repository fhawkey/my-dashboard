/* Settings tab: weekly target, new cards per day, backup and restore. */
import { $ } from '../util.js';
import { S, put, putAll, putPrefs, refresh, replaceS, setStatus } from '../store.js';

export function renderPrefs() { if (document.activeElement !== $('setTarget')) $('setTarget').value = S.prefs.target || 12; $('newPer').value = String(S.prefs.newPerDay || 15); }
export function initSettings() {
  $('setTarget').addEventListener('change', e => { S.prefs.target = Math.max(1, +e.target.value || 12); putPrefs(); refresh(); });
  $('newPer').addEventListener('change', e => { S.prefs.newPerDay = +e.target.value; putPrefs(); refresh(); });
  $('bkCopy').addEventListener('click', async () => {
    const t = JSON.stringify(S); $('bkText').value = t;
    try { await navigator.clipboard.writeText(t); setStatus('Backup copied.'); } catch (e) { $('bkText').select(); setStatus('Backup is in the box; copy it from there.'); }
  });
  $('bkLoad').addEventListener('click', () => {
    try {
      const o = JSON.parse($('bkText').value); if (!Array.isArray(o.hw) || !Array.isArray(o.sess)) throw 0;
      S.hw.forEach(h => put('h-' + h.id, null)); S.sess.forEach(s => put('s-' + s.id, null)); S.my.forEach(c => put('c-' + c.id, null));
      replaceS(o); putAll(); refresh(); setStatus('Backup restored.');
    } catch (e) { setStatus('That doesn’t look like a backup from this page.'); }
  });
}
