/* Homework tab: add, tick off and delete tasks. */
import { $, esc, fmtDay, dayDiff, uid, iso, addDays, today } from '../util.js';
import { SUBJ } from '../course.js';
import { S, put, refresh } from '../store.js';
import { selOpts } from './today.js';
import { initImporter } from './importer.js';

let filter = 'todo';
export function renderHw() {
  const list = S.hw.filter(h => filter === 'done' ? h.done : !h.done).sort((a, b) => filter === 'done' ? b.due.localeCompare(a.due) : a.due.localeCompare(b.due));
  $('hwList').innerHTML = list.length ? list.map(h => {
    const n = dayDiff(h.due), cls = !h.done && n < 0 ? 'late' : !h.done && n <= 2 ? 'soon' : '';
    const when = n === 0 ? 'Due today' : n === 1 ? 'Due tomorrow' : n < 0 ? `${-n} day${n === -1 ? '' : 's'} late` : `Due ${fmtDay(h.due)}`;
    return `<li class="${h.done ? 'done' : ''}" data-id="${esc(h.id)}"><input type="checkbox" aria-label="Done" ${h.done ? 'checked' : ''}><span class="t">${esc(h.title)}</span><span class="due ${h.done ? '' : cls}">${h.done ? fmtDay(h.due) : when}</span><span class="m"><span class="sw" style="--c:var(--${esc(h.subj)})"></span>${esc(SUBJ[h.subj]?.name || '')}${h.src ? ' · from ' + esc(h.src) : ''}<button class="ghost x" data-del type="button" aria-label="Delete ${esc(h.title)}">Delete</button></span></li>`;
  }).join('') : `<li class="empty" style="display:block">${filter === 'todo' ? 'Nothing to do. Add a task above or import from Satchel One.' : 'Nothing completed yet.'}</li>`;
}
export function initHomework() {
  selOpts($('hSubj'), 'ma'); $('hDue').value = iso(addDays(today(), 7));
  $('fHw').addEventListener('submit', e => { e.preventDefault(); const h = {id:uid(), subj:$('hSubj').value, title:$('hTitle').value.trim(), due:$('hDue').value, done:false}; if (!h.title) return; S.hw.push(h); put('h-' + h.id, h); $('hTitle').value = ''; refresh(); });
  $('hwList').addEventListener('change', e => { const li = e.target.closest('li'), h = li && S.hw.find(x => x.id === li.dataset.id); if (!h) return; h.done = e.target.checked; put('h-' + h.id, h); refresh(); });
  $('hwList').addEventListener('click', e => { if (!e.target.closest('[data-del]')) return; const id = e.target.closest('li').dataset.id; S.hw = S.hw.filter(x => x.id !== id); put('h-' + id, null); refresh(); });
  $('hwSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; filter = b.dataset.f; $('hwSeg').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderHw(); });
  initImporter();
}
