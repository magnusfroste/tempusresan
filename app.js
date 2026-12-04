'use strict';
// Tempusresan – English tenses for grade 7–9. The content and the stations; core.js (sound, stars, events) stays as it is.
// Instructions in Swedish, the tasks in English (British spelling).

/* ---------- the six tenses ---------- */
const ORDER = ['pastc', 'past', 'pp', 'ps', 'pc', 'fut'];
const TENSES = {
  ps: { en: 'Present simple', sv: 'presens', rule: 'vanor, fakta och sådant som händer regelbundet.', form: 'play / plays (he, she, it får -s)',
    ex: 'Maya <b>plays</b> football every Saturday.', signals: 'every, usually, always, often, never, on Mondays' },
  pc: { en: 'Present continuous', sv: 'presens, pågående', rule: 'något som pågår just nu.', form: 'am / is / are + verb-ing',
    ex: 'Leo <b>is texting</b> right now.', signals: 'now, right now, at the moment, Look!, Listen!' },
  past: { en: 'Past simple', sv: 'preteritum', rule: 'något som hände och tog slut vid en bestämd tid förr.', form: 'played / went (andra formen)',
    ex: 'We <b>saw</b> a great film yesterday.', signals: 'yesterday, last week, two days ago, in 2023' },
  pastc: { en: 'Past continuous', sv: 'preteritum, pågående', rule: 'något som pågick förr när något annat hände.', form: 'was / were + verb-ing',
    ex: 'I <b>was walking</b> home when it started to rain.', signals: 'when …, while …, at eight o\'clock last night' },
  pp: { en: 'Present perfect', sv: 'perfekt', rule: 'från då och fram till nu – eller en erfarenhet utan bestämd tid.', form: 'have / has + tredje formen (played, gone)',
    ex: 'They <b>have lived</b> here since 2019.', signals: 'since, so far, ever, never, already, yet, just' },
  fut: { en: 'Future', sv: 'futurum', rule: 'något som ska hända sen: löften, gissningar och planer.', form: 'will + grundform, eller am / is / are going to + grundform',
    ex: 'I think it <b>is going to rain</b> later.', signals: 'tomorrow, next week, later, tonight, one day' },
};
const tname = (t) => `${TENSES[t].en} <span class="sv">(${TENSES[t].sv})</span>`;

// A timeline drawn for a tense: the line runs from "förr" to "sen", NU is the dashed mark
function timeline(t, big) {
  const now = 190; const y = 46; let shape = '';
  if (t === 'ps') shape = [36, 76, 116, 156, 226, 266].map((x) => `<circle class="tl-shape" cx="${x}" cy="${y}" r="7"/>`).join('');
  if (t === 'pc') shape = `<rect class="tl-shape" x="162" y="${y - 10}" width="56" height="20" rx="10"/><path class="tl-wave" d="M168 ${y} q7 -7 14 0 t14 0 t14 0"/>`;
  if (t === 'past') shape = `<circle class="tl-shape" cx="86" cy="${y}" r="11"/>`;
  if (t === 'pastc') shape = `<rect class="tl-shape" x="40" y="${y - 10}" width="100" height="20" rx="10"/><path class="tl-hit" d="M100 ${y - 26} l-8 14 h10 l-8 14"/>`;
  if (t === 'pp') shape = `<rect class="tl-shape" x="60" y="${y - 8}" width="118" height="16" rx="8"/><path class="tl-shape" d="M176 ${y - 15} L${now} ${y} L176 ${y + 15} Z"/>`;
  if (t === 'fut') shape = `<circle class="tl-shape" cx="256" cy="${y}" r="11"/>`;
  return `<svg class="tl${big ? ' big' : ''}" viewBox="0 0 300 80" aria-hidden="true" focusable="false">
    <line class="tl-line" x1="12" y1="${y}" x2="282" y2="${y}"/><path class="tl-line" d="M280 ${y - 6} L290 ${y} L280 ${y + 6}"/>
    <line class="tl-now" x1="${now}" y1="12" x2="${now}" y2="70"/><text class="tl-lbl now" x="${now}" y="10">nu</text>
    <text class="tl-lbl" x="12" y="76">förr</text><text class="tl-lbl" x="288" y="76" text-anchor="end">sen</text>${shape}</svg>`;
}

/* ---------- sentences: subjects, verbs and frames ---------- */
const SUBJ = {
  I: { t: 'I', be: 'am', was: 'was', have: 'have' },
  you: { t: 'you', be: 'are', was: 'were', have: 'have' },
  maya: { t: 'Maya', be: 'is', was: 'was', have: 'has', s3: true },
  leo: { t: 'Leo', be: 'is', was: 'was', have: 'has', s3: true },
  we: { t: 'we', be: 'are', was: 'were', have: 'have' },
  friends: { t: 'my friends', be: 'are', was: 'were', have: 'have' },
  it: { t: 'it', be: 'is', was: 'was', have: 'has', s3: true },
};
const ALL = ['I', 'you', 'maya', 'leo', 'we', 'friends'];
// base, -s, -ing, past simple, past participle
const VERBS = Object.fromEntries(`play plays playing played played|take takes taking took taken|eat eats eating ate eaten|watch watches watching watched watched
|train trains training trained trained|walk walks walking walked walked|study studies studying studied studied|run runs running ran run|wait waits waiting waited waited
|cook cooks cooking cooked cooked|write writes writing wrote written|see sees seeing saw seen|lose loses losing lost lost|buy buys buying bought bought
|fly flies flying flew flown|forget forgets forgetting forgot forgotten|meet meets meeting met met|ride rides riding rode ridden|sleep sleeps sleeping slept slept
|swim swims swimming swam swum|live lives living lived lived|win wins winning won won|visit visits visiting visited visited|work works working worked worked
|help helps helping helped helped|call calls calling called called|rain rains raining rained rained`.split('|').map((l) => {
  const [base, s, ing, past, pp] = l.trim().split(' '); return [base, { base, s, ing, past, pp }];
}));
// {S} subject, {V} the verb, *…* the signal words. s: the subjects that make sense (default all six)
const FRAMES = [
  { t: 'ps', v: 'play', x: '{S} {V} football *every Saturday*.' },
  { t: 'ps', v: 'take', x: '{S} *usually* {V} the bus to school.' },
  { t: 'ps', v: 'eat', x: '{S} {V} breakfast at seven *every morning*.' },
  { t: 'ps', v: 'watch', x: '{S} *often* {V} series before bed.' },
  { t: 'ps', v: 'train', x: '{S} {V} at the gym *twice a week*.' },
  { t: 'ps', v: 'walk', x: '{S} *always* {V} the dog after school.' },
  { t: 'pc', v: 'study', x: 'Don\'t call now – {S} {V} for the test *at the moment*.', s: ['I', 'maya', 'leo', 'we', 'friends'] },
  { t: 'pc', v: 'run', x: '*Look!* {S} {V} for the bus.', s: ['maya', 'leo', 'friends'] },
  { t: 'pc', v: 'wait', x: '{S} {V} outside the cinema *right now*.' },
  { t: 'pc', v: 'cook', x: '{S} {V} dinner *at the moment*.' },
  { t: 'pc', v: 'play', x: '*Listen!* {S} {V} the guitar in the next room.', s: ['maya', 'leo', 'friends'] },
  { t: 'pc', v: 'write', x: '{S} {V} an essay *right now*, so the phone is off.' },
  { t: 'past', v: 'see', x: '{S} {V} a great film *yesterday*.' },
  { t: 'past', v: 'lose', x: '{S} {V} the match *last Sunday*.' },
  { t: 'past', v: 'buy', x: '{S} {V} new trainers *two days ago*.' },
  { t: 'past', v: 'fly', x: '{S} {V} to London *in 2023*.' },
  { t: 'past', v: 'forget', x: '{S} {V} to charge the phone *last night*.' },
  { t: 'past', v: 'meet', x: '{S} {V} the new teacher *last week*.' },
  { t: 'pastc', v: 'watch', x: '{S} {V} TV *when* the lights went out.' },
  { t: 'pastc', v: 'ride', x: '{S} {V} a bike *when* it started to rain.' },
  { t: 'pastc', v: 'play', x: '*At eight o\'clock last night* {S} {V} video games.' },
  { t: 'pastc', v: 'walk', x: '{S} {V} home *when* the phone rang.' },
  { t: 'pastc', v: 'sleep', x: '{S} {V} *when* the alarm went off.' },
  { t: 'pastc', v: 'swim', x: '{S} {V} in the lake *when* the storm began.' },
  { t: 'pp', v: 'live', x: '{S} {V} in Malmö *since* 2019.' },
  { t: 'pp', v: 'play', x: '{S} {V} the guitar *since* 2021.' },
  { t: 'pp', v: 'see', x: '{S} {V} that film twice *since* Christmas.' },
  { t: 'pp', v: 'write', x: '{S} {V} three songs *so far this year*.' },
  { t: 'pp', v: 'win', x: '{S} {V} the school cup three times *since* 2020.' },
  { t: 'pp', v: 'visit', x: '{S} {V} Stockholm four times *since* the summer.' },
  { t: 'fut', v: 'win', x: 'I think {S} {V} the final *tomorrow*.' },
  { t: 'fut', v: 'live', x: 'Maybe {S} {V} abroad *one day*.' },
  { t: 'fut', v: 'work', x: '*In ten years* {S} {V} as a nurse.', s: ['I', 'you', 'maya', 'leo'] },
  { t: 'fut', v: 'help', x: 'Don\'t worry – {S} {V} you with the homework *later*.', s: ['I', 'maya', 'leo', 'we', 'friends'] },
  { t: 'fut', v: 'call', x: 'I promise {S} {V} you *tonight*.', s: ['I', 'maya', 'leo', 'we'] },
  { t: 'fut', v: 'rain', x: 'Look at those clouds – I think {S} {V} *later*.', s: ['it'] },
];
const pickOne = (a) => a[Math.floor(Math.random() * a.length)];
// a task: a frame with a subject drawn for it
const task = (f) => ({ ...f, subj: SUBJ[pickOne(f.s || ALL)], F: VERBS[f.v] });
const signalOf = (f) => f.x.match(/\*([^*]+)\*/)[1];
function form(t, subj, F, goingTo) {
  return { ps: subj.s3 ? F.s : F.base, pc: `${subj.be} ${F.ing}`, past: F.past, pastc: `${subj.was} ${F.ing}`, pp: `${subj.have} ${F.pp}`,
    fut: goingTo ? `${subj.be} going to ${F.base}` : `will ${F.base}` }[t];
}
// the sentence as HTML; verb: what goes where {V} is; signal: how to show the signal words
function sentence(k, verb, signal = (s) => s) {
  const at0 = k.x.startsWith('{S}'); const s = at0 ? k.subj.t[0].toUpperCase() + k.subj.t.slice(1) : k.subj.t;
  return k.x.replace('{S}', s).replace('{V}', verb).replace(/\*([^*]+)\*/, (m, w) => signal(w));
}
const plain = (k, v) => sentence(k, v).replace(/<[^>]+>/g, '');

/* ---------- the app ---------- */
const G = game({ id: 'tempusresan', stations: [
  { id: 'tl', max: 6, start: startTimeline },
  { id: 'sig', max: 6, start: startSignal },
  { id: 'build', max: 6, start: startBuild },
  { id: 'irr', max: 8, start: startIrregular },
  { id: 'fix', max: 5, start: startFix },
  { id: 'quiz', max: 8, start: startQuiz },
] });
const { feedback, finish } = G;
const CAN = {
  tl: 'Du kopplar sex engelska tempus till när något händer på tidslinjen (Lgr22 EN.7-9.2.7).',
  sig: 'Du hittar orden som avslöjar vilket tempus en mening behöver (EN.7-9.2.7).',
  build: 'Du bygger verbformer med rätt hjälpverb och rätt form, också med he, she och it (EN.7-9.3.3).',
  irr: 'Du böjer vanliga oregelbundna verb i tre former och vet när du ska använda vilken (EN.7-9.3.3).',
  fix: 'Du hittar och rättar fel tempus i en text – precis som när du bearbetar din egen (EN.7-9.3.4).',
  quiz: 'Du väljer tempus i vardagliga situationer och berättelser (EN.7-9.1.2, EN.7-9.3.3).',
};

// Talk about it: one question per station for a class discussion (the screen can be projected)
const TALK = {
  tl: 'På svenska säger vi <i>Jag bor här sedan 2019</i>, men på engelska <i lang="en">I have lived here since 2019</i>. Varför tror ni att engelskan väljer present perfect här?',
  sig: 'Vilka signalord använder du själv när du berättar om din helg – och vilket tempus drar de med sig?',
  build: 'Svenskan böjer inte verbet efter vem som gör något (jag spelar, hon spelar). Vilka fel tror ni att det leder till på engelska – och hur kan man komma ihåg -s?',
  irr: 'Vilka oregelbundna verb behöver du oftast när du berättar något som har hänt? Hur lär du dig dem bäst – och varför?',
  fix: 'Vad händer för den som läser om tempus hoppar fram och tillbaka i en berättelse? Leta upp ett exempel i en egen text.',
  quiz: 'Vilken fråga var svårast? Förklara regeln för någon som inte har spelat – utan att använda ordet "tempus".',
};
// Mastery: a station is "klar" when a round has at least 80 % right on the first try (5 of 6, 7 of 8, 4 of 5)
const need = (n) => Math.ceil(n * 0.8);
function showMastery() {
  const stars = G.store.get('stars', {}); const st = [['tl', 6], ['sig', 6], ['build', 6], ['irr', 8], ['fix', 5], ['quiz', 8]];
  let done = 0;
  for (const [sid, n] of st) { const ok = (stars[sid] || 0) >= need(n); if (ok) done++; const el = $('klar-' + sid); if (el) el.textContent = ok ? '✓ Klar' : ''; }
  $('mastery').innerHTML = `<span>Klara stationer: <b>${done} av 6</b></span><span class="bar6" aria-hidden="true">${st.map(([sid, n]) => `<i class="${(stars[sid] || 0) >= need(n) ? 'on' : ''}"></i>`).join('')}</span>`;
}

// One round: tasks one at a time, progress dots, a streak, a task that went wrong (or needed a hint) comes back once at the end.
function round(sid, items, render) {
  const n = items.length; const queue = items.map((it, k) => ({ it, k, again: false })); const state = Array(n).fill(0); let got = 0; let shown = 0; let streak = 0;
  $(sid + '-play').hidden = false; $(sid + '-res').innerHTML = '';
  const dots = $(sid + '-dots');
  const paint = (cur) => { dots.innerHTML = state.map((s, k) => `<span class="${['', 'ok', 'no', 'fixed'][s]}${cur && cur.k === k ? ' cur' : ''}">${['', '✓', '↺', '✓'][s]}</span>`).join(''); };
  const count = (cur) => { $(sid + '-count').innerHTML = `${cur.again ? 'repris' : `${Math.min(shown, n)}/${n}`}${streak >= 2 ? ` <span class="streak">· ${streak} i rad</span>` : ''}`; };
  const next = () => {
    if (!queue.length) {
      $(sid + '-count').textContent = ''; $(sid + '-play').hidden = true;
      const before = (G.store.get('stars', {})[sid] || 0) >= need(n);
      const text = got === n ? 'rätt på första försöket – full pott!' : got >= n * 0.7 ? 'rätt på första försöket. Snyggt!' : 'rätt på första försöket. Kör igen – uppgifterna blandas.';
      const klar = got >= need(n) ? `<p class="klarline">✓ Stationen är <b>klar</b>${before ? '' : ' – ny på listan'}: minst ${need(n)} av ${n} rätt direkt.</p>`
        : `<p class="klarline todo">Stationen blir klar vid ${need(n)} av ${n} rätt direkt. Du är ${need(n) - got} från.</p>`;
      finish(sid, got, n, $(sid + '-res'), `${text}${klar}<p class="cannow"><b>Det här kan du nu:</b> ${CAN[sid]}</p><p class="talk"><b>Prata om det:</b> ${TALK[sid]}</p>`);
      showMastery();
      return;
    }
    const cur = queue.shift(); shown++;
    count(cur); paint(cur);
    render(cur.it, { again: cur.again, next, report(ok) {
      if (!cur.again) { state[cur.k] = ok ? 1 : 2; if (ok) { got++; streak++; } else { streak = 0; queue.push({ ...cur, again: true }); } } else if (ok) state[cur.k] = 3;
      paint(); count(cur); return !cur.again && !ok;
    } });
  };
  next();
}
const againNote = (back) => (back ? '<br><span class="again">↺ Den här kommer tillbaka senare i omgången.</span>' : '');

// Buttons for answers that can be tried again; opts: [{ html, ok, ...}] – calls onPick(opt, firstTry)
function pick(box, opts, onPick) {
  box.innerHTML = ''; let missed = false; let done = false;
  for (const o of shuffle(opts)) {
    const b = document.createElement('button'); b.type = 'button'; b.innerHTML = o.html; b.lang = o.lang || 'en';
    b.onclick = () => {
      if (done || b.classList.contains('wrong')) return;
      if (o.ok) { done = true; b.classList.add('right'); b.insertAdjacentHTML('afterbegin', '<span class="mk" aria-hidden="true">✓ </span>'); onPick(o, !missed); box.querySelectorAll('button').forEach((x) => { x.disabled = x !== b; }); }
      else { missed = true; b.classList.add('wrong'); b.insertAdjacentHTML('afterbegin', '<span class="mk" aria-hidden="true">✗ </span>'); b.setAttribute('aria-label', `${b.textContent} – fel`); G.sk('hint'); onPick(o, false); }
    };
    box.append(b);
  }
}

// Drag with a finger or a mouse (pointer events); a short tap stays a tap
function draggable(el, targetSel, onDrop) {
  let st = null; el.style.touchAction = 'none';
  el.addEventListener('touchmove', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  const under = (e) => { el.style.visibility = 'hidden'; const t = document.elementFromPoint(e.clientX, e.clientY)?.closest(targetSel); el.style.visibility = ''; return t; };
  el.addEventListener('pointerdown', (e) => { if (el.disabled || el.dataset.locked) return; st = { x: e.clientX, y: e.clientY, moved: false }; try { el.setPointerCapture(e.pointerId); } catch { /* fine */ } });
  el.addEventListener('pointermove', (e) => {
    if (!st) return; const dx = e.clientX - st.x; const dy = e.clientY - st.y;
    if (!st.moved && Math.hypot(dx, dy) < 8) return;
    st.moved = true; el.classList.add('dragging'); el.style.transform = `translate(${dx}px,${dy}px)`;
    document.querySelectorAll(targetSel).forEach((t) => t.classList.remove('over')); under(e)?.classList.add('over');
  });
  const end = (e) => {
    if (!st) return; const moved = st.moved; st = null; el.classList.remove('dragging'); el.style.transform = '';
    document.querySelectorAll(targetSel).forEach((t) => t.classList.remove('over'));
    if (moved) { el.dataset.dragged = '1'; setTimeout(() => delete el.dataset.dragged, 50); const t = e.type === 'pointerup' ? under(e) : null; if (t) onDrop(t); }
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
}

/* ---------- Station 1: the timeline ---------- */
// The time machine: a live model. När (förr, från förr till nu, nu, sen) × hur (en gång – klart, pågår, vana)
// gives the tense and the sentence at once. Facts: past habits take past simple; an unfinished period, "since"
// and "just" take present perfect; the future is will or be going to (will be playing is left out on purpose).
const WHEN = ['Förr', 'Förr → nu', 'Nu', 'Sen']; const WHEN_LONG = ['förr', 'från förr fram till nu', 'nu', 'sen'];
const HOW = [['klart', 'En gång, klart'], ['pagar', 'Pågår'], ['vana', 'Vana, ofta']];
const MACHINE = [
  { klart: ['past', 'Maya <b>played</b> football yesterday.'], pagar: ['pastc', 'Maya <b>was playing</b> football when it started to rain.'],
    vana: ['past', 'Maya <b>played</b> football every Saturday when she was ten.', 'En vana förr som är slut nu tar också past simple.'] },
  { klart: ['pp', 'Maya <b>has played</b> three matches so far this week.', 'Veckan är inte slut – tiden räknas fram till nu.'],
    pagar: ['pp', 'Maya <b>has played</b> football since 2020.', 'Hon spelar fortfarande. (Man kan också säga <i lang="en">has been playing</i>.)'],
    vana: ['pp', 'Maya <b>has played</b> every Saturday since she was ten.', 'Vanan började förr och håller på än.'] },
  { klart: ['pp', 'Maya <b>has just scored</b> a goal!', 'Det hände nyss och märks nu → present perfect med <i lang="en">just</i>.'],
    pagar: ['pc', 'Maya <b>is playing</b> football right now.'], vana: ['ps', 'Maya <b>plays</b> football every Saturday.'] },
  { klart: ['fut', 'Maya <b>will play</b> in the final tomorrow.'],
    pagar: ['fut', 'Maya <b>is going to play</b> football tonight – her bag is packed.', 'Något som ska pågå i framtiden kan heta <i lang="en">will be playing</i> – här räcker will eller be going to.'],
    vana: ['fut', 'Maya <b>will play</b> football every Saturday next term.'] },
];
// the machine's own picture: where on the line, and how (a dot, a bar that lasts, dots that repeat)
function machineSvg(when, how) {
  const y = 46; const now = 190; let shape = '';
  const dots = (xs) => xs.map((x) => `<circle class="tl-shape" cx="${x}" cy="${y}" r="7"/>`).join('');
  if (when === 1) shape = `<rect class="tl-shape" x="60" y="${y - 8}" width="118" height="16" rx="8"/><path class="tl-shape" d="M176 ${y - 15} L${now} ${y} L176 ${y + 15} Z"/>`
    + (how === 'vana' ? [76, 106, 136, 166].map((x) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join('') : '');
  else if (how === 'vana') shape = dots({ 0: [30, 60, 90, 120], 2: [36, 76, 116, 156, 226, 266], 3: [216, 246, 276] }[when]);
  else if (how === 'pagar') shape = { 0: `<rect class="tl-shape" x="40" y="${y - 10}" width="100" height="20" rx="10"/><path class="tl-hit" d="M100 ${y - 26} l-8 14 h10 l-8 14"/>`,
    2: `<rect class="tl-shape" x="162" y="${y - 10}" width="56" height="20" rx="10"/><path class="tl-wave" d="M168 ${y} q7 -7 14 0 t14 0 t14 0"/>`,
    3: `<rect class="tl-shape" x="226" y="${y - 10}" width="56" height="20" rx="10"/>` }[when];
  else shape = `<circle class="tl-shape" cx="${{ 0: 86, 2: 176, 3: 256 }[when]}" cy="${y}" r="11"/>`;
  return `<svg class="tl big" viewBox="0 0 300 80" aria-hidden="true" focusable="false">
    <line class="tl-line" x1="12" y1="${y}" x2="282" y2="${y}"/><path class="tl-line" d="M280 ${y - 6} L290 ${y} L280 ${y + 6}"/>
    <line class="tl-now" x1="${now}" y1="12" x2="${now}" y2="70"/><text class="tl-lbl now" x="${now}" y="10">nu</text>
    <text class="tl-lbl" x="12" y="76">förr</text><text class="tl-lbl" x="288" y="76" text-anchor="end">sen</text>${shape}</svg>`;
}
// missions: a sentence to match – guess when and how first, then set the machine
const MISSIONS = [
  ['pastc', 'I <b>was sleeping</b> when you called.'], ['pp', 'We <b>have lived</b> here since 2019.'], ['ps', 'Leo <b>walks</b> the dog every morning.'],
  ['pc', 'Shh! The baby <b>is sleeping</b>.'], ['past', 'They <b>won</b> the match last Sunday.'], ['fut', 'I think it <b>will snow</b> tomorrow.'],
  ['pp', 'I <b>have</b> never <b>seen</b> the sea.'], ['pastc', 'We <b>were playing</b> cards when the power went out.'], ['ps', 'My mum <b>drinks</b> tea every morning.'],
];
function startTimeline() {
  $('tl-explore').hidden = false; $('tl-play').hidden = true; $('tl-res').innerHTML = '';
  const seen = new Set(); let when = 2; let how = 'pagar';
  const missions = []; for (const m of shuffle(MISSIONS)) if (missions.length < 3 && !missions.some((x) => x[0] === m[0])) missions.push(m);
  if (missions[0][0] === 'pc') missions.push(missions.shift()); // the machine starts on present continuous: not solved before a move
  let mi = 0; let solved = false;
  $('tm-stops').innerHTML = WHEN.map((w, i) => `<button type="button" data-w="${i}" aria-label="När: ${WHEN_LONG[i]}">${w}</button>`).join('');
  $('tm-how').innerHTML = HOW.map(([k, l]) => `<button type="button" data-h="${k}">${l}</button>`).join('');
  const showMission = () => {
    const box = $('tm-mission');
    if (mi >= missions.length) { box.innerHTML = '<p><b>Alla tre uppdrag klara.</b> Nu kan du starta utmaningen – eller fortsätta testa maskinen.</p>'; return; }
    const [t, text] = missions[mi];
    box.innerHTML = `<p><b>Uppdrag ${mi + 1} av ${missions.length}.</b> Gissa först: <i>när</i> och <i>hur</i> händer det här? Ställ sedan in tidsmaskinen så att verbet får samma tempus.</p>
      <p class="ex" lang="en">${text}</p>${solved ? `<p class="feedback ok">✓ Ja – det är ${TENSES[t].en}: ${TENSES[t].rule}</p><button class="secondary" type="button" id="tm-nextm">${mi + 1 < missions.length ? 'Nästa uppdrag' : 'Klart'}</button>` : ''}`;
    if (solved) $('tm-nextm').onclick = () => { mi++; solved = false; showMission(); check(); };
  };
  const check = () => { if (mi < missions.length && !solved && MACHINE[when][how][0] === missions[mi][0]) { solved = true; G.right(); showMission(); } };
  const show = () => {
    const [t, text, note] = MACHINE[when][how]; seen.add(t); const T = TENSES[t];
    $('tm-when').value = String(when); $('tm-when').setAttribute('aria-valuetext', WHEN_LONG[when]);
    $('tm-stops').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.w === when)));
    $('tm-how').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.h === how)));
    $('tm-line').innerHTML = machineSvg(when, how);
    $('tm-sentence').innerHTML = text;
    $('tl-show').innerHTML = `<h3>${tname(t)}</h3>${note ? `<p class="note-line">${note}</p>` : ''}<p><b>När:</b> ${T.rule[0].toUpperCase() + T.rule.slice(1)}</p><p><b>Form:</b> ${T.form}</p>
      <p class="sig"><b>Signalord:</b> <span lang="en">${T.signals}</span></p>`;
    $('tl-seen').textContent = seen.size < 6 ? `Du har hittat ${seen.size} av 6 tempus i maskinen.` : 'Du har hittat alla sex tempus.';
    G.tone(440 + ORDER.indexOf(t) * 60, 0.06, 0.12);
    check();
  };
  $('tm-when').oninput = () => { when = +$('tm-when').value; show(); };
  $('tm-stops').querySelectorAll('button').forEach((b) => { b.onclick = () => { when = +b.dataset.w; show(); }; });
  $('tm-how').querySelectorAll('button').forEach((b) => { b.onclick = () => { how = b.dataset.h; show(); }; });
  showMission(); show();
  $('tl-go').onclick = () => {
    $('tl-explore').hidden = true;
    // one sentence for each tense, in random order
    const items = shuffle(ORDER).map((t) => task(pickOne(FRAMES.filter((f) => f.t === t))));
    round('tl', items, (k, R) => {
      $('tl-fb').textContent = ''; $('tl-fb').className = 'feedback'; $('tl-next').hidden = true; let missed = false; let done = false;
      const card = $('tl-card'); card.innerHTML = `<span lang="en">${sentence(k, `<b>${form(k.t, k.subj, k.F)}</b>`)}</span>`; card.dataset.locked = ''; delete card.dataset.locked;
      card.classList.remove('placed'); card.setAttribute('aria-label', plain(k, form(k.t, k.subj, k.F)));
      $('tl-targets').innerHTML = ORDER.map((t) => `<button class="target" type="button" data-t="${t}" aria-label="${TENSES[t].en}: ${TENSES[t].rule}">${timeline(t)}<span>${TENSES[t].en}</span></button>`).join('');
      const choose = (btn) => {
        if (done || btn.classList.contains('wrong')) return; const t = btn.dataset.t;
        if (t === k.t) {
          done = true; btn.classList.add('right'); card.classList.add('placed'); card.dataset.locked = '1';
          const back = R.report(!missed);
          feedback($('tl-fb'), true, `✓ Rätt! ${TENSES[t].en}: ${TENSES[t].rule} Signalordet <b lang="en">${signalOf(k)}</b> visar det.`);
          $('tl-next').hidden = false; $('tl-next').focus({ preventScroll: true });
        } else {
          missed = true; btn.classList.add('wrong'); G.sk('hint');
          feedback($('tl-fb'), false, `✗ Inte riktigt. Den tidslinjen är ${TENSES[t].en}: ${TENSES[t].rule} Titta på <b lang="en">${signalOf(k)}</b> och på verbet <b lang="en">${form(k.t, k.subj, k.F)}</b> – prova en annan.${R.again ? '' : '<br><span class="again">↺ Den här meningen kommer tillbaka senare i omgången.</span>'}`);
        }
      };
      $('tl-targets').querySelectorAll('.target').forEach((b) => { b.onclick = () => choose(b); });
      draggable(card, '.target', choose);
      $('tl-next').onclick = R.next;
    });
  };
}

/* ---------- Station 2: signal words ---------- */
function startSignal() {
  const items = shuffle(FRAMES).slice(0, 6).map(task);
  round('sig', items, (k, R) => {
    $('sig-fb').textContent = ''; $('sig-fb').className = 'feedback'; $('sig-next').hidden = true; $('sig-choices').innerHTML = '';
    let missed = false; let step = 1;
    $('sig-step').innerHTML = '<b>Steg 1 av 2.</b> Tryck på det ord som visar <b>när</b> det händer.';
    // every word a button; the signal words share data-sig
    const words = (s, sig) => s.split(/(\s+)/).map((w) => (!/[A-Za-z0-9]/.test(w) ? w : `<button type="button" class="w"${sig ? ' data-sig="1"' : ''}>${w}</button>`)).join('');
    const html = sentence(k, '\u0001', (w) => `\u0002${w}\u0003`);
    const [before, rest] = html.split('\u0002'); const [sigw, after] = rest.split('\u0003');
    const gap = `<span class="gap">_____ <i>(${k.v})</i></span>`;
    const part = (s) => s.split('\u0001').map((x) => words(x)).join(gap);
    $('sig-text').innerHTML = `<span lang="en">${part(before)}${words(sigw, true)}${part(after)}</span>`;
    $('sig-text').querySelectorAll('.w').forEach((b) => {
      b.onclick = () => {
        if (step !== 1 || b.classList.contains('wrong')) return;
        if (b.dataset.sig) {
          step = 2; $('sig-text').querySelectorAll('[data-sig]').forEach((x) => x.classList.add('right'));
          $('sig-text').querySelectorAll('.w').forEach((x) => { x.disabled = true; });
          feedback($('sig-fb'), true, `✓ Ja! <b lang="en">${signalOf(k)}</b> pekar på ${TENSES[k.t].en}: ${TENSES[k.t].rule}`);
          stepTwo();
        } else {
          missed = true; b.classList.add('wrong'); G.sk('hint');
          feedback($('sig-fb'), false, `✗ <b lang="en">${b.textContent}</b> säger inget om tiden. Leta efter ett ord som <i lang="en">yesterday, now, since, every, when</i> eller <i lang="en">tomorrow</i>.`);
        }
      };
    });
    const stepTwo = () => {
      $('sig-step').innerHTML = '<b>Steg 2 av 2.</b> Vilken verbform passar?';
      const right = form(k.t, k.subj, k.F, Math.random() < 0.35);
      const others = shuffle(ORDER.filter((t) => t !== k.t && !(k.t === 'pastc' && t === 'past') && !(k.t === 'fut' && false)))
        .map((t) => ({ t, s: form(t, k.subj, k.F) })).filter((o, i, a) => o.s !== right && a.findIndex((x) => x.s === o.s) === i).slice(0, 3);
      pick($('sig-choices'), [{ html: right, ok: true, t: k.t }, ...others.map((o) => ({ html: o.s, t: o.t }))], (o, first) => {
        if (o.ok) {
          const back = R.report(first && !missed);
          $('sig-text').querySelector('.gap').outerHTML = `<b class="filled">${right}</b>`;
          feedback($('sig-fb'), true, `✓ Rätt! <b lang="en">${signalOf(k)}</b> → ${TENSES[k.t].en}: ${TENSES[k.t].form}.${againNote(back)}`);
          $('sig-next').hidden = false; $('sig-next').onclick = R.next;
        } else {
          feedback($('sig-fb'), false, `✗ <b lang="en">${o.html}</b> är ${TENSES[o.t].en} – ${TENSES[o.t].rule} Men <b lang="en">${signalOf(k)}</b> visar ${TENSES[k.t].en}: ${TENSES[k.t].rule} Formen är ${TENSES[k.t].form}.`);
        }
      });
    };
  });
}

/* ---------- Station 3: the verb builder ---------- */
// What did the pupil build, and why is it not right here? Explains the mistake, not just the answer.
function diagnose(k, aux, verb) {
  const { subj, F, t } = k; const T = TENSES[t]; const sig = `<b lang="en">${signalOf(k)}</b>`;
  const auxKind = !aux ? 'none' : aux === 'will' ? 'will' : / going to$/.test(aux) ? 'goingto' : ['am', 'is', 'are'].includes(aux) ? 'be' : ['was', 'were'].includes(aux) ? 'was' : 'have';
  const vKind = verb === F.ing ? 'ing' : verb === F.base && verb === F.pp && auxKind === 'have' ? 'pp' : verb === F.base ? 'base' : verb === F.s ? 's' : verb === F.past && auxKind !== 'have' ? 'past' : verb === F.pp ? 'pp' : 'past';
  const built = { 'none|base': 'ps', 'none|s': 'ps', 'be|ing': 'pc', 'none|past': 'past', 'was|ing': 'pastc', 'have|pp': 'pp', 'will|base': 'fut', 'goingto|base': 'fut' }[`${auxKind}|${vKind}`];
  // 1. the wrong tense altogether: explain what the signal words ask for
  if (built && built !== t) {
    if (t === 'pastc' && built === 'past') return `Med past simple låter det som att det började <i>efter</i>. Här pågick det redan ${sig} något annat hände → <b>was / were + -ing</b>.`;
    if (t === 'pp' && built === 'past') return `${sig} knyter ihop då med nu – det är inte avslutat. Då blir det present perfect: <b>have / has + tredje formen</b>.`;
    if (t === 'past' && built === 'pp') return `${sig} är en avslutad tid förr. Där fungerar inte present perfect – använd past simple (andra formen).`;
    if (t === 'ps' && built === 'pc') return `${sig} visar en vana, inte något som pågår just nu. Vanor = present simple, utan am/is/are.`;
    if (t === 'pc' && built === 'ps') return `${sig} visar att det pågår just nu → <b>am / is / are + -ing</b>.`;
    return `Du byggde ${TENSES[built].en}. Men ${sig} visar ${T.en}: ${T.rule} Formen är ${T.form}.`;
  }
  const want = { ps: ['none'], past: ['none'], pc: ['be'], pastc: ['was'], pp: ['have'], fut: ['will', 'goingto'] }[t];
  if (!want.includes(auxKind)) {
    if (auxKind === 'none' && vKind === 'ing' && (t === 'pc' || t === 'pastc')) return `-ing-formen kan inte stå ensam. ${sig} visar ${T.en}, och då behövs ${t === 'pastc' ? '<b>was / were</b>' : '<b>am / is / are</b>'} framför.`;
    if (auxKind === 'none' && vKind === 'pp') return `<b>${verb}</b> är tredje formen – den behöver have/has framför sig. Och ${sig} visar ${T.en}: ${T.form}.`;
    return `${sig} visar ${T.en}: ${T.rule} Formen är ${T.form}.${want[0] === 'none' ? ' Här behövs inget hjälpverb.' : ''}`;
  }
  // 2. the right kind of auxiliary: agreement and the form after it
  if (auxKind === 'will' && verb !== F.base) return `Efter <b>will</b> kommer alltid grundformen: will ${F.base}.`;
  if (auxKind === 'goingto' && aux !== `${subj.be} going to`) return `Med <b lang="en">${subj.t}</b> blir det <b>${subj.be}</b> going to (I am, he/she/it is, you/we/they are).`;
  if (auxKind === 'goingto' && verb !== F.base) return `Efter <b>going to</b> kommer grundformen: going to ${F.base}.`;
  if (auxKind === 'have' && aux !== subj.have) return `<b lang="en">${subj.t}</b> tar <b>${subj.have}</b>: he, she, it och ett namn tar has – alla andra have.`;
  if (auxKind === 'have') return `Efter have/has kommer tredje formen (participet): ${subj.have} <b>${F.pp}</b> – inte ${verb}.`;
  if (auxKind === 'be' && aux !== subj.be) return `Med <b lang="en">${subj.t}</b> blir det <b>${subj.be}</b>: I am, he/she/it is, you/we/they are.`;
  if (auxKind === 'was' && aux !== subj.was) return `Med <b lang="en">${subj.t}</b> blir det <b>${subj.was}</b>: I/he/she/it was, you/we/they were.`;
  if (auxKind === 'be' || auxKind === 'was') return `Efter ${aux} behöver verbet -ing här: ${aux} <b>${F.ing}</b>.`;
  if (t === 'ps' && subj.s3 && verb === F.base) return `Glöm inte -s! Med he, she, it eller ett namn får verbet -s i present simple: <b>${F.s}</b>.`;
  if (t === 'ps' && !subj.s3 && verb === F.s) return `Bara he, she, it (och ett namn) får -s. Med <b lang="en">${subj.t}</b> blir det <b>${F.base}</b>.`;
  if (vKind === 'pp') return `<b>${verb}</b> är tredje formen – den behöver have/has framför sig. Past simple är andra formen: <b>${F.past}</b>.`;
  return `${sig} visar ${T.en}: ${T.rule} Formen är ${T.form}.`;
}
function startBuild() {
  const items = shuffle(ORDER.flatMap((t) => [t])).map((t) => task(pickOne(FRAMES.filter((f) => f.t === t))));
  round('build', items, (k, R) => {
    const { subj, F } = k; let missed = false; let done = false; const fill = { aux: '', verb: '' }; let hints = 0;
    $('build-fb').textContent = ''; $('build-fb').className = 'feedback'; $('build-next').hidden = true; $('build-check').hidden = false; $('build-check').disabled = true;
    $('build-hint').hidden = false; $('build-hint').textContent = 'Ledtråd';
    // a hint, one step at a time (Khan: worked example → try with a hint → try alone). A task solved with a hint comes back to do alone.
    const T = TENSES[k.t];
    const auxHint = { ps: subj.s3 ? `Inget hjälpverb. Men <b lang="en">${subj.t}</b> är he/she/it – tänk på -s.` : 'Inget hjälpverb, och inget -s.',
      pc: `Med <b lang="en">${subj.t}</b> blir hjälpverbet <b lang="en">${subj.be}</b>.`, past: 'Inget hjälpverb – bara andra formen av verbet.',
      pastc: `Med <b lang="en">${subj.t}</b> blir hjälpverbet <b lang="en">${subj.was}</b>.`, pp: `Med <b lang="en">${subj.t}</b> blir hjälpverbet <b lang="en">${subj.have}</b>.`,
      fut: 'Hjälpverbet är <b lang="en">will</b> (eller <b lang="en">' + subj.be + ' going to</b>).' }[k.t];
    const steps = [`Steg 1: signalordet <b lang="en">${signalOf(k)}</b> visar <b>${T.en}</b> – ${T.rule}`, `Steg 2: ${T.en} byggs så här: ${T.form}.`, `Steg 3: ${auxHint}`];
    $('build-hint').onclick = () => {
      if (done || hints >= steps.length) return;
      hints++; missed = true; G.sk('hint');
      $('build-fb').className = 'feedback hint'; $('build-fb').innerHTML = steps.slice(0, hints).join('<br>') + (R.again ? '' : '<br><span class="again">↺ Med ledtråd – den kommer tillbaka senare så att du får göra den själv.</span>');
      $('build-hint').textContent = hints < steps.length ? 'Nästa ledtråd' : 'Inga fler ledtrådar'; $('build-hint').disabled = hints >= steps.length;
    };
    $('build-hint').disabled = false;
    const slots = '<span class="slot" data-slot="aux" role="button" tabindex="0" aria-label="Hjälpverb – tomt">hjälpverb</span> <span class="slot" data-slot="verb" role="button" tabindex="0" aria-label="Verbform – tomt">verb</span>';
    $('build-text').innerHTML = `<span lang="en">${sentence(k, `<span class="slots">${slots}</span> <i class="base">(${F.base})</i>`, (w) => `<span class="sigw">${w}</span>`)}</span>`;
    const otherBe = { am: 'is', is: 'are', are: 'is' }[subj.be]; const otherHave = subj.have === 'has' ? 'have' : 'has';
    const auxes = ['', subj.be, otherBe, subj.was, subj.have, otherHave, 'will', `${subj.be} going to`];
    const verbs = [...new Set([F.base, F.s, F.ing, F.past, F.pp])];
    $('build-aux').innerHTML = auxes.map((a) => `<button type="button" class="tile" data-kind="aux" data-v="${a}" lang="en">${a || '(inget)'}</button>`).join('');
    $('build-verb').innerHTML = shuffle(verbs).map((v) => `<button type="button" class="tile" data-kind="verb" data-v="${v}" lang="en">${v}</button>`).join('');
    const paint = () => {
      for (const kind of ['aux', 'verb']) {
        const s = $('build-text').querySelector(`[data-slot=${kind}]`); const v = fill[kind];
        s.textContent = v || (kind === 'aux' ? (fill.auxSet ? '–' : 'hjälpverb') : 'verb'); s.classList.toggle('full', !!v || (kind === 'aux' && !!fill.auxSet));
        s.setAttribute('aria-label', `${kind === 'aux' ? 'Hjälpverb' : 'Verbform'} – ${v || (kind === 'aux' && fill.auxSet ? 'inget' : 'tomt')}`);
        s.classList.remove('bad');
      }
      document.querySelectorAll('#build .tile').forEach((b) => b.classList.toggle('used', b.dataset.kind === 'aux' ? (fill.auxSet && fill.aux === b.dataset.v) : fill.verb === b.dataset.v));
      $('build-check').disabled = done || !fill.verb;
    };
    const put = (b) => {
      if (done || b.dataset.dragged) return; G.tone(520, 0.05, 0.08);
      if (b.dataset.kind === 'aux') { fill.aux = b.dataset.v; fill.auxSet = true; } else fill.verb = b.dataset.v;
      $('build-fb').textContent = ''; $('build-fb').className = 'feedback'; paint();
    };
    document.querySelectorAll('#build .tile').forEach((b) => {
      b.onclick = () => put(b);
      draggable(b, '.slot', (slot) => { if (slot.dataset.slot === b.dataset.kind) { delete b.dataset.dragged; put(b); } });
    });
    $('build-text').querySelectorAll('.slot').forEach((s) => {
      const clear = () => { if (done) return; if (s.dataset.slot === 'aux') { fill.aux = ''; fill.auxSet = false; } else fill.verb = ''; paint(); };
      s.onclick = clear; s.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clear(); } };
    });
    paint();
    $('build-check').onclick = () => {
      const aux = fill.aux; const verb = fill.verb;
      const ok = k.t === 'fut' ? verb === F.base && (aux === 'will' || aux === `${subj.be} going to`)
        : `${aux}|${verb}` === { ps: `|${subj.s3 ? F.s : F.base}`, pc: `${subj.be}|${F.ing}`, past: `|${F.past}`, pastc: `${subj.was}|${F.ing}`, pp: `${subj.have}|${F.pp}` }[k.t];
      if (ok) {
        done = true; const back = R.report(!missed);
        $('build-text').querySelectorAll('.slot').forEach((s) => s.classList.add('good'));
        feedback($('build-fb'), true, `✓ Rätt! <span lang="en">${plain(k, (aux ? aux + ' ' : '') + verb)}</span><br>${TENSES[k.t].en}: ${TENSES[k.t].form}.${k.t === 'fut' ? ` <span lang="en">(${aux === 'will' ? `${subj.be} going to ${F.base}` : `will ${F.base}`})</span> går också bra.` : ''}${againNote(back)}`);
        $('build-check').hidden = true; $('build-hint').hidden = true; $('build-next').hidden = false; $('build-next').onclick = R.next; paint();
      } else {
        missed = true; G.sk('hint');
        $('build-text').querySelectorAll('.slot').forEach((s) => s.classList.add('bad'));
        feedback($('build-fb'), false, `✗ Inte riktigt: <i lang="en">${(aux ? aux + ' ' : '') + verb}</i>. ${diagnose(k, aux, verb)} Ändra och kolla igen.`);
      }
    };
  });
}

/* ---------- Station 4: irregular verbs ---------- */
// base, past simple, past participle, Swedish
const IRREG = `become became become bli|begin began begun börja|break broke broken ha sönder|bring brought brought ta med|build built built bygga|buy bought bought köpa
|catch caught caught fånga|choose chose chosen välja|come came come komma|cut cut cut skära|do did done göra|draw drew drawn rita|drink drank drunk dricka
|drive drove driven köra|eat ate eaten äta|fall fell fallen falla|feel felt felt känna|find found found hitta|fly flew flown flyga|forget forgot forgotten glömma
|give gave given ge|go went gone gå, åka|grow grew grown växa|hear heard heard höra|hide hid hidden gömma|hit hit hit slå, träffa|hurt hurt hurt göra ont|keep kept kept behålla
|know knew known veta, känna|leave left left lämna, gå|lose lost lost förlora, tappa|make made made göra, tillverka|meet met met träffa|pay paid paid betala|put put put lägga, ställa
|ride rode ridden rida, cykla|ring rang rung ringa|run ran run springa|say said said säga|see saw seen se|sell sold sold sälja|send sent sent skicka|sing sang sung sjunga
|sit sat sat sitta|sleep slept slept sova|speak spoke spoken tala|spend spent spent spendera, tillbringa|stand stood stood stå|steal stole stolen stjäla|swim swam swum simma
|take took taken ta|teach taught taught undervisa|tell told told berätta|think thought thought tänka, tro|throw threw thrown kasta|understand understood understood förstå
|wake woke woken vakna|wear wore worn ha på sig|win won won vinna|write wrote written skriva`.split('|').map((l) => { const [base, past, pp, ...sv] = l.trim().split(' '); return { base, past, pp, sv: sv.join(' ') }; });
const regular = (b) => (/[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ied' : /e$/.test(b) ? b + 'd' : /^[^aeiou]*[aeiou][bdgmnprt]$/.test(b) ? b + b.slice(-1) + 'ed' : b + 'ed');
const pattern = (v) => (v.base === v.past && v.past === v.pp ? ['A – A – A', 'samma i alla tre'] : v.past === v.pp ? ['A – B – B', 'andra och tredje formen är lika']
  : v.base === v.pp ? ['A – B – A', 'första och tredje formen är lika'] : ['A – B – C', 'tre olika former']);
function startIrregular() {
  round('irr', shuffle(IRREG).slice(0, 8), (v, R) => {
    let missed = false; let step = 1;
    $('irr-fb').textContent = ''; $('irr-fb').className = 'feedback'; $('irr-next').hidden = true;
    const ladder = () => {
      const cell = (n, label, val, on) => `<div class="rung${on ? ' on' : ''}${val ? ' full' : ''}"><small>${n}. ${label}</small><b lang="en">${val || '?'}</b></div>`;
      $('irr-ladder').innerHTML = cell(1, 'grundform', v.base, false) + cell(2, 'past simple', step > 1 ? v.past : '', step === 1)
        + cell(3, 'past participle', step > 2 ? v.pp : '', step === 2) + `<p class="gloss">${v.base} = ${v.sv}</p>`;
    };
    const ask = () => {
      ladder();
      const right = step === 1 ? v.past : v.pp;
      const cands = step === 1 ? [regular(v.base), v.pp, v.base, regular(v.past), v.base + 'en', v.past + 'ed']
        : [v.past, regular(v.base), v.pp === v.base ? v.past + 'ed' : v.base, v.past + 'en', regular(v.past), v.past + 'ed'];
      const wrong = [...new Set(cands)].filter((c) => c !== right).slice(0, 3);
      $('irr-step').innerHTML = step === 1 ? `<b>Steg 1.</b> Past simple av <b lang="en">${v.base}</b>? <span class="hintline">(<span lang="en">Yesterday I …</span>)</span>`
        : `<b>Steg 2.</b> Past participle av <b lang="en">${v.base}</b>? <span class="hintline">(<span lang="en">I have …</span>)</span>`;
      pick($('irr-choices'), [{ html: right, ok: true }, ...wrong.map((w) => ({ html: w }))], (o, first) => {
        if (!first) missed = true;
        if (!o.ok) {
          const why = o.html === v.base ? `<b>${v.base}</b> är grundformen. ${step === 1 ? 'Past simple är andra formen.' : 'Efter have/has behövs tredje formen.'}`
            : o.html === regular(v.base) ? `${v.base} är oregelbundet – det får inte -ed.`
            : step === 1 && o.html === v.pp ? `<b>${v.pp}</b> är tredje formen (efter have/has). Past simple är andra formen.`
              : step === 2 && o.html === v.past ? `<b>${v.past}</b> är past simple (yesterday I ${v.past}). Efter have/has behövs tredje formen.`
                : o.html.endsWith('ed') && o.html !== regular(v.base) ? 'Formen är redan böjd – den får inte -ed en gång till.' : 'Den formen finns inte.';
          feedback($('irr-fb'), false, `✗ ${why} Prova igen.`); return;
        }
        if (step === 1) { step = 2; feedback($('irr-fb'), true, `✓ <span lang="en">Yesterday I <b>${v.past}</b>.</span>`); setTimeout(ask, 650); return; }
        step = 3; ladder();
        const back = R.report(!missed); const [p, d] = pattern(v);
        feedback($('irr-fb'), true, `✓ <b lang="en">${v.base} – ${v.past} – ${v.pp}</b>. Mönster <b>${p}</b>: ${d}.${againNote(back)}`);
        $('irr-step').innerHTML = '<b>Klart!</b> Säg alla tre högt för dig själv.';
        $('irr-next').hidden = false; $('irr-next').onclick = R.next;
      });
    };
    ask();
  });
}

/* ---------- Station 5: fix the text ---------- */
// {verb} a right verb, [wrong|right|other|other|why] the one that is wrong
const TEXTS = [
  ['Chatt', 'Last weekend we {went} to Gothenburg. We [have visited|visited|were visiting|visit|<i>On Saturday</i> och <i>last weekend</i> är avslutad tid → past simple.] Liseberg on Saturday and {took} the tram back.'],
  ['Om min syster', 'My sister {is} crazy about football. She [play|plays|is play|playing|Vana (every Tuesday) och <i>she</i> → present simple med -s: she plays.] every Tuesday and Thursday, and she never {misses} a match.'],
  ['Chatt', 'Can you call me later? I [do|am doing|did|have done|<i>Right now</i> → något som pågår just nu: am doing.] my homework right now, so I {can\'t} talk.'],
  ['Dagbok', 'I [know|have known|knew|am knowing|<i>Since</i> → från då fram till nu: have known.] Sam since we {were} six, and he {is} still my best friend.'],
  ['Dagbok', 'Yesterday I [have lost|lost|lose|was losing|<i>Yesterday</i> är avslutad tid → past simple: lost.] my phone on the bus. Luckily, the driver {found} it and {gave} it back.'],
  ['Chatt', 'Have you ever [eat|eaten|ate|eating|Efter <i>have</i> kommer tredje formen: eat – ate – eaten.] sushi? I {tried} it last summer and {loved} it.'],
  ['Berättelse', 'I {was walking} home when it {started} to rain. I [run|ran|have run|was run|Berättelsen är i dåtid → past simple: run – ran – run.] to the bus stop and {waited} there for twenty minutes.'],
  ['Chatt', 'Don\'t worry about the party tomorrow. I [bring|will bring|brought|have brought|Ett löfte om något sen (tomorrow, I promise) → will bring.] the snacks, I {promise}.'],
  ['Skolbloggen', 'Our class [has gone|went|goes|is going|<i>Two weeks ago</i> är avslutad tid → past simple: went.] to the museum two weeks ago. It {was} more fun than I {expected}.'],
  ['Chatt', 'Listen! Someone [plays|is playing|played|has played|<i>Listen!</i> → det pågår just nu: is playing.] the piano in the music room. I {think} it {is} Leo.'],
  ['Om min familj', 'My dad [work|works|is work|working|Vana och <i>he</i> (my dad) → present simple med -s: works.] at a hospital. He usually {starts} at seven and {comes} home at four.'],
  ['Berättelse', 'I {was reading} in bed when the lights suddenly [were going|went|have gone|go|Den korta händelsen som avbryter → past simple: went. Det som pågick → was reading.] out. Everything {was} dark!'],
  ['Chatt', 'Look at those dark clouds! It [rains|is going to rain|rained|has rained|Vi ser tecken på det nu (Look at those clouds!) → is going to rain.] any minute. {Take} an umbrella!'],
  ['Mejl', 'This {is} my third year at this school. I [was|have been|am being|be|<i>Since</i> year 7 och fram till nu → present perfect: have been.] here since year 7.'],
  ['Om mig', 'Last summer I [have worked|worked|work|am working|<i>Last summer</i> är avslutad tid → past simple: worked.] at a café. I {served} coffee and {cleaned} tables.'],
  ['Om min bror', 'Every morning my brother [is taking|takes|took|has taken|<i>Every morning</i> → vana → present simple: takes.] the 7.15 bus, but today he {is walking} because the bus {is} late.'],
  ['Dagbok', 'When I {was} little, I [am|was|have been|be|<i>When I was little</i> → förr, avslutat → past simple: was.] afraid of dogs. Now I {have} two!'],
];
// What is this verb form? Used to explain the pupil's own wrong choice in "Rätta texten".
const FORMS = (() => {
  const base = new Set(); const s3 = new Set(); const past = new Set(); const ppOnly = new Set();
  for (const v of Object.values(VERBS)) { base.add(v.base); s3.add(v.s); past.add(v.past); if (v.pp !== v.past) ppOnly.add(v.pp); }
  for (const v of IRREG) { base.add(v.base); past.add(v.past); if (v.pp !== v.past && v.pp !== v.base) ppOnly.add(v.pp); }
  for (const b of base) s3.add(/(s|sh|ch|x|o)$/.test(b) ? b + 'es' : /[^aeiou]y$/.test(b) ? b.slice(0, -1) + 'ies' : b + 's');
  return { base, s3, past, ppOnly };
})();
function tenseOf(w) {
  w = w.toLowerCase();
  if (/^(am|is|are) going to /.test(w) || /^will /.test(w)) return 'future';
  if (/^(am|is|are) \w+ing$/.test(w)) return 'present continuous';
  if (/^(was|were) \w+ing$/.test(w)) return 'past continuous';
  if (/^(have|has) /.test(w)) return 'present perfect';
  if (FORMS.ppOnly.has(w)) return 'present perfect (have/has + tredje formen)';
  if (['was', 'were'].includes(w) || FORMS.past.has(w)) return 'past simple';
  return 'present simple';
}
function whatForm(o) {
  const w = o.toLowerCase(); const b = `<b lang="en">${o}</b>`;
  if (/^(am|is|are) going to /.test(w) || /^will /.test(w)) return `${b} är future – något som ska hända sen.`;
  if (/^(am|is|are) \w+ing$/.test(w)) return `${b} är present continuous – något som pågår just nu.`;
  if (/^(was|were) \w+ing$/.test(w)) return `${b} är past continuous – något som pågick förr när något annat hände.`;
  if (/^(have|has) /.test(w)) return `${b} är present perfect – från då fram till nu, eller en erfarenhet utan bestämd tid.`;
  if (/^(am|is|are|was|were) \w+$/.test(w)) return `${b} fungerar inte: efter am/is/are/was/were behöver verbet -ing för att visa att något pågår.`;
  if (w === 'be') return `${b} är grundformen – den kan inte stå ensam efter <i lang="en">I</i>.`;
  if (['am', 'is', 'are'].includes(w)) return `${b} är present simple av be – nu.`;
  if (['was', 'were'].includes(w)) return `${b} är past simple av be – förr, avslutat.`;
  if (/ing$/.test(w)) return `${b} är bara -ing-formen – den kan inte stå ensam utan am/is/are eller was/were.`;
  if (FORMS.ppOnly.has(w)) return `${b} är tredje formen – den behöver have/has framför sig.`;
  if (FORMS.past.has(w) || /ed$/.test(w)) return `${b} är past simple – något som hände och tog slut vid en bestämd tid förr.`;
  if (FORMS.s3.has(w) && !FORMS.base.has(w)) return `${b} är present simple med -s – en vana eller ett faktum, med he/she/it.`;
  return `${b} är grundformen: present simple – en vana eller ett faktum (utan -s).`;
}
function startFix() {
  round('fix', shuffle(TEXTS).slice(0, 5), ([kind, text], R) => {
    let missed = false; let found = false;
    $('fix-fb').textContent = ''; $('fix-fb').className = 'feedback'; $('fix-next').hidden = true; $('fix-choices').innerHTML = '';
    $('fix-kind').textContent = kind;
    $('fix-step').innerHTML = '<b>Steg 1.</b> Ett av de markerade verben står i fel tempus. Tryck på det.';
    const [, wrongW, rightW, o1, o2, why] = text.match(/\[([^|]+)\|([^|]+)\|([^|]+)\|([^|]+)\|([^\]]+)\]/);
    $('fix-text').innerHTML = text.replace(/\{([^}]+)\}/g, (m, w) => `<button type="button" class="vb">${w}</button>`)
      .replace(/\[[^\]]+\]/, `<button type="button" class="vb" data-bad="1">${wrongW}</button>`);
    $('fix-text').querySelectorAll('.vb').forEach((b) => {
      b.onclick = () => {
        if (found || b.classList.contains('okv')) return;
        if (b.dataset.bad) {
          found = true; b.classList.add('bad'); $('fix-text').querySelectorAll('.vb').forEach((x) => { x.disabled = true; });
          feedback($('fix-fb'), true, `✓ Ja, <b lang="en">${wrongW}</b> är fel här.`);
          $('fix-step').innerHTML = `<b>Steg 2.</b> Vad ska det stå i stället för <b lang="en">${wrongW}</b>?`;
          pick($('fix-choices'), [{ html: rightW, ok: true }, { html: o1 }, { html: o2 }], (o, first) => {
            if (!o.ok) { G.sk('hint'); feedback($('fix-fb'), false, `✗ ${whatForm(o.html)} Här behövs <b>${tenseOf(rightW)}</b>. Läs meningen igen: vilket ord visar tiden?`); return; }
            const back = R.report(first && !missed);
            b.textContent = rightW; b.classList.remove('bad'); b.classList.add('fixed');
            feedback($('fix-fb'), true, `✓ Rätt: <b lang="en">${rightW}</b>. ${why}${againNote(back)}`);
            $('fix-step').innerHTML = '<b>Rättat!</b> Läs hela texten en gång till.';
            $('fix-next').hidden = false; $('fix-next').onclick = R.next;
          });
        } else {
          missed = true; b.classList.add('okv'); b.insertAdjacentHTML('beforeend', ' ✓'); G.sk('hint');
          feedback($('fix-fb'), false, `<b lang="en">${b.textContent.replace(' ✓', '')}</b> stämmer – det passar med resten av meningen. Leta vidare: vilket ord visar <i>när</i>, och följer verbet det?`);
        }
      };
    });
  });
}

/* ---------- Station 6: the final quiz ---------- */
// [question, right, three wrong, the explanation (shown after any answer)]
const BANK = [
  ['Vilken mening är rätt?', 'She plays tennis every Friday.', 'She play tennis every Friday.', 'She is play tennis every Friday.', 'She playing tennis every Friday.', 'Vana (every Friday) → present simple, och <i>she</i> får -s: plays.'],
  ['Vilken mening är rätt?', 'I saw Emma yesterday.', 'I have seen Emma yesterday.', 'I see Emma yesterday.', 'I seen Emma yesterday.', '<i>Yesterday</i> är avslutad tid → past simple: saw. Present perfect går inte med yesterday.'],
  ['Vilken mening är rätt?', 'We have lived here since 2018.', 'We live here since 2018.', 'We lived here since 2018.', 'We are living here since 2018.', '<i>Since</i> → från då fram till nu → present perfect: have lived.'],
  ['Vilken mening är rätt?', 'Be quiet! The baby is sleeping.', 'Be quiet! The baby sleeps.', 'Be quiet! The baby slept.', 'Be quiet! The baby is sleep.', 'Det pågår just nu → am/is/are + -ing: is sleeping.'],
  ['Vilken mening är rätt?', 'I was cooking when you called.', 'I cooked when you called.', 'I am cooking when you called.', 'I was cook when you called.', 'Något pågick (was cooking) när något kort hände (called).'],
  ['Vilken mening är rätt?', 'I think it will snow tomorrow.', 'I think it snows tomorrow.', 'I think it snowed tomorrow.', 'I think it will snows tomorrow.', 'En gissning om sen → will + grundform: will snow (aldrig will snows).'],
  ['Vad är past simple av <i>go</i>?', 'went', 'goed', 'gone', 'wented', 'go – went – gone. <i>Gone</i> är tredje formen och behöver have/has.'],
  ['Vad är tredje formen (past participle) av <i>write</i>?', 'written', 'wrote', 'writed', 'writen', 'write – wrote – written, med två t.'],
  ['Vad är past simple av <i>buy</i>?', 'bought', 'buyed', 'brought', 'buyd', 'buy – bought – bought. <i>Brought</i> kommer från bring.'],
  ['Vad är tredje formen av <i>swim</i>?', 'swum', 'swam', 'swimmed', 'swummed', 'swim – swam – swum: i – a – u, som sing – sang – sung.'],
  ['Vad är past simple av <i>think</i>?', 'thought', 'thinked', 'thank', 'thinking', 'think – thought – thought.'],
  ['Vilket ord visar oftast present perfect?', 'since', 'yesterday', 'ago', 'last week', '<i>Since</i> knyter ihop då med nu. Yesterday, ago och last week är avslutad tid → past simple.'],
  ['Vilket ord visar oftast present continuous?', 'at the moment', 'every day', 'last night', 'usually', '<i>At the moment</i> = just nu → am/is/are + -ing.'],
  ['Vilket ord visar oftast present simple?', 'usually', 'right now', 'tomorrow', 'two days ago', '<i>Usually</i> beskriver en vana → present simple.'],
  ['Fyll i: “Look! Leo ___ for the bus.”', 'is running', 'runs', 'ran', 'has run', '<i>Look!</i> → det händer nu → is running.'],
  ['Fyll i: “My friends ___ to Spain in 2022.”', 'went', 'have gone', 'go', 'are going', '<i>In 2022</i> är ett årtal som är förbi → past simple: went.'],
  ['Fyll i: “Leo ___ his homework yet.”', 'hasn\'t finished', 'didn\'t finished', 'doesn\'t finished', 'isn\'t finish', '<i>Yet</i> i en nekad mening → present perfect: hasn\'t finished (inte ännu, fram till nu).'],
  ['Fyll i: “___ you ever been to London?”', 'Have', 'Did', 'Were', 'Are', '<i>Ever</i> frågar om en erfarenhet → present perfect: Have you ever been …?'],
  ['Fyll i: “What ___ you do last weekend?”', 'did', 'have', 'do', 'are', 'Fråga om en avslutad tid (last weekend) → did + grundform: What did you do?'],
  ['Fyll i: “I ___ the dishes – I promise!”', 'will do', 'do', 'did', 'have done', 'Ett löfte om sen → will + grundform.'],
  ['Fyll i: “My mum ___ coffee. She drinks tea.”', 'doesn\'t drink', 'don\'t drink', 'isn\'t drink', 'doesn\'t drinks', 'Nekad present simple med he/she/it: doesn\'t + grundform (drink, utan -s).'],
  ['Fyll i: “Look at the time! We ___ the train.”', 'are going to miss', 'missed', 'have missed', 'miss', 'Vi ser redan nu att det kommer att hända → be going to: are going to miss.'],
  ['Vilket tempus är “They were watching a film”?', 'Past continuous', 'Past simple', 'Present continuous', 'Present perfect', 'Was/were + -ing = past continuous: något pågick förr.'],
  ['Vilket tempus är “She has broken her arm”?', 'Present perfect', 'Past simple', 'Present simple', 'Past continuous', 'Has + tredje formen (broken) = present perfect.'],
  ['Vilket tempus passar en vana?', 'Present simple', 'Present continuous', 'Past continuous', 'Present perfect', 'Vanor och fakta → present simple: I walk to school.'],
  ['Vad betyder “I have just eaten”?', 'Jag har precis ätit.', 'Jag åt i går.', 'Jag äter just nu.', 'Jag ska äta snart.', '<i>Just</i> + present perfect = det har precis hänt.'],
];
function startQuiz() {
  round('quiz', shuffle(BANK).slice(0, 8), (q, R) => {
    const [text, right, w1, w2, w3, why] = q;
    $('q-text').innerHTML = text; $('q-fb').textContent = ''; $('q-fb').className = 'feedback'; $('q-next').hidden = true;
    const lang = /[åäö]/i.test(right) ? 'sv' : 'en';
    pick($('q-choices'), [{ html: right, ok: true, lang }, { html: w1, lang }, { html: w2, lang }, { html: w3, lang }], (o, first) => {
      if (!o.ok) { feedback($('q-fb'), false, `✗ Inte riktigt. ${why} Prova igen.`); return; }
      const back = R.report(first);
      feedback($('q-fb'), true, `✓ Rätt! ${why}${againNote(back)}`);
      $('q-next').hidden = false; $('q-next').onclick = R.next;
    });
  });
}
showMastery();
