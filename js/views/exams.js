/* Exams tab: the nine 2028 papers with editable dates. */
import { $, esc, parseISO, dayDiff } from '../util.js';
import { SUBJ } from '../course.js';
import { S, putPrefs, refresh } from '../store.js';
import { examList, nextExam } from '../derive.js';

let exEdit = null;
export function renderExams() {
  const L = examList(), set = L.filter(e => e.d).length, editing = exEdit ?? set === 0, nx = nextExam();
  $('exEdit').textContent = editing ? 'Done' : 'Edit dates'; $('exEdit').hidden = set === 0 && exEdit === null;
  $('exList').innerHTML = L.map(e => {
    const n = e.d ? dayDiff(e.d) : null, dt = e.d ? parseISO(e.d) : null;
    return `<li class="ex ${n !== null && n < 0 ? 'past' : ''} ${nx && nx.id === e.id ? 'next' : ''}" style="--c:var(--${e.k})">
      <div class="d ${e.d ? '' : 'none'}">${e.d ? dt.getDate() + `<small>${dt.toLocaleDateString('en-GB', {weekday:'short'}) + ' ' + dt.toLocaleDateString('en-GB', {month:'short'})}</small>` : 'Date?'}</div>
      <div class="p">${SUBJ[e.k].name} ${esc(e.p)}</div>
      <div class="s">${e.s ? e.s + ' · ' : ''}${e.len}${n === null ? '' : n < 0 ? ' · done' : n === 0 ? ' · <b>today</b>' : ` · <b>${n} day${n === 1 ? '' : 's'}</b>`}</div>
      ${editing ? `<div class="ed"><input type="date" data-exd="${e.id}" value="${esc(e.d || '')}" min="2027-09-01" max="2028-07-31" aria-label="${SUBJ[e.k].name} ${esc(e.p)} date"><select data-exs="${e.id}" aria-label="Session"><option value="">AM/PM</option><option ${e.s === 'AM' ? 'selected' : ''}>AM</option><option ${e.s === 'PM' ? 'selected' : ''}>PM</option></select></div>` : ''}</li>`;
  }).join('');
  $('exNote').textContent = set < 9 ? `${9 - set} of 9 papers still need a date. Copy them from your school's exam timetable.` : '';
}
export function initExams() {
  $('exEdit').addEventListener('click', () => { const set = examList().filter(e => e.d).length; exEdit = !(exEdit ?? set === 0); renderExams(); });
  $('exList').addEventListener('change', e => {
    const id = e.target.dataset.exd || e.target.dataset.exs; if (!id) return; if (exEdit === null) exEdit = true;
    const cur = {...(S.prefs.exams[id] || {})}; if (e.target.dataset.exd) cur.d = e.target.value; else cur.s = e.target.value;
    S.prefs.exams = {...S.prefs.exams, [id]:cur}; putPrefs(); refresh();
    document.querySelector(`[data-${e.target.dataset.exd ? 'exd' : 'exs'}="${id}"]`)?.focus();
  });
}
