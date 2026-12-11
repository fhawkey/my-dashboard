/* Tabs. Each tab is a section with id p-<name>; the URL hash remembers the open tab. */
import { $ } from './util.js';

export const TABS = ['today', 'subjects', 'study', 'homework', 'exams', 'progress', 'prefs'];
const OLD = {overview:'today', learn:'subjects', topics:'subjects', history:'progress', more:'prefs'};
let guard = t => t, navFor = t => t;
export const setGuard = f => { guard = f; };      // lets the study session redirect or end itself
export const setNavFor = f => { navFor = f; };    // which tab button lights up for hidden panes

export function go(t, push) {
  t = OLD[t] || t;
  t = guard(TABS.includes(t) ? t : 'today');
  TABS.forEach(x => { $('p-' + x).hidden = x !== t; });
  const lit = navFor(t);
  document.querySelectorAll('.navrow [data-go]').forEach(b => b.setAttribute('aria-selected', b.dataset.go === lit));
  if (push !== false && t !== 'study') { try { history.replaceState(null, '', '#' + t); } catch (_) {} }
  window.scrollTo({top:0});
}
export function initRouter() {
  document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) go(b.dataset.go); });
  window.addEventListener('hashchange', () => go(location.hash.slice(1), false));
}
