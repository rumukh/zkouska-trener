/* Zkouška trenér – vanilla JS, no build step. Data: window.QUESTIONS from data.js */
(() => {
'use strict';
const QS = window.QUESTIONS || [];
const DQ = window.DIAG || [], chapters = window.DIAG_CHAPTERS || [];
const PDF = 'diagnostika-analyza-tela-cz-v7.pdf';
const byId = Object.fromEntries([...QS,...DQ].map(q => [q.id, q]));
const $ = s => document.querySelector(s);
const app = $('#app');

/* ---------- i18n ---------- */
const T = {
  cs: {
    diag:'Diagnostika', diagD:'Analýza těla · příručka a trénink', read:'Otevřít příručku', pdf:'Stáhnout PDF k tisku', practice:'Procvičit',
    cases:'Nové úlohy', casesD:'Až 5 situací bez opakování. Po odpovědi si můžeš otevřít příslušné schéma.',
    study:'Příručka', plate:'Ukázat schéma', row:'řádek', print:'Tisk', close:'Zavřít', enlarge:'Zvětšit schéma', shrink:'Celé schéma',
    diagNote:'Úlohy podle příručky, nikoli oficiální test. Pozorování samo o sobě nestačí ke stanovení diagnózy.',
    diagBack:'Zpět na diagnostiku', mixed:'Smíšený trénink', retryD:'Zopakovat chyby', chapters:'Kapitoly',
    appName:'Zkouška trenér', settings:'Nastavení', uiLang:'Jazyk aplikace', subtitles:'Ruský překlad pod textem',
    subtitlesHint:'Pod každou otázkou a odpovědí se zobrazí ruský překlad.', explLang:'Jazyk vysvětlení', sound:'Zvuky',
    reset:'Smazat můj postup', resetQ:'Opravdu smazat celý postup?',
    hello:'Ahoj! Připravíme se na zkoušku?', all:'Vše', anat:'Anatomie', pp:'První pomoc',
    mastered:'zvládnuto', learning:'učím se', fresh:'nové', weak:'chyby',
    dailyT:'Denní trénink', dailyD:'10 otázek na opakování i nové učivo',
    freshT:'Jen nové otázky', freshD:'Po 10 bez opakování, s vysvětlením po každé odpovědi.',
    covered:'Všechny vybrané otázky jsou zodpovězené.', remaining:'Zbývá', moreFresh:'Pokračovat', answered:'Zodpovězeno',
    blitzT:'Blesk 60 s', blitzD:'Kolik správných odpovědí stihneš za minutu?',
    examT:'Zkouška nanečisto', examD:'Celý test A nebo B jako na zkoušce, vysvětlení až na konci',
    mistakesT:'Oprava chyb', mistakesD:'Jen otázky, ve kterých jsi chyboval(a)',
    browseT:'Prohlížet vše', browseD:'Otázky se správnou odpovědí a vysvětlením',
    noMistakes:'Žádné chyby k opravě 🎉', correct:'Správně!', wrong:'Špatně', rightIs:'Správná odpověď:',
    next:'Další', finish:'Výsledek', home:'Domů', again:'Znovu', score:'Skóre', reviewWrong:'Tvoje chyby',
    passed:'PROSPĚL', failed:'NEPROSPĚL', passHint:'Hranice úspěchu nanečisto: 80 %', timeUp:'Čas vypršel!',
    combo:'série', best:'Rekord', points:'bodů', memo:'Zapamatuj si', noteKey:'Poznámka ke klíči',
    question:'Otázka', of:'z', shareHint:'Pokrok se ukládá jen v tomto prohlížeči.', showRu:'RU', exam:'Test',
    src:'v testu', perfect:'Bez chyby!', good:'Dobrá práce!', keep:'Ještě potrénuj, jde to!', level:'Úroveň'
  },
  ru: {
    diag:'Диагностика', diagD:'Анализ тела · методичка и тренировка', read:'Открыть методичку', pdf:'Скачать PDF для печати', practice:'Тренировка',
    cases:'Новые задания', casesD:'До 5 ситуаций без повторов. После ответа можно открыть нужную схему.',
    study:'Методичка', plate:'Показать схему', row:'строка', print:'Печать', close:'Закрыть', enlarge:'Увеличить схему', shrink:'Схема целиком',
    diagNote:'Это задания по методичке, не экзаменационные вопросы. Одного наблюдения недостаточно для постановки диагноза.',
    diagBack:'К разделу диагностики', mixed:'Смешанная тренировка', retryD:'Повторить ошибки', chapters:'Темы',
    appName:'Тренажёр к экзамену', settings:'Настройки', uiLang:'Язык интерфейса', subtitles:'Русский подстрочный перевод',
    subtitlesHint:'Под каждым вопросом и ответом будет русский перевод.', explLang:'Язык объяснений', sound:'Звуки',
    reset:'Сбросить мой прогресс', resetQ:'Точно сбросить весь прогресс?',
    hello:'Привет! Готовимся к экзамену?', all:'Всё', anat:'Анатомия', pp:'Первая помощь',
    mastered:'выучено', learning:'учу', fresh:'новые', weak:'ошибки',
    dailyT:'Ежедневная тренировка', dailyD:'10 вопросов на повторение и изучение нового',
    freshT:'Только новые', freshD:'По 10 без повторов. После каждого ответа — объяснение.',
    covered:'Все вопросы в этой подборке пройдены.', remaining:'Осталось', moreFresh:'Продолжить', answered:'Пройдено',
    blitzT:'Блиц 60 с', blitzD:'Сколько верных ответов успеешь за минуту?',
    examT:'Пробный экзамен', examD:'Весь тест A или B как на экзамене, объяснения в конце',
    mistakesT:'Работа над ошибками', mistakesD:'Только вопросы, где были ошибки',
    browseT:'Просмотр всех', browseD:'Вопросы с правильным ответом и объяснением',
    noMistakes:'Ошибок для исправления нет 🎉', correct:'Верно!', wrong:'Неверно', rightIs:'Правильный ответ:',
    next:'Дальше', finish:'Итог', home:'На главную', again:'Ещё раз', score:'Счёт', reviewWrong:'Твои ошибки',
    passed:'СДАНО (PROSPĚL)', failed:'НЕ СДАНО (NEPROSPĚL)', passHint:'Условный порог: 80 %', timeUp:'Время вышло!',
    combo:'серия', best:'Рекорд', points:'очков', memo:'Запомни', noteKey:'Примечание к ключу',
    question:'Вопрос', of:'из', shareHint:'Прогресс хранится только в этом браузере.', showRu:'RU', exam:'Тест',
    src:'в тесте', perfect:'Без ошибок!', good:'Хорошая работа!', keep:'Ещё потренируйся, получится!', level:'Уровень'
  }
};

/* ---------- state ---------- */
const KEY = 'zkouska-trener-v1';
const defaults = { ui: (navigator.language||'').startsWith('ru') ? 'ru' : 'cs', subs: null, expl: null, sound: true,
  subj: 'all', xp: 0, streak: 0, lastDay: '', best: 0, cards: {} };
let S;
try { S = Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { S = { ...defaults }; }
if (S.subs === null) S.subs = S.ui === 'ru';
if (S.expl === null) S.expl = S.ui;
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const t = k => (T[S.ui] || T.cs)[k] || k;

/* Leitner box per question: 0 new, 1..5 */
const card = id => S.cards[id] || (S.cards[id] = { box: 0, seen: 0, wrong: 0, due: 0 });
const DAY = 864e5, INTERVALS = [0, 0, DAY, 3 * DAY, 7 * DAY, 16 * DAY];
function grade(id, ok) {
  const c = card(id); c.seen++;
  if (ok) c.box = Math.min(5, c.box + 1); else { c.box = 1; c.wrong++; }
  c.due = Date.now() + INTERVALS[c.box];
  save();
}
const today = () => new Date().toISOString().slice(0, 10);
function touchStreak() {
  const d = today(); if (S.lastDay === d) return;
  const y = new Date(Date.now() - DAY).toISOString().slice(0, 10);
  S.streak = S.lastDay === y ? S.streak + 1 : 1; S.lastDay = d; save();
}

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pool = () => QS.filter(q => S.subj === 'all' || q.subj === S.subj);
const ruLine = ru => S.subs && ru ? `<span class="ru">${esc(ru)}</span>` : '';
const subjName = s => t(s);
function srcLabel(q) {
  if (q.subj === 'diag') return `${chapterName(q.ch)} · ${t('row')} ${q.row}`;
  return q.src.map(s => `${t('exam')} ${s[0]} · ${s.slice(1)}`).join(', ');
}
function hud() { $('#xp').textContent = S.xp; $('#streak').textContent = S.streak; }
function level() { return 1 + Math.floor(Math.sqrt(S.xp / 50)); }

/* sound (tiny WebAudio beeps) */
let ac;
function beep(ok) {
  if (!S.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator(), g = ac.createGain(); o.connect(g); g.connect(ac.destination);
    const now = ac.currentTime; o.type = ok ? 'triangle' : 'sawtooth';
    o.frequency.setValueAtTime(ok ? 660 : 220, now); if (ok) o.frequency.setValueAtTime(990, now + .08);
    g.gain.setValueAtTime(.12, now); g.gain.exponentialRampToValueAtTime(.001, now + (ok ? .25 : .3));
    o.start(now); o.stop(now + .3);
  } catch {}
}
function floatText(txt, el) {
  const r = el.getBoundingClientRect(), f = document.createElement('div');
  f.className = 'float'; f.textContent = txt; f.style.left = (r.right - 70) + 'px'; f.style.top = (r.top) + 'px';
  document.body.appendChild(f); setTimeout(() => f.remove(), 900);
}
function confetti() {
  const c = document.createElement('canvas'); c.id = 'confetti'; document.body.appendChild(c);
  const x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const P = Array.from({ length: 120 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * .5,
    vx: (Math.random() - .5) * 3, vy: 2 + Math.random() * 3, r: 4 + Math.random() * 5, h: Math.random() * 360 }));
  let n = 0; (function f() { x.clearRect(0, 0, c.width, c.height);
    P.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .04; x.fillStyle = `hsl(${p.h} 80% 55%)`; x.fillRect(p.x, p.y, p.r, p.r * .6); });
    if (++n < 180) requestAnimationFrame(f); else c.remove(); })();
}

/* ---------- home ---------- */
function stats(list) {
  let m = 0, l = 0, w = 0;
  list.forEach(q => { const c = S.cards[q.id]; if (!c || !c.seen) return; if (c.box >= 4) m++; else l++; if (c.box <= 1 && c.wrong) w++; });
  return { m, l, n: list.length - m - l, w, total: list.length };
}
function home() {
  if (location.hash === '#diagnostika') history.replaceState(null,'',location.pathname+location.search);
  stopTimer(); R = null; hud();
  const st = stats(pool());
  const pct = v => (100 * v / Math.max(1, st.total)).toFixed(1) + '%';
  const subjBtn = (k, e) => `<button class="subj ${S.subj === k ? 'on' : ''}" data-subj="${k}"><span class="e">${e}</span>${t(k)}</button>`;
  const variants = [...new Set(pool().flatMap(q => q.src.map(s => q.subj + ':' + s[0])))].sort();
  app.innerHTML = `
    <h1>${t('hello')}</h1>
    <div class="muted small">${t('level')} ${level()} · ${t('best')} ⚡ ${S.best}</div>
    ${DQ.length ? `<a href="#diagnostika" class="diagEntry"><div><b>${t('diag')}</b><span>${t('diagD')}</span></div><strong>${stats(DQ).total-stats(DQ).n}/${DQ.length} ›</strong></a>` : ''}
    <div class="subjects">${subjBtn('all', '📚')}${subjBtn('anat', '🦴')}${subjBtn('pp', '🚑')}</div>
    <div class="card">
      <div style="margin-bottom:8px"><b>${t('answered')}: ${st.total - st.n} / ${st.total}</b></div>
      <div class="bar"><i style="width:${pct(st.m)};background:var(--ok)"></i><i style="width:${pct(st.l)};background:var(--brand2)"></i></div>
      <div class="legend"><span><b style="background:var(--ok)"></b>${st.m} ${t('mastered')}</span>
        <span><b style="background:var(--brand2)"></b>${st.l} ${t('learning')}</span>
        <span><b style="background:var(--line)"></b>${st.n} ${t('fresh')}</span>
        <span>❗ ${st.w} ${t('weak')}</span></div>
    </div>
    <div class="modes">
      <button class="mode" data-go="fresh" ${st.n ? '' : 'disabled'}><span class="e">${st.n ? '➜' : '✓'}</span><div><b>${t('freshT')}</b><span>${t(st.n ? 'freshD' : 'covered')}</span></div><span class="badge">${st.n}</span></button>
      <button class="mode" data-go="daily"><span class="e">🎯</span><div><b>${t('dailyT')}</b><span>${t('dailyD')}</span></div></button>
      <button class="mode" data-go="blitz"><span class="e">⚡</span><div><b>${t('blitzT')}</b><span>${t('blitzD')}</span></div></button>
      <div class="mode" style="display:block"><div style="display:flex;gap:12px;align-items:center"><span class="e">📝</span><div><b>${t('examT')}</b><span>${t('examD')}</span></div></div>
        <div class="variants">${variants.map(v => { const [s, l] = v.split(':'); return `<button class="chip" data-exam="${v}">${t(s)} ${l}</button>`; }).join('')}</div></div>
      <button class="mode" data-go="mistakes"><span class="e">🩹</span><div><b>${t('mistakesT')}</b><span>${t('mistakesD')}</span></div>${st.w ? `<span class="badge">${st.w}</span>` : ''}</button>
      <button class="mode" data-go="browse"><span class="e">📖</span><div><b>${t('browseT')}</b><span>${t('browseD')}</span></div></button>
    </div>
    <div class="footer">${t('shareHint')}<br>${QS.length} ${S.ui === 'ru' ? 'вопросов' : 'otázek'} · <a href="https://github.com/rumukh/zkouska-trener">GitHub</a></div>`;
  app.querySelectorAll('[data-subj]').forEach(b => b.onclick = () => { S.subj = b.dataset.subj; save(); home(); });
  app.querySelectorAll('[data-go]').forEach(b => b.onclick = () => start(b.dataset.go));
  app.querySelectorAll('[data-exam]').forEach(b => b.onclick = () => start('exam', b.dataset.exam));
  scrollTo(0, 0);
}

/* ---------- practical diagnostics: independent from the exam pool ---------- */
const chapterName = n => chapters[n-1][S.ui==='ru'?2:1];
const missed = q => S.cards[q.id]?.wrong && S.cards[q.id].box===1;
function diagnosticHub(){
  stopTimer(); R=null; hud();
  const left=DQ.filter(unseen).length, errors=DQ.filter(missed).length;
  app.innerHTML=`<button id="backHome" class="chip">‹ ${t('home')}</button>
    <h1>${t('diag')} · ${S.ui==='ru'?'Анализ тела':'Analýza těla'}</h1>
    <p class="muted small">${t('diagNote')}</p>
    <div class="card diagStart">
      <b>${t('answered')}: ${DQ.length-left} / ${DQ.length}</b>
      <div class="bar"><i style="background:var(--brand2);width:${100*(1-left/DQ.length)}%"></i></div>
      <button class="primary" data-guide="0">${t('read')} · CZ</button>
      <a class="chip pdf" href="${PDF}" download>${t('pdf')} · CZ ↓</a>
      <button class="secondary" data-drill="new" ${left?'':'disabled'}>${left?t('cases')+' · '+left+' →':'✓ '+t('covered')}</button>
      ${left?`<p class="muted small">${t('casesD')}</p>`:''}
      <div class="diagBtns"><button class="chip" data-drill="mix">${t('mixed')} · 5</button>
        ${errors?`<button class="chip" data-drill="errors">${t('retryD')} · ${errors}</button>`:''}</div>
    </div>
    <h2>${t('chapters')}</h2>`+chapters.map(([id],i)=>{
      const n=i+1, items=DQ.filter(q=>q.ch===n);
      return `<div class="card diagChapter"><img class="diagPic" data-guide="${n}" src="img/nahled-${id}.webp" alt="" width="96" height="96">
        <b>${n}. ${chapterName(n)}</b><span class="muted small">${items.length-items.filter(unseen).length} / ${items.length}</span>
        <div class="diagBtns"><button class="chip" data-guide="${n}">${t('study')}</button><button class="chip" data-drill="${n}">${t('practice')} →</button></div></div>`;
    }).join('');
  $('#backHome').onclick=home;
  app.querySelectorAll('[data-drill]').forEach(b=>b.onclick=()=>start('diag',Number(b.dataset.drill)||b.dataset.drill));
  bindGuide();scrollTo(0,0);
}
function bindGuide(){
  app.querySelectorAll('[data-guide]').forEach(b=>b.onclick=()=>openGuide(+b.dataset.guide,+b.dataset.row));
}
function openGuide(ch,row){
  const guide=$('#guide'), frame=$('#guidePage');
  $('#guideTitle').textContent=ch?chapterName(ch)+(row?` · ${t('row')} ${row}`:''):t('study');
  $('#guidePrint').textContent=t('print'); $('#guideClose').textContent=t('close');
  $('#guideClose').onclick=()=>guide.close();
  $('#guidePrint').onclick=()=>frame.contentWindow.print();
  guide.showModal();
  function focusChapter(){
    const doc=frame.contentDocument;
    doc.querySelectorAll('tr.selected').forEach(tr=>tr.classList.remove('selected'));
    doc.querySelectorAll('.scroll').forEach(box=>{
      box.classList.remove('zoom');box.scrollTo(0,0);
      const btn=box.parentNode.querySelector('.zoom-button')||doc.createElement('button');
      btn.className='zoom-button';btn.textContent='+ '+t('enlarge');btn.setAttribute('aria-pressed','false');
      box.before(btn);
      btn.onclick=box.onclick=()=>{
        const zoomed=box.classList.toggle('zoom');
        btn.textContent=zoomed?'− '+t('shrink'):'+ '+t('enlarge');btn.setAttribute('aria-pressed',String(zoomed));
        box.scrollTo((box.scrollWidth-box.clientWidth)/2,0);
      };
    });
    const part=ch && doc.getElementById(chapters[ch-1][0]);
    if(part && row) part.querySelectorAll('tbody tr')[row-1]?.classList.add('selected');
    if(part) part.scrollIntoView(); else frame.contentWindow.scrollTo(0,0);
    $('#guidePrint').disabled=false;
  }
  if(frame.contentDocument?.querySelector('#zezadu')) focusChapter();
  else {
    $('#guidePrint').disabled=true;
    frame.onload=focusChapter;
    frame.src='prirucka.html';
  }
}

/* ---------- sessions ---------- */
let R = null, timer = null;
function stopTimer() { if (timer) clearInterval(timer); timer = null; }
const unseen = q => !S.cards[q.id]?.seen;
function pickDaily() {
  const now = Date.now();
  const p = shuffle(pool());
  const score = q => { const c = S.cards[q.id]; if (!c || !c.seen) return 2; if (c.due <= now) return c.box <= 1 ? 0 : 1; return 3 + c.box; };
  // Even a full backlog of due reviews must not starve unseen questions.
  const reserved = new Set(p.filter(unseen).slice(0, 3));
  const rest = p.filter(q => !reserved.has(q)).sort((a, b) => score(a) - score(b));
  return shuffle([...reserved, ...rest.slice(0, 10 - reserved.size)]);
}
function start(mode, arg) {
  stopTimer();
  let list;
  if (mode === 'diag') {
    list = arg==='new' ? DQ.filter(unseen).slice(0,5) : arg==='errors' ? shuffle(DQ.filter(missed)) :
      arg==='mix' ? shuffle(DQ).slice(0,5) : shuffle(DQ.filter(q=>q.ch===arg));
    if(!list.length) return diagnosticHub();
  } else if (mode === 'daily') list = pickDaily();
  else if (mode === 'fresh') {
    list = pool().filter(unseen).slice(0, 10);
    if (!list.length) return home();
  } else if (mode === 'blitz') list = shuffle(pool());
  else if (mode === 'mistakes') {
    list = shuffle(pool().filter(q => { const c = S.cards[q.id]; return c && c.wrong && c.box <= 2; }));
    if (!list.length) { app.innerHTML = `<div class="card result"><div class="big">🎉</div><h2>${t('noMistakes')}</h2></div><button class="primary" id="h">${t('home')}</button>`; $('#h').onclick = home; return; }
  } else if (mode === 'exam') {
    const [s, l] = arg.split(':');
    list = QS.filter(q => q.subj === s && q.src.some(x => x[0] === l))
      .sort((a, b) => +a.src.find(x => x[0] === l).slice(1) - +b.src.find(x => x[0] === l).slice(1));
  } else if (mode === 'browse') return browse();
  touchStreak();
  R = { mode, arg, list, i: 0, ok: 0, combo: 0, maxCombo: 0, wrong: [], answers: [], xp: 0, t0: Date.now() };
  if (mode === 'blitz') {
    R.left = 60; timer = setInterval(() => { R.left--; const el = $('#timer'); if (el) el.textContent = R.left + ' s';
      if (R.left <= 0) { stopTimer(); result(true); } }, 1000);
  }
  ask();
}
function ask(order) {
  const q = R.list[R.i];
  if (!q) return result();
  const exam = R.mode === 'exam', blitz = R.mode === 'blitz';
  const letters = 'abcd';
  // exam keeps printed order (like on paper); others shuffle to avoid memorising letter positions
  R.order = order || (exam ? q.o.map((_, k) => k) : shuffle(q.o.map((_, k) => k)));
  const progress = blitz ? '' : `<div class="bar"><i style="width:${100 * R.i / R.list.length}%;background:var(--brand2)"></i></div>`;
  app.innerHTML = `
    ${R.mode==='diag' ? `<button class="chip" id="backDiag">‹ ${t('diagBack')}</button>` : ''}
    <div class="qhead">${blitz ? `<span class="timer" id="timer">⏱ ${R.left} s</span><span style="flex:1"></span>` : progress}
      <span class="muted small">${blitz ? '✔ ' + R.ok : (R.i + 1) + '/' + R.list.length}</span>
      <span class="combo">${R.combo >= 2 ? '🔥×' + R.combo : ''}</span></div>
    <div class="card">
      <div class="src">${subjName(q.subj)} · ${esc(srcLabel(q))}</div>
      <div class="q">${esc(q.q.cs)}${ruLine(q.q.ru)}</div>
      <div class="opts">${R.order.map((k, n) => `<button class="opt" data-k="${k}"><span class="k">${letters[n]}</span><span>${esc(q.o[k].cs)}${ruLine(q.o[k].ru)}</span></button>`).join('')}</div>
      <div id="fb"></div>
    </div>
    <div class="next" id="nextWrap" hidden><button id="nextBtn">${R.i + 1 >= R.list.length && !blitz ? t('finish') : t('next')} →</button></div>`;
  if ($('#backDiag')) $('#backDiag').onclick = diagnosticHub;
  app.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.k, b));
  scrollTo(0, 0);
}
function answer(k, btn) {
  const q = R.list[R.i], ok = q.o[k].ok, exam = R.mode === 'exam', blitz = R.mode === 'blitz';
  const btns = app.querySelectorAll('.opt');
  btns.forEach(b => b.disabled = true);
  R.answers.push({ id: q.id, k, ok });
  if (!exam) grade(q.id, ok);
  if (ok) { R.ok++; R.combo++; R.maxCombo = Math.max(R.maxCombo, R.combo); }
  else { R.combo = 0; R.wrong.push({ id: q.id, k }); }
  if (exam) { grade(q.id, ok); R.i++; return ask(); }
  const gain = ok ? 10 + Math.min(R.combo - 1, 5) * 2 : 0;
  R.xp += gain; S.xp += gain; save(); hud();
  beep(ok);
  if (ok) floatText('+' + gain, btn); else btn.closest('.card').classList.add('shake');
  showFeedback(q,k,ok);
}
function showFeedback(q,k,ok) {
  const blitz=R.mode==='blitz';
  const btns=app.querySelectorAll('.opt');
  btns.forEach(b => { b.disabled=true; const kk = +b.dataset.k; if (q.o[kk].ok) b.classList.add('ok'); else if (kk === k) b.classList.add('bad'); else b.classList.add('dim'); });
  if (blitz) { const run = R; setTimeout(() => { if (R !== run || !timer) return; R.i++; if (R.i >= R.list.length) R.i = 0, R.list = shuffle(R.list); ask(); }, ok ? 350 : 1100); return; }
  $('#fb').innerHTML = explain(q, ok);
  if (q.subj==='diag') bindGuide();
  $('#nextWrap').hidden = false;
  const nb = $('#nextBtn'); nb.focus({ preventScroll: true });
  nb.onclick = () => { R.i++; ask(); };
  const feedback = $('#fb');
  setTimeout(() => feedback.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
}
function explain(q, ok) {
  const e = q.e || {}, L = S.expl;
  const part = (lang) => {
    const body = e[lang], hook = e['hook_' + lang];
    return (body ? `<p>${esc(body)}</p>` : '') + (hook ? `<div class="hook">💡 <b>${lang === 'ru' ? 'Запомни' : 'Zapamatuj si'}:</b> ${esc(hook)}</div>` : '');
  };
  const right = q.o.find(o => o.ok);
  let html = `<div class="expl ${ok === undefined ? '' : ok ? 'good' : 'wrong'}">`;
  if (ok !== undefined) html += `<h3>${ok ? '✅ ' + t('correct') : '❌ ' + t('wrong')}</h3>`;
  if (!ok) html += `<p><b>${t('rightIs')}</b> ${esc(right.cs)}${ruLine(right.ru)}</p>`;
  html += L === 'both' ? part('cs') + part('ru') : part(L);
  if (q.notes && q.notes.length && (S.subs || S.ui === 'ru')) html += q.notes.map(n => `<div class="note">⚠ ${esc(n)}</div>`).join('');
  if (q.subj==='diag') html += `<button class="secondary" data-guide="${q.ch}" data-row="${q.row}">${t('plate')} · ${t('row')} ${q.row}</button>`;
  return html + '</div>';
}
function result(timeUp) {
  stopTimer();
  const n = R.mode === 'blitz' ? R.answers.length : R.list.length;
  const pct = Math.round(100 * R.ok / Math.max(1, n));
  let head = '';
  if (R.mode === 'blitz') {
    const nb = R.ok > S.best; if (nb) { S.best = R.ok; save(); }
    head = `<div class="muted">${t('timeUp')}</div><div class="big">⚡ ${R.ok}</div><div>${t('best')}: ${S.best}${nb ? ' 🏆' : ''}</div>`;
  } else if (R.mode === 'exam') {
    const pass = pct >= 80;
    const bonus = R.ok * 5; S.xp += bonus; save();
    head = `<div class="big">${pct} %</div><div>${R.ok} / ${n}</div><h2 style="color:${pass ? 'var(--ok)' : 'var(--bad)'}">${pass ? t('passed') : t('failed')}</h2><div class="muted small">${t('passHint')}</div>`;
  } else {
    const stars = pct === 100 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
    head = `<div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div><div class="big">${R.ok} / ${n}</div>
      <div>${pct === 100 ? t('perfect') : pct >= 70 ? t('good') : t('keep')}</div><div class="muted small">+${R.xp} XP · ${t('combo')} max ${R.maxCombo}</div>`;
  }
  if (pct >= 80 && n >= 5) confetti();
  hud();
  const wrongs = R.mode === 'blitz' ? [] : R.wrong;
  const diagnostic = R.mode === 'diag';
  const fresh = R.mode === 'fresh' || (diagnostic && R.arg === 'new');
  const left = fresh ? (diagnostic ? DQ : pool()).filter(unseen).length : 0;
  const actions = `<button class="primary" id="again">${fresh ? (left ? t('moreFresh') + ' →' : t(diagnostic?'mixed':'dailyT')) : t('again')}</button><button class="secondary" id="h">${t(diagnostic?'diagBack':'home')}</button>`;
  if (fresh) head += `<p><b>${left ? t('remaining') + ': ' + left : t('covered')}</b></p>${actions}`;
  app.innerHTML = `<div class="card result">${head}</div>
    ${wrongs.length ? `<h2>${t('reviewWrong')} (${wrongs.length})</h2>` + wrongs.map(w => {
      const q = byId[w.id];
      return `<div class="card"><div class="src">${esc(srcLabel(q))}</div><div class="q" style="font-size:17px">${esc(q.q.cs)}${ruLine(q.q.ru)}</div>
        <p class="small" style="color:var(--bad)">✗ ${esc(q.o[w.k].cs)}</p>${explain(q, undefined)}</div>`; }).join('') : ''}
    ${fresh ? '' : actions}`;
  if (diagnostic) {
    bindGuide();
    const done = R.arg==='errors' && !DQ.some(missed);
    if(done) $('#again').textContent=t('mixed');
    $('#again').onclick = () => start('diag',done || (fresh && !left) ? 'mix' : R.arg);
    $('#h').onclick = diagnosticHub;
  } else {
    $('#again').onclick = () => start(fresh && !left ? 'daily' : R.mode, R.arg); $('#h').onclick = home;
  }
  scrollTo(0, 0);
}
function browse() {
  const list = pool();
  app.innerHTML = `<h1>📖 ${t('browseT')}</h1>` + list.map(q => {
    const c = S.cards[q.id];
    return `<details class="card"><summary><span class="src">${esc(srcLabel(q))} ${c && c.box >= 4 ? '✅' : c && c.wrong ? '❗' : ''}</span><br><b>${esc(q.q.cs)}</b>${ruLine(q.q.ru)}</summary>
      <div class="opts">${q.o.map((o, i) => `<div class="opt ${o.ok ? 'ok' : 'dim'}"><span class="k">${'abcd'[i]}</span><span>${esc(o.cs)}${ruLine(o.ru)}</span></div>`).join('')}</div>
      ${explain(q, undefined)}</details>`; }).join('') + `<button class="primary" id="h">${t('home')}</button>`;
  $('#h').onclick = home; scrollTo(0, 0);
}

/* ---------- settings ---------- */
function applyI18n() {
  document.documentElement.lang = S.ui;
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
}
const dlg = $('#settings');
$('#settingsBtn').onclick = () => {
  $('#uiLang').value = S.ui; $('#subs').checked = S.subs; $('#explLang').value = S.expl; $('#sound').checked = S.sound;
  dlg.showModal();
};
$('#uiLang').onchange = e => { S.ui = e.target.value; save(); applyI18n(); };
$('#subs').onchange = e => { S.subs = e.target.checked; save(); };
$('#explLang').onchange = e => { S.expl = e.target.value; save(); };
$('#sound').onchange = e => { S.sound = e.target.checked; save(); };
$('#resetBtn').onclick = () => { if (confirm(t('resetQ'))) { const keep = { ui: S.ui, subs: S.subs, expl: S.expl, sound: S.sound }; S = Object.assign({}, defaults, keep, { cards: {} }); save(); dlg.close(); home(); } };
dlg.addEventListener('close', () => {
  if(location.hash==='#diagnostika') {
    if(!R || !$('#fb')) return diagnosticHub();
    const answered = $('#fb').hasChildNodes();
    const savedOrder = R.order;
    ask(savedOrder);
    if(answered) {
      const q=R.list[R.i], last=R.answers.at(-1);
      showFeedback(q,last.k,last.ok);
    }
    return;
  }
  if (!R || !app.querySelector('.opt')) home(); else if (R) { /* re-render current question with new language */ const fb = $('#fb'); if (!fb || !fb.innerHTML) ask(); } });
$('#homeBtn').onclick = home;
document.addEventListener('keydown', e => {
  if (dlg.open || $('#guide').open) return;
  const opts = [...app.querySelectorAll('button.opt:not([disabled])')];
  const i = '1234abcd'.indexOf(e.key.toLowerCase());
  if (opts.length && i >= 0) { opts[i % 4] && opts[i % 4].click(); return; }
  if ((e.key === 'Enter' || e.key === ' ') && $('#nextBtn') && !$('#nextWrap').hidden) { e.preventDefault(); $('#nextBtn').click(); }
});

function route(){
  if ($('#guide').open) $('#guide').close();
  if(location.hash==='#diagnostika' && DQ.length) diagnosticHub(); else home();
}
addEventListener('hashchange',route);
applyI18n(); route();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
