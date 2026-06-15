// ===== Ledger & Edge app logic =====
// `lessons` is provided by lessons.js

const progressKey = 'stockCourseProgressV2';
const journalKey = 'stockJournalV1';
const quizKey = 'stockQuizScoresV1';

function slugStage(stage){
  return stage.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
}

// ---------- Progress ----------
function getProgress(){ return JSON.parse(localStorage.getItem(progressKey) || '{}'); }
function setProgress(p){ localStorage.setItem(progressKey, JSON.stringify(p)); renderProgress(); renderCards(); }
function renderProgress(){
  const p = getProgress();
  const done = lessons.filter(l => p[l.num]).length;
  document.getElementById('bar').style.width = (done / lessons.length * 100) + '%';
  document.getElementById('progressText').textContent = `${done} of ${lessons.length} entries complete`;
}
function markDone(num){ const p = getProgress(); p[num] = true; setProgress(p); }
function markUndone(num){ const p = getProgress(); delete p[num]; setProgress(p); }
function resetProgress(){
  if (confirm('Reset all lesson progress and quiz scores?')) {
    localStorage.removeItem(progressKey);
    localStorage.removeItem(quizKey);
    renderProgress(); renderCards();
  }
}

// ---------- Quiz scores ----------
function getQuizScores(){ return JSON.parse(localStorage.getItem(quizKey) || '{}'); }
function setQuizScore(num, correct, total){
  const s = getQuizScores();
  s[num] = { correct, total };
  localStorage.setItem(quizKey, JSON.stringify(s));
}

// ---------- Lesson cards ----------
function renderCards(){
  const p = getProgress();
  const grid = document.getElementById('lessonGrid');
  grid.innerHTML = '';
  lessons.forEach(l => {
    const slug = slugStage(l.stage);
    const d = document.createElement('div');
    d.className = 'lessoncard stage-' + slug + (p[l.num] ? ' done' : '');
    d.onclick = () => openLesson(l.num);
    d.innerHTML = `<span class="num-tab">${String(l.num).padStart(2,'0')} · <span class="tag t-${slug}">${l.stage}</span></span>
      <h3>${l.title}</h3>
      <p>${l.goal}</p>
      <strong>${p[l.num] ? '✓ Complete' : 'Open lesson'}</strong>`;
    grid.appendChild(d);
  });
}

// ---------- Lesson detail + quiz ----------
function openLesson(num){
  const l = lessons.find(x => x.num === num);
  const slug = slugStage(l.stage);
  const view = document.getElementById('lessonView');

  const quizHtml = l.quiz.map((q, qi) => {
    const optsHtml = q.options.map((opt, oi) => `
      <label data-oi="${oi}">
        <input type="radio" name="q${num}_${qi}" value="${oi}">
        <span>${opt}</span>
      </label>`).join('');
    return `<div class="quizblock" data-qi="${qi}" data-correct="${q.correct}">
      <div class="qtext">${qi+1}. ${q.q}</div>
      <div class="opts">${optsHtml}</div>
      <div class="feedback"></div>
    </div>`;
  }).join('');

  view.innerHTML = `
    <span class="tag t-${slug}">${l.stage}</span>
    <h2>${l.num}. ${l.title}</h2>
    <p><strong>Goal:</strong> ${l.goal}</p>
    <h3>What actually matters</h3>
    <ul>${l.ideas.map(x => `<li>${x}</li>`).join('')}</ul>
    <h3>Practice</h3>
    <ul>${l.practice.map(x => `<li>${x}</li>`).join('')}</ul>
    <h3>Checkpoint quiz</h3>
    <div id="quizArea">${quizHtml}</div>
    <div style="margin-top:10px;">
      <button class="checkbtn" id="checkBtn" onclick="checkQuiz(${num})">Check answers</button>
      <span class="quizscore" id="quizScoreText"></span>
    </div>
    <div class="lesson-actions">
      <button class="small" onclick="markDone(${num})">Mark complete</button>
      <button class="small secondary" onclick="markUndone(${num})">Mark incomplete</button>
    </div>`;

  // Restore previous score display if it exists
  const scores = getQuizScores();
  if (scores[num]) {
    document.getElementById('quizScoreText').textContent =
      `Last score: ${scores[num].correct} / ${scores[num].total}`;
  }

  view.scrollIntoView({behavior:'smooth', block:'start'});
}

function checkQuiz(num){
  const area = document.getElementById('quizArea');
  const blocks = area.querySelectorAll('.quizblock');
  let correctCount = 0;

  blocks.forEach(block => {
    const correctIdx = parseInt(block.dataset.correct, 10);
    const selected = block.querySelector('input[type=radio]:checked');
    const feedback = block.querySelector('.feedback');
    const labels = block.querySelectorAll('label');
    const qi = parseInt(block.dataset.qi, 10);
    const l = lessons.find(x => x.num === num);
    const q = l.quiz[qi];

    labels.forEach(lab => lab.classList.remove('correct','incorrect'));

    if (!selected) {
      feedback.className = 'feedback incorrect show';
      feedback.innerHTML = `<strong>No answer selected</strong>Pick an option, then check again.`;
      labels[correctIdx].classList.add('correct');
      return;
    }

    const selIdx = parseInt(selected.value, 10);
    const isCorrect = selIdx === correctIdx;
    if (isCorrect) correctCount++;

    labels[correctIdx].classList.add('correct');
    if (!isCorrect) labels[selIdx].classList.add('incorrect');

    feedback.className = 'feedback show ' + (isCorrect ? 'correct' : 'incorrect');
    feedback.innerHTML = `<strong>${isCorrect ? 'Correct' : 'Not quite'}</strong>${q.explain}`;
  });

  setQuizScore(num, correctCount, blocks.length);
  document.getElementById('quizScoreText').textContent = `Score: ${correctCount} / ${blocks.length}`;
}

// ---------- Calculators ----------
function calcSize(){
  const acct = +document.getElementById('acct').value;
  const riskpct = +document.getElementById('riskpct').value;
  const entry = +document.getElementById('entry').value;
  const stop = +document.getElementById('stop').value;
  const riskD = acct * riskpct / 100;
  const per = Math.abs(entry - stop);
  const shares = per > 0 ? Math.floor(riskD / per) : 0;
  document.getElementById('sizeOut').textContent = per > 0
    ? `Max risk: $${riskD.toFixed(2)}\nRisk/share: $${per.toFixed(2)}\nPosition: ${shares} shares`
    : 'Entry and stop cannot be the same.';
}

function calcCompound(){
  const principal = +document.getElementById('cgPrincipal').value;
  const rate = +document.getElementById('cgRate').value / 100;
  const years = +document.getElementById('cgYears').value;
  const add = +document.getElementById('cgAdd').value;

  let balance = principal;
  const path = [];
  for (let y = 1; y <= years; y++){
    balance = balance * (1 + rate) + add;
    if (y === 1 || y === 5 || y === 10 || y === 20 || y === 30 || y === years) {
      path.push(`Year ${y}: $${balance.toLocaleString(undefined,{maximumFractionDigits:0})}`);
    }
  }
  const totalContrib = principal + add * years;
  const gained = balance - totalContrib;
  document.getElementById('cgOut').textContent =
    path.join('\n') + `\n\nTotal contributed: $${totalContrib.toLocaleString(undefined,{maximumFractionDigits:0})}\nGrowth from compounding: $${gained.toLocaleString(undefined,{maximumFractionDigits:0})}`;
}

function calcEV(){
  const winPct = +document.getElementById('evWinPct').value / 100;
  const win = +document.getElementById('evWin').value;
  const loss = +document.getElementById('evLoss').value;
  const lossPct = 1 - winPct;
  const ev = (winPct * win) - (lossPct * loss);
  const verdict = ev > 0
    ? 'Positive expected value — this edge should make money over many repeated trades (assuming the inputs hold up).'
    : ev < 0
    ? 'Negative expected value — over many repeated trades, this setup should lose money even though some individual trades will win.'
    : 'Break-even — over many trades, this setup is expected to net to zero.';
  document.getElementById('evOut').textContent =
    `Win ${Math.round(winPct*100)}% of the time for $${win}\nLose ${Math.round(lossPct*100)}% of the time for $${loss}\n\nExpected value per trade: $${ev.toFixed(2)}\n\n${verdict}`;
}

// ---------- Journal ----------
function getJournal(){ return JSON.parse(localStorage.getItem(journalKey) || '[]'); }
function saveJournal(j){ localStorage.setItem(journalKey, JSON.stringify(j)); renderJournal(); }
function addJournal(){
  const j = getJournal();
  const get = id => document.getElementById(id).value;
  j.push({
    date: new Date().toLocaleDateString(),
    ticker: get('jTicker'), thesis: get('jThesis'),
    entry: get('jEntry'), stop: get('jStop'), result: get('jResult')
  });
  saveJournal(j);
  ['jTicker','jThesis','jEntry','jStop','jResult'].forEach(id => document.getElementById(id).value = '');
}
function renderJournal(){
  const rows = document.getElementById('journalRows');
  rows.innerHTML = '';
  getJournal().forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${r.date}</td><td>${r.ticker}</td><td>${r.thesis}</td><td>${r.entry}</td><td>${r.stop}</td><td>${r.result}</td>`;
    rows.appendChild(tr);
  });
}
function clearJournal(){
  if (confirm('Clear the journal?')) { localStorage.removeItem(journalKey); renderJournal(); }
}
function exportJournal(){
  const j = getJournal();
  const header = ['Date','Ticker','Thesis','Entry','Stop','Result'];
  const csv = [header.join(',')].concat(
    j.map(r => header.map(h => '"' + String(r[h.toLowerCase()] || '').replaceAll('"','""') + '"').join(','))
  ).join('\n');
  const blob = new Blob([csv], {type:'text/csv'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'paper-trading-journal.csv';
  a.click();
}

// ---------- Init ----------
renderCards();
renderProgress();
renderJournal();
calcSize();
calcCompound();
calcEV();
