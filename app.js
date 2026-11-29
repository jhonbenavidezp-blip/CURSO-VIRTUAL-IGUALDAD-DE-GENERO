(() => {
  'use strict';

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  let DATA = null;
  let quizTimer = null;
  let secondsLeft = 60 * 60;
  let attempts = 0;
  let selectedQuestions = [];
  let answers = {};
  let currentQuestion = 0;
  const ATTEMPT_KEY = 'igualdadGeneroQuizAttemptsV1';
  const GRADE_IDS = ['f1', 'f2', 'a1', 'a2', 'ev'];

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function setHTML(selector, html) {
    const element = $(selector);
    if (element) element.innerHTML = html;
  }

  function makeTable(rows, headers) {
    const safeRows = Array.isArray(rows) ? rows : [];
    return `<table><thead><tr>${headers.map(h => `<th>${escapeHTML(h)}</th>`).join('')}</tr></thead>
      <tbody>${safeRows.map(row => `<tr>${row.map(cell => `<td>${escapeHTML(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }

  function renderReadings(selector, readings) {
    const element = $(selector);
    if (!element) return;
    if (!Array.isArray(readings) || readings.length === 0) {
      element.innerHTML = '<p>No hay lecturas disponibles en este momento.</p>';
      return;
    }
    element.innerHTML = readings.map(item => {
      const title = escapeHTML(item[0] || 'Lectura');
      const description = escapeHTML(item[1] || '');
      const url = String(item[2] || '');
      const safeURL = /^https:\/\/[^\s"'<>]+$/i.test(url) ? url : '#';
      return `<article class="reading"><b>${title}</b><p>${description}</p>
        <a href="${escapeHTML(safeURL)}" target="_blank" rel="noopener noreferrer">Consultar lectura ↗</a></article>`;
    }).join('');
  }

  function renderContent() {
    renderReadings('#reading1', DATA.readings1);
    renderReadings('#reading2', DATA.readings2);

    setHTML('#rubric1', makeTable(DATA.rubric1, ['Criterio de evaluación', 'Puntaje']));
    setHTML('#rubric4', makeTable(DATA.rubric4, ['Criterio de evaluación', 'Puntaje']));
    setHTML('#rubric2', makeTable(DATA.rubric2, [
      'Criterio', '4 · Excelente', '3 · Bueno', '2 · En proceso', '1 · Por mejorar'
    ]));
    setHTML('#rubric3', makeTable(DATA.rubric3, [
      'Criterio', '4 · Excelente', '3 · Bueno', '2 · En proceso', '1 · Por mejorar'
    ]));
    setHTML('#rubric5', makeTable(DATA.rubric5, [
      'Criterio', '4 · Excelente', '3 · Bueno', '2 · En proceso', '1 · Por mejorar'
    ]));

    const gradeTable = makeTable(DATA.grade16, ['Puntaje obtenido (sobre 16)', 'Nota']);
    ['#grade16', '#grade16a', '#grade16b', '#grade16c'].forEach(selector => {
      const el = $(selector);
      if (el) el.innerHTML = selector === '#grade16' ? gradeTable :
        `<h4>Tabla de conversión de puntaje (1,0 a 5,0)</h4>${gradeTable}`;
    });
    setHTML('#gradeQuiz', makeTable(DATA.gradequiz, ['Respuestas correctas (de 10)', 'Nota']));

    const videos = [
      ['¿Qué es una campaña publicitaria?', 'https://youtu.be/1eJjSzqVAVk?si=oCudsScifKsgwo72'],
      ['La campaña publicitaria en medios digitales', 'https://youtu.be/oh9nIxWcgfg?si=DmENnka0jSvB7Fqp'],
      ['Tipos de campaña publicitaria', 'https://youtu.be/lWUFSgl8DUU?si=Uv1SjhUbrdlADWBq'],
      ['Estructura de la campaña publicitaria', 'https://youtu.be/wAFbFTIW-8c?si=wWDE1Q38yPemavp1'],
      ['Objetivos y evaluación de campañas publicitarias', 'https://youtu.be/UjZVysrrPI4?si=q3-cm8lzL06mU9U_']
    ];
    setHTML('#campaignVideos', videos.map((video, index) =>
      `<a class="resource" href="${video[1]}" target="_blank" rel="noopener noreferrer">
        <span>VIDEO ${index + 1}</span><b>${escapeHTML(video[0])}</b><small>Ver en YouTube ↗</small></a>`
    ).join(''));
  }

  function setupRubrics() {
    $$('.rubric-toggle').forEach(button => {
      button.addEventListener('click', () => {
        const target = $('#' + button.dataset.target);
        if (!target) return;
        const isOpen = target.classList.toggle('open');
        button.textContent = isOpen ? 'Ocultar rúbrica ↑' : button.dataset.label || 'Consultar rúbrica ↓';
        button.setAttribute('aria-expanded', String(isOpen));
      });
      button.dataset.label = button.textContent;
      button.setAttribute('aria-expanded', 'false');
    });
  }

  function setupNavigation() {
    const menuButton = $('#menuBtn');
    const nav = $('#nav');
    if (menuButton && nav) {
      menuButton.addEventListener('click', () => nav.classList.toggle('show'));
      $$('#nav a').forEach(link => link.addEventListener('click', () => nav.classList.remove('show')));
    }
  }

  function readGrade(id) {
    const input = $('#' + id);
    if (!input || input.value.trim() === '') return 0;
    const value = Number(input.value);
    if (!Number.isFinite(value)) return 0;
    return Math.min(5, Math.max(0, value));
  }

  function calculateFinalGrade() {
    const [forum1, forum2, activity1, activity2, exam] = GRADE_IDS.map(readGrade);
    const forumContribution = ((forum1 + forum2) / 2) * 0.20;
    const activityContribution = ((activity1 + activity2) / 2) * 0.45;
    const examContribution = exam * 0.35;
    const total = forumContribution + activityContribution + examContribution;

    const finalOutput = $('#finalGrade');
    const breakdown = $('#gradeBreakdown');
    if (finalOutput) finalOutput.textContent = total.toFixed(2);
    if (breakdown) {
      breakdown.textContent = `Foros: ${forumContribution.toFixed(2)} · Actividades: ${activityContribution.toFixed(2)} · Evaluación: ${examContribution.toFixed(2)}`;
    }
  }

  function setupCalculator() {
    GRADE_IDS.forEach(id => {
      const input = $('#' + id);
      if (input) input.addEventListener('input', calculateFinalGrade);
    });
    const resetButton = $('#resetCalc');
    if (resetButton) {
      resetButton.addEventListener('click', () => {
        GRADE_IDS.forEach(id => {
          const input = $('#' + id);
          if (input) input.value = '4';
        });
        calculateFinalGrade();
      });
    }
    calculateFinalGrade();
  }

  function getAttempts() {
    try {
      const value = Number(window.localStorage.getItem(ATTEMPT_KEY) || 0);
      return Number.isFinite(value) ? Math.max(0, Math.min(2, value)) : 0;
    } catch (_) {
      return 0;
    }
  }

  function saveAttempts() {
    try { window.localStorage.setItem(ATTEMPT_KEY, String(attempts)); } catch (_) { /* almacenamiento no disponible */ }
  }

  function updateAttemptInfo() {
    const remaining = Math.max(0, 2 - attempts);
    const info = $('#attemptInfo');
    const start = $('#startQuiz');
    if (info) info.textContent = `${remaining} intento${remaining === 1 ? '' : 's'} disponible${remaining === 1 ? '' : 's'} · 60 minutos`;
    if (start) start.disabled = remaining === 0 || !DATA;
  }

  function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderQuestion() {
    const question = selectedQuestions[currentQuestion];
    if (!question) return;
    const count = $('#quizCount');
    const progress = $('#progress');
    const area = $('#quizArea');
    if (count) count.textContent = `Pregunta ${currentQuestion + 1} de 10`;
    if (progress) progress.style.width = `${currentQuestion * 10}%`;
    if (!area) return;

    area.innerHTML = `<div class="question">${escapeHTML(question.q)}</div>
      <div>${question.opts.map((option, index) => {
        const letter = 'ABCD'[index];
        return `<label class="option"><input type="radio" name="answer" value="${letter}" ${answers[currentQuestion] === letter ? 'checked' : ''}>
          <span><b>${letter}.</b> ${escapeHTML(option)}</span></label>`;
      }).join('')}</div>
      <div class="quiz-controls">
        <button class="btn ghost" id="prevQ" ${currentQuestion === 0 ? 'disabled' : ''}>← Anterior</button>
        <button class="btn primary" id="nextQ">${currentQuestion === 9 ? 'Finalizar' : 'Siguiente →'}</button>
      </div>`;

    $$('input[name="answer"]').forEach(input => {
      input.addEventListener('change', () => { answers[currentQuestion] = input.value; });
    });
    const previous = $('#prevQ');
    const next = $('#nextQ');
    if (previous) previous.addEventListener('click', () => {
      if (currentQuestion > 0) { currentQuestion--; renderQuestion(); }
    });
    if (next) next.addEventListener('click', () => {
      if (currentQuestion === 9) finishQuiz();
      else { currentQuestion++; renderQuestion(); }
    });
  }

  function startQuiz() {
    if (!DATA || !Array.isArray(DATA.quiz) || DATA.quiz.length < 10 || attempts >= 2) return;
    attempts++;
    saveAttempts();
    updateAttemptInfo();
    selectedQuestions = shuffle(DATA.quiz).slice(0, 10);
    answers = {};
    currentQuestion = 0;
    secondsLeft = 3600;
    const result = $('#quizResult');
    const timer = $('#timer');
    if (result) result.innerHTML = '';
    if (timer) { timer.textContent = '60:00'; timer.classList.remove('warning'); }
    renderQuestion();

    if (quizTimer) clearInterval(quizTimer);
    quizTimer = setInterval(() => {
      secondsLeft--;
      const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
      const seconds = String(secondsLeft % 60).padStart(2, '0');
      if (timer) {
        timer.textContent = `${minutes}:${seconds}`;
        timer.classList.toggle('warning', secondsLeft < 300);
      }
      if (secondsLeft <= 0) finishQuiz();
    }, 1000);
  }

  function finishQuiz() {
    if (!selectedQuestions.length) return;
    if (quizTimer) clearInterval(quizTimer);
    quizTimer = null;
    const correct = selectedQuestions.reduce((total, question, index) =>
      total + (answers[index] === question.ans ? 1 : 0), 0);
    const grade = correct * 0.5;
    const passed = correct >= 5;
    const progress = $('#progress');
    const timer = $('#timer');
    const area = $('#quizArea');
    const count = $('#quizCount');
    if (progress) progress.style.width = '100%';
    if (timer) timer.textContent = 'Finalizada';
    if (count) count.textContent = 'Evaluación completada';
    if (area) {
      area.innerHTML = `<div class="result-card"><h3>${passed ? '¡Buen trabajo!' : 'Evaluación finalizada'}</h3>
        <p>Respuestas correctas: <b>${correct} de 10</b> · Nota: <b>${grade.toFixed(1)} / 5.0</b></p>
        <p>${passed ? 'Alcanzaste el mínimo de cinco respuestas correctas indicado en el diseño instruccional.' :
          'No alcanzaste el mínimo de cinco respuestas correctas. Puedes revisar los contenidos y utilizar el segundo intento si aún está disponible.'}</p>
        <button class="btn ghost" id="reviewAnswers">Revisar respuestas y explicaciones</button></div>`;
    }
    const result = $('#quizResult');
    const reviewButton = $('#reviewAnswers');
    if (reviewButton && result) {
      reviewButton.addEventListener('click', () => {
        const feedback = selectedQuestions.map((question, index) =>
          `<article class="reading"><b>${index + 1}. ${escapeHTML(question.q)}</b>
            <p>Tu respuesta: ${answers[index] || 'Sin responder'} · Correcta: ${escapeHTML(question.ans)}</p>
            <p>${escapeHTML(question.exp)}</p></article>`
        ).join('');
        result.innerHTML = `<div class="result-card"><h3>Retroalimentación</h3>${feedback}</div>`;
      });
    }
    updateAttemptInfo();
  }

  async function loadCourseData() {
    try {
      const response = await fetch(new URL('data.json', document.baseURI), { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      const required = ['quiz', 'readings1', 'readings2', 'rubric1', 'rubric2', 'rubric3', 'rubric4', 'rubric5', 'grade16', 'gradequiz'];
      const missing = required.filter(key => !Array.isArray(data[key]));
      if (missing.length) throw new Error(`Faltan datos: ${missing.join(', ')}`);
      DATA = data;
      renderContent();
      updateAttemptInfo();
    } catch (error) {
      console.error('Error al cargar los contenidos del curso:', error);
      ['#reading1', '#reading2'].forEach(selector => setHTML(selector,
        '<p>No fue posible cargar este contenido. Recarga la página o verifica que data.json esté en la raíz del curso.</p>'));
      ['#rubric1', '#rubric2', '#rubric3', '#rubric4', '#rubric5', '#grade16', '#grade16a', '#grade16b', '#grade16c', '#gradeQuiz']
        .forEach(selector => setHTML(selector, '<p>No fue posible cargar la información. Verifica el archivo data.json.</p>'));
      const start = $('#startQuiz');
      if (start) start.disabled = true;
    }
  }

  function init() {
    setupNavigation();
    setupRubrics();
    setupCalculator();
    attempts = getAttempts();
    const startButton = $('#startQuiz');
    if (startButton) startButton.addEventListener('click', startQuiz);
    updateAttemptInfo();
    loadCourseData();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
