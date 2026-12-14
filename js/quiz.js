// Kimyo.uz - Quiz System

class QuizApp {
  constructor() {
    this.quizzes = [];
    this.currentQuiz = null;
    this.currentIndex = 0;
    this.answers = {};
    this.timer = null;
    this.timeLeft = 0;
    this.finished = false;
  }

  async load() {
    try {
      const res = await fetch('data/quizzes.json');
      this.quizzes = await res.json();
    } catch (e) {
      console.error('Quiz load error', e);
      this.quizzes = [];
    }
  }

  getLang() {
    return (typeof i18n !== 'undefined') ? i18n.currentLang : 'uz';
  }

  getText(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[this.getLang()] || obj.en || obj.uz || '';
  }

  getLevelLabel(level) {
    const map = {
      beginner: t('quiz.beginner'),
      intermediate: t('quiz.intermediate'),
      advanced: t('quiz.advanced'),
      olympiad: t('quiz.olympiad')
    };
    return map[level] || level;
  }

  renderList() {
    const container = document.getElementById('quizList');
    if (!container) return;

    container.innerHTML = this.quizzes.map(q => `
      <div class="card quiz-card">
        <div class="quiz-card-header">
          <span class="quiz-level-badge level-${q.level}">${this.getLevelLabel(q.level)}</span>
          <span class="quiz-time"><i data-lucide="clock" style="width:14px;height:14px"></i> ${Math.floor(q.timeLimit/60)} min</span>
        </div>
        <h3>${this.getText(q.title)}</h3>
        <p class="text-muted">${q.questions.length} ${t('quiz.questions')}</p>
        <button class="btn btn-primary btn-sm start-quiz-btn" data-id="${q.id}">
          ${t('quiz.start')}
        </button>
      </div>
    `).join('');

    if (typeof lucide !== 'undefined') lucide.createIcons();

    container.querySelectorAll('.start-quiz-btn').forEach(btn => {
      btn.addEventListener('click', () => this.startQuiz(btn.dataset.id));
    });
  }

  startQuiz(id) {
    this.currentQuiz = this.quizzes.find(q => q.id === id);
    if (!this.currentQuiz) return;

    this.currentIndex = 0;
    this.answers = {};
    this.finished = false;
    this.timeLeft = this.currentQuiz.timeLimit;

    document.getElementById('quizListSection')?.classList.add('hidden');
    document.getElementById('quizPlaySection')?.classList.remove('hidden');
    document.getElementById('quizResultSection')?.classList.add('hidden');

    this.renderQuestion();
    this.startTimer();
  }

  startTimer() {
    clearInterval(this.timer);
    const timerEl = document.getElementById('quizTimer');
    
    const update = () => {
      const min = Math.floor(this.timeLeft / 60);
      const sec = this.timeLeft % 60;
      if (timerEl) timerEl.textContent = `${min}:${sec.toString().padStart(2, '0')}`;
      
      if (this.timeLeft <= 0) {
        clearInterval(this.timer);
        this.finishQuiz();
        return;
      }
      this.timeLeft--;
    };
    
    update();
    this.timer = setInterval(update, 1000);
  }

  renderQuestion() {
    const q = this.currentQuiz.questions[this.currentIndex];
    if (!q) return;

    const container = document.getElementById('quizQuestionArea');
    const progress = document.getElementById('quizProgress');
    const total = this.currentQuiz.questions.length;

    if (progress) {
      progress.innerHTML = `
        <div class="progress-bar">
          <div class="progress-fill" style="width:${((this.currentIndex)/total)*100}%"></div>
        </div>
        <span>${this.currentIndex + 1} / ${total}</span>
      `;
    }

    const options = this.getText(q.options);
    const optionsArr = Array.isArray(options) ? options : [];
    const selected = this.answers[q.id];

    container.innerHTML = `
      <div class="question-card">
        <div class="question-type">${q.type === 'truefalse' ? 'True / False' : 'Single choice'}</div>
        <h3 class="question-text">${this.getText(q.question)}</h3>
        <div class="options-list">
          ${optionsArr.map((opt, i) => `
            <button class="option-btn ${selected === i ? 'selected' : ''}" data-index="${i}">
              <span class="option-letter">${String.fromCharCode(65 + i)}</span>
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.answers[q.id] = parseInt(btn.dataset.index);
        container.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    // Nav buttons
    const prevBtn = document.getElementById('quizPrev');
    const nextBtn = document.getElementById('quizNext');
    const finishBtn = document.getElementById('quizFinish');

    if (prevBtn) {
      prevBtn.disabled = this.currentIndex === 0;
      prevBtn.onclick = () => {
        if (this.currentIndex > 0) {
          this.currentIndex--;
          this.renderQuestion();
        }
      };
    }

    if (nextBtn && finishBtn) {
      const isLast = this.currentIndex === total - 1;
      nextBtn.classList.toggle('hidden', isLast);
      finishBtn.classList.toggle('hidden', !isLast);

      nextBtn.onclick = () => {
        if (this.currentIndex < total - 1) {
          this.currentIndex++;
          this.renderQuestion();
        }
      };

      finishBtn.onclick = () => this.finishQuiz();
    }
  }

  finishQuiz() {
    clearInterval(this.timer);
    this.finished = true;

    const questions = this.currentQuiz.questions;
    let correct = 0;
    const details = [];

    questions.forEach(q => {
      const userAns = this.answers[q.id];
      const isCorrect = userAns === q.correct;
      if (isCorrect) correct++;
      details.push({
        question: this.getText(q.question),
        userAnswer: userAns !== undefined ? this.getText(q.options)[userAns] : '—',
        correctAnswer: this.getText(q.options)[q.correct],
        isCorrect,
        explanation: this.getText(q.explanation)
      });
    });

    const total = questions.length;
    const percent = Math.round((correct / total) * 100);

    // Save result
    let results = JSON.parse(localStorage.getItem('kimyo_quiz_results') || '[]');
    results.push({
      quizId: this.currentQuiz.id,
      title: this.getText(this.currentQuiz.title),
      correct,
      total,
      percent,
      date: new Date().toISOString()
    });
    localStorage.setItem('kimyo_quiz_results', JSON.stringify(results));

    // Update points
    let user = JSON.parse(localStorage.getItem('kimyo_user') || 'null');
    if (user) {
      user.points = (user.points || 0) + correct * 10;
      localStorage.setItem('kimyo_user', JSON.stringify(user));
    }

    document.getElementById('quizPlaySection')?.classList.add('hidden');
    document.getElementById('quizResultSection')?.classList.remove('hidden');

    const resultArea = document.getElementById('quizResultArea');
    resultArea.innerHTML = `
      <div class="result-summary">
        <div class="result-score ${percent >= 70 ? 'good' : percent >= 40 ? 'medium' : 'bad'}">
          ${percent}%
        </div>
        <h2>${t('quiz.score')}</h2>
        <p>${correct} / ${total} ${t('quiz.correct')}</p>
      </div>
      <div class="result-details">
        ${details.map((d, i) => `
          <div class="result-item ${d.isCorrect ? 'correct' : 'incorrect'}">
            <div class="result-item-header">
              <span class="result-num">${i + 1}</span>
              <span class="result-status">${d.isCorrect ? '✓ ' + t('quiz.correct') : '✗ ' + t('quiz.incorrect')}</span>
            </div>
            <p class="result-q">${d.question}</p>
            <p class="result-a"><strong>${t('quiz.correct')}:</strong> ${d.correctAnswer}</p>
            ${!d.isCorrect ? `<p class="result-wrong"><strong>Sizning javobingiz:</strong> ${d.userAnswer}</p>` : ''}
            <p class="result-exp">${d.explanation}</p>
          </div>
        `).join('')}
      </div>
      <div class="result-actions">
        <button class="btn btn-primary" id="retryQuiz">${t('quiz.retry')}</button>
        <button class="btn btn-secondary" id="backToList">${t('actions.viewAll')}</button>
      </div>
    `;

    document.getElementById('retryQuiz')?.addEventListener('click', () => {
      this.startQuiz(this.currentQuiz.id);
    });

    document.getElementById('backToList')?.addEventListener('click', () => {
      document.getElementById('quizResultSection')?.classList.add('hidden');
      document.getElementById('quizListSection')?.classList.remove('hidden');
    });
  }

  async init() {
    await this.load();
    this.renderList();
    window.addEventListener('languageChanged', () => {
      if (!this.finished && !this.currentQuiz) this.renderList();
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('quizList')) {
    window.quizApp = new QuizApp();
    window.quizApp.init();
  }
});
