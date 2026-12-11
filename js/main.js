/* Starts the page: wires up each tab, draws everything, then connects saved data. */
import { onRefresh, refresh, migrateKnown, connect } from './store.js';
import { go, initRouter } from './router.js';
import { animateCounts } from './motion.js';
import { renderHeader, renderToday, topicOpts, initToday } from './views/today.js';
import { renderSubjects, initSubjects } from './views/subjects.js';
import { initStudy } from './views/study.js';
import { renderHw, initHomework } from './views/homework.js';
import { renderExams, initExams } from './views/exams.js';
import { renderProgress, initProgress } from './views/progress.js';
import { renderPrefs, initSettings } from './views/settings.js';

onRefresh(() => { renderHeader(); renderToday(); renderSubjects(); renderHw(); renderExams(); renderProgress(); renderPrefs(); topicOpts(); animateCounts(); });

initRouter(); initToday(); initSubjects(); initStudy(); initHomework(); initExams(); initProgress(); initSettings();
migrateKnown();
const h0 = location.hash.slice(1);
refresh();
go(h0, false);
connect().catch(() => {});
