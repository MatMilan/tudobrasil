// Квиз: из банка QUIZ случайно выбирается 10 вопросов, без повторов.

const QUIZ_N = 10;
const caixaQuiz = document.getElementById('quiz');

function misturar(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let jogo = null;

function iniciar() {
  jogo = {
    perguntas: misturar(QUIZ).slice(0, QUIZ_N),
    indice: 0,
    pontos: 0
  };
  renderizar();
}

function renderizar() {
  const { perguntas, indice, pontos } = jogo;
  const p = perguntas[indice];

  caixaQuiz.innerHTML = `
    <div class="quiz-progresso">Вопрос ${indice + 1} из ${perguntas.length}</div>
    <div class="quiz-barra"><div class="quiz-barra-fill"
         style="width:${(indice / perguntas.length) * 100}%"></div></div>
    <h3 class="quiz-q">${p.q}</h3>
    <div class="quiz-opcoes">
      ${p.o.map((texto, i) => `
        <button class="quiz-opt" data-i="${i}">${texto}</button>`).join('')}
    </div>
    <div class="quiz-explicacao" id="quiz-explicacao"></div>
  `;

  caixaQuiz.querySelectorAll('.quiz-opt').forEach(btn => {
    btn.addEventListener('click', () => responder(Number(btn.dataset.i)));
  });
}

function responder(i) {
  const p = jogo.perguntas[jogo.indice];
  const certo = (i === p.a);

  caixaQuiz.querySelectorAll('.quiz-opt').forEach(btn => {
    btn.disabled = true;
    const n = Number(btn.dataset.i);
    if (n === p.a) btn.classList.add('certa');
    if (n === i && !certo) btn.classList.add('errada');
  });

  if (certo) jogo.pontos++;

  const exp = document.getElementById('quiz-explicacao');
  exp.innerHTML = `
    <p class="${certo ? 'quiz-ok' : 'quiz-erro'}">
      ${certo ? 'Верно!' : 'Не угадали.'} ${p.e || ''}
    </p>
    <button class="btn quiz-btn-dalshe">
      ${jogo.indice + 1 < jogo.perguntas.length ? 'Дальше →' : 'Показать результат →'}
    </button>`;

  exp.querySelector('.quiz-btn-dalshe').addEventListener('click', proxima);
}

function proxima() {
  jogo.indice++;
  if (jogo.indice < jogo.perguntas.length) renderizar();
  else finalizar();
}

function finalizar() {
  const { pontos, perguntas } = jogo;
  let titulo, texto;

  if (pontos <= 2) {
    titulo = 'Турист в первый день';
    texto = 'Вы только что сели в самолёт в Гуарульюсе. Начните с хронологии — и возвращайтесь.';
  } else if (pontos <= 4) {
    titulo = 'Осмотрелся';
    texto = 'Основы усвоены: карта, столицы, карнавал. Отличная база для поездки.';
  } else if (pontos <= 6) {
    titulo = 'Крепкий гринго';
    texto = 'Вы разбираетесь лучше половины туристов. Осталось прокачать историю и кухню.';
  } else if (pontos <= 8) {
    titulo = 'Почти минейру';
    texto = 'Знаете Бразилию на уровне дружелюбного соседа из Белу-Оризонти. Ещё чуть-чуть!';
  } else {
    titulo = 'Настоящий бразильский советник';
    texto = 'Горжусь вами: такой результат сделал бы честь и местному экскурсоводу. ☕';
  }

  caixaQuiz.innerHTML = `
    <div class="quiz-resultado">
      <h3>Ваш результат: ${pontos} из ${perguntas.length}</h3>
      <p class="quiz-zvanie">${titulo}</p>
      <p>${texto}</p>
      <button class="btn quiz-btn-restart">Пройти ещё раз</button>
      <p class="quiz-fonte">Вопросы взяты из банка на ${QUIZ.length} позиций —
         при каждом запуске выборка новая.</p>
    </div>`;

  caixaQuiz.querySelector('.quiz-btn-restart').addEventListener('click', iniciar);
}

// Стартовый экран
caixaQuiz.innerHTML = `
  <div class="quiz-inicio">
    <h3>Насколько ты знаешь Бразилию?</h3>
    <p>10 вопросов из банка на ${QUIZ.length}. За каждый ответ — короткое
       пояснение, так что даже неверные ответы полезны.</p>
    <button class="btn quiz-btn-start">Начать</button>
  </div>`;
caixaQuiz.querySelector('.quiz-btn-start').addEventListener('click', iniciar);
