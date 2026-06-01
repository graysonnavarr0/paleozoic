// ===== PERIOD TOGGLE =====
function togglePeriod(header) {
  const article = header.closest('.period');
  const isOpen = article.classList.contains('open');
  document.querySelectorAll('.period.open').forEach(p => p.classList.remove('open'));
  if (!isOpen) article.classList.add('open');
}

// ===== GAME TABS =====
function switchGame(game) {
  document.querySelectorAll('.game-panel').forEach(p => p.style.display = 'none');
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(game + '-panel').style.display = 'block';
  event.currentTarget.classList.add('active');
  if (game === 'quiz') startQuiz();
  if (game === 'match') startMatch();
}

// ===== QUIZ =====
const quizData = [
  {
    q: "What does the word 'Paleozoic' mean?",
    opts: ["Ancient life", "Old ocean", "First era", "Stone age"],
    ans: 0,
    fact: "Paleozoic literally means 'ancient life' in Greek."
  },
  {
    q: "Which period is known as the 'Age of Fishes'?",
    opts: ["Silurian", "Ordovician", "Devonian", "Carboniferous"],
    ans: 2,
    fact: "The Devonian saw an explosion of fish diversity — from placoderms to sharks."
  },
  {
    q: "The Anomalocaris was the apex predator of which period?",
    opts: ["Permian", "Cambrian", "Devonian", "Silurian"],
    ans: 1,
    fact: "The Anomalocaris had arthropod features but lacked jointed legs — ruling Cambrian seas."
  },
  {
    q: "How long was the Arthropleura, the giant Carboniferous centipede?",
    opts: ["0.5 meters", "1 meter", "1.5 meters", "3 meters"],
    ans: 2,
    fact: "High oxygen levels in the Carboniferous allowed insects to grow to enormous sizes."
  },
  {
    q: "What supercontinent dominated the Ordovician period?",
    opts: ["Pangea", "Laurasia", "Gondwana", "Euramerica"],
    ans: 2,
    fact: "Gondwana included modern Australia, Africa, Western Europe, Antarctica, and South America."
  },
  {
    q: "Which living plant first appeared in the Permian period and still exists today?",
    opts: ["Oak tree", "Fern", "Ginkgo", "Pine cone"],
    ans: 2,
    fact: "The Ginkgo is one of Earth's oldest living plant species, surviving since the Permian."
  },
  {
    q: "The Dunkleosteus was how long?",
    opts: ["3 meters", "6 meters", "10 meters", "15 meters"],
    ans: 2,
    fact: "At 10 meters, Dunkleosteus was the most ferocious predator in the Devonian seas."
  },
  {
    q: "What percentage of species died in the Permian mass extinction?",
    opts: ["50%", "75%", "90%", "95%"],
    ans: 3,
    fact: "The 'Great Dying' was the largest extinction event in Earth's history."
  },
  {
    q: "Which mountain range formed when North America and Europe collided in the Devonian?",
    opts: ["Rocky Mountains", "Appalachian Mountains", "Alps", "Himalayas"],
    ans: 1,
    fact: "The collision of Euramerica pushed up the Appalachians — once as tall as the Himalayas."
  },
  {
    q: "In which year was the Coelacanth — thought to be extinct — found alive?",
    opts: ["1902", "1921", "1938", "1955"],
    ans: 2,
    fact: "A living Coelacanth was discovered in the Indian Ocean in 1938, shocking the scientific world."
  },
  {
    q: "The first land plants appeared in which period?",
    opts: ["Cambrian", "Ordovician", "Silurian", "Devonian"],
    ans: 2,
    fact: "The Cooksonia was one of the first land plants — it had stems but no leaves."
  },
  {
    q: "What was the wingspan of the largest Carboniferous dragonflies?",
    opts: ["20–30 cm", "40–50 cm", "60–75 cm", "90–100 cm"],
    ans: 2,
    fact: "Giant dragonflies thrived in the oxygen-rich Carboniferous atmosphere."
  }
];

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizQuestions = [];

function shuffle(arr) {
  return arr.slice().sort(() => Math.random() - 0.5);
}

function startQuiz() {
  quizQuestions = shuffle(quizData).slice(0, 8);
  quizIndex = 0;
  quizScore = 0;
  document.getElementById('quiz-results').style.display = 'none';
  document.getElementById('quiz-question-area').style.display = 'block';
  showQuestion();
}

function showQuestion() {
  quizAnswered = false;
  const q = quizQuestions[quizIndex];
  document.getElementById('quiz-progress').textContent =
    `Question ${quizIndex + 1} of ${quizQuestions.length}`;
  document.getElementById('quiz-question').textContent = q.q;
  document.getElementById('quiz-feedback').textContent = '';
  document.getElementById('quiz-next-btn').style.display = 'none';

  const optsDiv = document.getElementById('quiz-options');
  optsDiv.innerHTML = '';
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-opt';
    btn.textContent = opt;
    btn.onclick = () => selectAnswer(i);
    optsDiv.appendChild(btn);
  });
}

function selectAnswer(chosen) {
  if (quizAnswered) return;
  quizAnswered = true;

  const q = quizQuestions[quizIndex];
  const btns = document.querySelectorAll('.quiz-opt');

  btns.forEach(b => b.disabled = true);
  btns[chosen].classList.add(chosen === q.ans ? 'correct' : 'wrong');
  btns[q.ans].classList.add('correct');

  if (chosen === q.ans) {
    quizScore++;
    document.getElementById('quiz-feedback').textContent = '✓ Correct! ' + q.fact;
  } else {
    document.getElementById('quiz-feedback').textContent = '✗ ' + q.fact;
  }

  document.getElementById('quiz-next-btn').style.display = 'inline-block';
}

function nextQuestion() {
  quizIndex++;
  if (quizIndex < quizQuestions.length) {
    showQuestion();
  } else {
    showQuizResults();
  }
}

function showQuizResults() {
  document.getElementById('quiz-question-area').style.display = 'none';
  document.getElementById('quiz-results').style.display = 'block';
  const pct = quizScore / quizQuestions.length;
  document.getElementById('quiz-score-text').textContent =
    `${quizScore} / ${quizQuestions.length}`;
  let msg;
  if (pct === 1)        msg = "Perfect score! You know the ancient world well.";
  else if (pct >= 0.75) msg = "Impressive! The fossils don't lie.";
  else if (pct >= 0.5)  msg = "Not bad — the Paleozoic still has secrets to reveal.";
  else                  msg = "The ancient world is vast. Try again and explore more.";
  document.getElementById('quiz-score-msg').textContent = msg;
}

// ===== MATCHING GAME =====
const matchData = [
  { creature: "Anomalocaris",  period: "Cambrian" },
  { creature: "Wiwaxia",       period: "Cambrian" },
  { creature: "Nautiloid",     period: "Ordovician" },
  { creature: "Eurypterid",    period: "Silurian" },
  { creature: "Cooksonia",     period: "Silurian" },
  { creature: "Dunkleosteus",  period: "Devonian" },
  { creature: "Coelacanth",    period: "Devonian" },
  { creature: "Arthropleura",  period: "Carboniferous" },
  { creature: "Dimetrodon",    period: "Permian" },
  { creature: "Ginkgo",        period: "Permian" },
];

let matchPairs = [];
let selectedCreature = null;
let matchScore = 0;
let matchTotal = 0;

function startMatch() {
  matchPairs = shuffle(matchData).slice(0, 6);
  matchTotal = matchPairs.length;
  matchScore = 0;
  selectedCreature = null;

  document.getElementById('match-results').style.display = 'none';
  document.getElementById('match-feedback').textContent = '';

  const creaturesList = document.getElementById('creatures-list');
  const periodsList = document.getElementById('periods-list');
  creaturesList.innerHTML = '';
  periodsList.innerHTML = '';

  shuffle(matchPairs).forEach(pair => {
    const el = document.createElement('div');
    el.className = 'match-item';
    el.textContent = pair.creature;
    el.dataset.creature = pair.creature;
    el.onclick = () => selectCreature(el, pair.creature);
    creaturesList.appendChild(el);
  });

  const periodNames = shuffle([...new Set(matchPairs.map(p => p.period))]);
  // Ensure all period targets are shown (may have duplicates reduced)
  const allPeriods = shuffle(matchPairs.map(p => p.period));
  allPeriods.forEach(period => {
    const el = document.createElement('div');
    el.className = 'match-item';
    el.textContent = period;
    el.dataset.period = period;
    el.onclick = () => selectPeriod(el, period);
    periodsList.appendChild(el);
  });
}

function selectCreature(el, creature) {
  if (el.classList.contains('matched-correct')) return;
  document.querySelectorAll('#creatures-list .match-item').forEach(e => e.classList.remove('selected'));
  selectedCreature = creature;
  el.classList.add('selected');
  document.getElementById('match-feedback').textContent = `Selected: ${creature} — now pick its period.`;
}

function selectPeriod(el, period) {
  if (!selectedCreature) {
    document.getElementById('match-feedback').textContent = 'Pick a creature first!';
    return;
  }
  if (el.classList.contains('matched-correct')) return;

  const correctPeriod = matchPairs.find(p => p.creature === selectedCreature)?.period;
  const creatureEl = document.querySelector(`[data-creature="${selectedCreature}"]`);

  if (period === correctPeriod) {
    matchScore++;
    creatureEl.classList.remove('selected');
    creatureEl.classList.add('matched-correct');
    creatureEl.onclick = null;
    el.classList.add('matched-correct');
    el.onclick = null;
    document.getElementById('match-feedback').textContent =
      `✓ Correct! ${selectedCreature} belongs to the ${period} period.`;
  } else {
    creatureEl.classList.add('matched-wrong');
    setTimeout(() => creatureEl.classList.remove('matched-wrong'), 700);
    document.getElementById('match-feedback').textContent =
      `✗ Not quite. Try a different period for ${selectedCreature}.`;
  }

  selectedCreature = null;

  if (matchScore === matchTotal) {
    setTimeout(() => {
      document.getElementById('match-results').style.display = 'block';
      document.getElementById('match-score-text').textContent =
        `All ${matchTotal} matched! Well done, fossil hunter.`;
    }, 600);
  }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  startQuiz();
});
