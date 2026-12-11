/* A flashcard session: type an answer, reveal, rate yourself; then a summary. */
import { $, esc, T0 } from '../util.js';
import { SUBJ, topicRef } from '../course.js';
import { S, putSrs, putStats, refresh, label, topicLabel } from '../store.js';
import { buildQueue, schedule, isNew, dayStat, ivl } from '../srs.js';
import { go, setGuard, setNavFor } from '../router.js';
import { openTopic } from './subjects.js';
import { logSession } from './today.js';

let ss = null, lastSum = null;
const view = v => { $('lSess').hidden = v !== 'sess'; $('lDone').hidden = v !== 'done'; };

/* sc: 'mix', a subject key or 't:<topic>'; from: the tab to return to */
export function startSession(sc, from) {
  const q = buildQueue(sc); if (!q.length) return;
  ss = {q, total:q.length, seen:new Set, ok:0, n:0, again:{}, topics:{}, start:Date.now(), rev:false, typed:''};
  lastSum = {from:from || 'today'}; view('sess'); go('study'); renderCard();
}
function renderCard() {
  const c = ss.q[0];
  $('sProg').style.width = (ss.total - new Set(ss.q.map(x => x.id)).size) / ss.total * 100 + '%';
  $('sLeft').textContent = ss.q.length + ' left';
  $('sChip').innerHTML = `<span class="sw" style="--c:var(--${c.k})"></span>${SUBJ[c.k].name} · ${esc(topicLabel(c.topic))}${isNew(c) ? '&nbsp;· <b>new</b>' : ''}`;
  $('sQ').textContent = c.q;
  $('sType').hidden = ss.rev; $('sReveal').hidden = ss.rev; $('sAns').hidden = !ss.rev;
  if (!ss.rev) { $('sIn').value = ss.typed; setTimeout(() => $('sIn').focus({preventScroll:true}), 0); }
  else {
    $('sYours').hidden = !ss.typed.trim(); $('sYours').textContent = 'You wrote: ' + ss.typed; $('sA').textContent = c.a;
    [1, 2, 3, 4].forEach(g => { $('r' + g).querySelector('small').textContent = ivl(schedule(c, g).i); });
    $('r3').focus({preventScroll:true});
  }
}
function reveal() { if (!ss || ss.rev) return; ss.typed = $('sIn').value; ss.rev = true; renderCard(); }
function rate(g) {
  if (!ss || !ss.rev) return;
  const c = ss.q.shift(), wasNew = isNew(c);
  S.srs = {...S.srs, [c.id]:schedule(c, g)};
  const d = T0(), st = {...dayStat(d)}; st.n++; if (g >= 3) st.ok++; if (wasNew) st.nw++;
  S.stats = {days:{...S.stats.days, [d]:st}}; putSrs(); putStats();
  if (!ss.seen.has(c.id)) { ss.seen.add(c.id); ss.n++; if (g >= 3) ss.ok++; }
  ss.topics[c.topic] = (ss.topics[c.topic] || 0) + 1;
  if (g === 1) { ss.again[c.topic] = (ss.again[c.topic] || 0) + 1; ss.q.splice(Math.min(3, ss.q.length), 0, c); }
  ss.rev = false; ss.typed = '';
  if (ss.q.length) renderCard(); else endSession();
}
function endSession() {
  if (!ss) return;
  const mins = Math.max(1, Math.round((Date.now() - ss.start) / 60000));
  const top = Object.entries(ss.topics).sort((a, b) => b[1] - a[1])[0];
  lastSum = {...lastSum, mins, topic:top?.[0], logged:false};
  const weak = Object.entries(ss.again).sort((a, b) => b[1] - a[1]).slice(0, 4);
  $('dTitle').textContent = ss.n ? `${ss.n} cards, ${Math.round(ss.ok / ss.n * 100)}% remembered first time` : 'Session ended';
  $('dWeak').innerHTML = weak.length ? '<h4 style="margin-top:18px">Look at these again</h4><ul class="clist">' + weak.map(([id, n]) => { const r = topicRef(id); return `<li><button type="button" class="ghost x" data-open="${id}">${esc(SUBJ[r.k].name)} · ${esc(label(r.k, r.t))}</button><em>${n} forgotten</em></li>`; }).join('') + '</ul><p class="note">Blurt these topics, then try a few exam questions on them.</p>' : '<p class="note">No cards forgotten. Nice work.</p>';
  $('dLog').disabled = !top; $('dLog').textContent = top ? `Add ${mins} min to your revision chart` : 'Add to chart';
  ss = null; view('done'); refresh();
}

export function initStudy() {
  /* the study pane only opens with a session or its summary; leaving it ends the session */
  setGuard(t => { if (t === 'study' && !ss && $('lDone').hidden) return 'today'; if (t !== 'study') ss = null; return t; });
  setNavFor(t => t === 'study' ? (lastSum?.from === 'subjects' ? 'subjects' : 'today') : t);
  $('sReveal').addEventListener('click', reveal);
  $('sIn').addEventListener('input', e => { if (ss) ss.typed = e.target.value; });
  $('sIn').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); reveal(); } });
  document.querySelector('.rate').addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) rate(+b.dataset.g); });
  document.addEventListener('keydown', e => {
    if (!ss || $('p-study').hidden || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
    if (!ss.rev && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); reveal(); }
    else if (ss.rev && ['1', '2', '3', '4'].includes(e.key)) { e.preventDefault(); rate(+e.key); }
  });
  $('sEnd').addEventListener('click', endSession);
  $('dBack').addEventListener('click', () => { view('sess'); go(lastSum?.from || 'today'); });
  $('dLog').addEventListener('click', () => {
    if (!lastSum?.topic || lastSum.logged) return;
    logSession({subj:topicRef(lastSum.topic).k, topic:lastSum.topic, mins:lastSum.mins, kind:'Flashcards'});
    lastSum.logged = true; $('dLog').disabled = true; $('dLog').textContent = 'Added to your chart'; refresh();
  });
  $('dWeak').addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (!b) return; view('sess'); go('subjects'); openTopic(b.dataset.open); });
}
