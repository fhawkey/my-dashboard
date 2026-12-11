/* Exams tab: a timeline of dated papers, a short list of papers still missing a date, and a date editor. */
import { $, esc, parseISO, dayDiff } from '../util.js';
import { SUBJ, KEYS } from '../course.js';
import { S, putPrefs, refresh } from '../store.js';
import { examList, nextExam } from '../derive.js';

let exEdit = null;
const parts = e => { const [a, b] = e.p.split(': '); return {name:`${SUBJ[e.k].name} ${a}`, paper:a, sub:b || ''}; };

function editor(L) {
  return KEYS.map(k => `<li class="exg"><h4><span class="sw" style="--c:var(--${k})"></span>${SUBJ[k].name}</h4>` + L.filter(e => e.k === k).map(e => {
    const n = parts(e);
    return `<div class="exe"><span>${esc(n.paper)}${n.sub ? `<small>${esc(n.sub)}</small>` : ''}</span>
      <input type="date" data-exd="${e.id}" value="${esc(e.d || '')}" min="2027-09-01" max="2028-07-31" aria-label="${esc(n.name)} date">
      <select data-exs="${e.id}" aria-label="${esc(n.name)} session"><option value="">AM/PM</option><option ${e.s === 'AM' ? 'selected' : ''}>AM</option><option ${e.s === 'PM' ? 'selected' : ''}>PM</option></select></div>`;
  }).join('') + '</li>').join('');
}

export function renderExams() {
  const L = examList(), dated = L.filter(e => e.d), set = dated.length, editing = exEdit ?? set === 0, nx = nextExam();
  $('exEdit').textContent = editing ? 'Done' : 'Edit dates'; $('exEdit').hidden = set === 0 && exEdit === null;
  $('exList').className = editing ? 'exedit' : 'exl';
  if (editing) {
    $('exList').innerHTML = editor(L); $('exMissing').innerHTML = '';
    $('exNote').textContent = 'Copy the dates from your school’s exam timetable. They save as you type.';
    return;
  }
  $('exList').innerHTML = dated.map(e => {
    const n = dayDiff(e.d), dt = parseISO(e.d), p = parts(e);
    const left = n < 0 ? 'Done' : n === 0 ? 'Today' : `${n} day${n === 1 ? '' : 's'}`;
    return `<li class="${n < 0 ? 'past' : ''} ${nx && nx.id === e.id ? 'next' : ''}" style="--c:var(--${e.k})">
      <span class="d">${dt.getDate()}<small>${dt.toLocaleDateString('en-GB', {month:'short'})}</small></span>
      <span class="p">${esc(p.name)}<small>${[dt.toLocaleDateString('en-GB', {weekday:'short'}), e.s, p.sub, e.len].filter(Boolean).map(esc).join(' · ')}</small></span>
      <span class="left">${left}</span></li>`;
  }).join('');
  const miss = KEYS.map(k => [k, L.filter(e => e.k === k && !e.d)]).filter(([, m]) => m.length);
  $('exMissing').innerHTML = miss.length ? `<div class="panel missing"><div><b>${9 - set} paper${9 - set === 1 ? '' : 's'} still need${9 - set === 1 ? 's' : ''} a date</b>
    <p>${miss.map(([k, m]) => `<span><span class="sw" style="--c:var(--${k})"></span>${SUBJ[k].name}: ${m.map(e => esc(parts(e).paper)).join(', ')}</span>`).join('')}</p></div>
    <button type="button" class="ghost x" id="exAdd">Add dates</button></div>` : '';
  $('exNote').textContent = '';
}
export function initExams() {
  const toggle = () => { const set = examList().filter(e => e.d).length; exEdit = !(exEdit ?? set === 0); renderExams(); };
  $('exEdit').addEventListener('click', toggle);
  $('exMissing').addEventListener('click', e => { if (e.target.id === 'exAdd') { exEdit = true; renderExams(); } });
  $('exList').addEventListener('change', e => {
    const id = e.target.dataset.exd || e.target.dataset.exs; if (!id) return; if (exEdit === null) exEdit = true;
    const cur = {...(S.prefs.exams[id] || {})}; if (e.target.dataset.exd) cur.d = e.target.value; else cur.s = e.target.value;
    S.prefs.exams = {...S.prefs.exams, [id]:cur}; putPrefs(); refresh();
    document.querySelector(`[data-${e.target.dataset.exd ? 'exd' : 'exs'}="${id}"]`)?.focus();
  });
}
