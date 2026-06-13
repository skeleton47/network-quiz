// ============================================================
// INTERACTIVE QUIZ APPLICATION
// ============================================================

(function() {
  'use strict';

  // State
  const state = {
    currentAssessment: null,
    currentQuestionIndex: -1,
    currentQuestionList: [],
    answeredQuestions: new Set(),
    totalQuestions: 0
  };

  // Cache DOM elements
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const navbar = $('#navbar');
  const mainContent = $('#mainContent');
  const modalOverlay = $('#modalOverlay');
  const questionModal = $('#questionModal');
  const modalClose = $('#modalClose');
  const modalBadge = $('#modalBadge');
  const modalQuestionText = $('#modalQuestionText');
  const modalOptions = $('#modalOptions');
  const explanationBox = $('#explanationBox');
  const explanationContent = $('#explanationContent');
  const prevBtn = $('#prevQuestion');
  const nextBtn = $('#nextQuestion');
  const progressFill = $('#progressFill');
  const progressText = $('#progressText');
  const toast = $('#toast');
  const toastText = $('#toastText');
  const hamburger = $('#hamburger');
  const navLinks = $('#navLinks');

  // ============================================================
  // INITIALIZATION
  // ============================================================
  function init() {
    countTotalQuestions();
    renderAssessments();
    bindEvents();
    loadProgress();
    updateStats();
    animateOnScroll();
  }

  function countTotalQuestions() {
    state.totalQuestions = 0;
    for (const key in QUIZ_DATA) {
      state.totalQuestions += QUIZ_DATA[key].mcq.length;
    }
    $('#totalQuestions').textContent = state.totalQuestions;
  }

  // ============================================================
  // RENDER ASSESSMENT SECTIONS
  // ============================================================
  function renderAssessments() {
    let html = '';
    let index = 0;

    for (const key in QUIZ_DATA) {
      const assessment = QUIZ_DATA[key];
      index++;

      html += `
        <section class="assessment-section" id="${key}" data-assessment="${key}">
          <div class="section-container">
            <div class="section-header">
              <div class="section-tag">
                <span class="tag-dot"></span>
                <span>${assessment.date}</span>
              </div>
              <h2 class="section-title" style="background: linear-gradient(135deg, ${assessment.color}, ${lightenColor(assessment.color, 30)}); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
                ${assessment.title}
              </h2>
              <p class="section-subtitle">${assessment.subtitle}</p>
              <div class="section-progress">
                <div class="section-progress-bar">
                  <div class="section-progress-fill" id="progress-${key}"></div>
                </div>
                <span class="section-progress-text" id="progress-text-${key}">0 / ${assessment.mcq.length}</span>
              </div>
            </div>

            <div class="questions-grid" id="grid-${key}">
              ${renderQuestionCards(key, assessment)}
            </div>

            ${assessment.essay && assessment.essay.length > 0 ? renderEssaySection(key, assessment) : ''}
          </div>
        </section>
      `;
    }

    mainContent.innerHTML = html;
  }

  function renderQuestionCards(assessmentKey, assessment) {
    return assessment.mcq.map((q, i) => {
      const globalId = `${assessmentKey}-${i}`;
      const isAnswered = state.answeredQuestions.has(globalId);
      return `
        <div class="question-card ${isAnswered ? 'answered' : ''}"
             data-assessment="${assessmentKey}"
             data-index="${i}"
             data-global-id="${globalId}"
             onclick="window.openQuestion('${assessmentKey}', ${i})">
          <div class="card-number">${q.id}</div>
          <div class="card-question">${q.q}</div>
          <div class="card-footer">
            <span class="card-options-count">${q.opts.length} options</span>
            <div class="card-arrow">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderEssaySection(assessmentKey, assessment) {
    return `
      <div class="essay-section">
        <div class="essay-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
            <polyline points="10 9 9 9 8 9"/>
          </svg>
          Q2: Essay Questions
        </div>
        ${assessment.essay.map((e, i) => `
          <div class="essay-item" onclick="window.toggleEssay(this)">
            <div class="essay-question">${e.q}</div>
            <div class="essay-answer">${e.answer}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  // ============================================================
  // MODAL - Open / Close / Navigate
  // ============================================================
  window.openQuestion = function(assessmentKey, index) {
    state.currentAssessment = assessmentKey;
    state.currentQuestionList = QUIZ_DATA[assessmentKey].mcq;
    state.currentQuestionIndex = index;
    showQuestionInModal();
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showQuestionInModal() {
    const q = state.currentQuestionList[state.currentQuestionIndex];
    const globalId = `${state.currentAssessment}-${state.currentQuestionIndex}`;
    const isAnswered = state.answeredQuestions.has(globalId);

    modalBadge.textContent = `${QUIZ_DATA[state.currentAssessment].title} • Q${q.id}`;

    modalQuestionText.innerHTML = q.q;

    // Render options
    let optionsHtml = '';
    const letters = ['A', 'B', 'C', 'D'];

    q.opts.forEach((opt, i) => {
      let extraClass = '';
      if (isAnswered) {
        if (i === q.correct) extraClass = 'correct';
        else extraClass = 'dimmed';
      }
      optionsHtml += `
        <button class="option-btn ${extraClass}"
                data-index="${i}"
                onclick="window.selectOption(${i})">
          <span class="option-letter">${letters[i]}</span>
          <span class="option-text">${opt}</span>
        </button>
      `;
    });

    modalOptions.innerHTML = optionsHtml;

    // Show explanation if already answered
    if (isAnswered) {
      showExplanation(q);
    } else {
      explanationBox.classList.remove('visible');
    }

    // Update nav buttons
    prevBtn.style.opacity = state.currentQuestionIndex === 0 ? '0.3' : '1';
    nextBtn.style.opacity = state.currentQuestionIndex === state.currentQuestionList.length - 1 ? '0.3' : '1';
  }

  window.selectOption = function(selectedIndex) {
    const q = state.currentQuestionList[state.currentQuestionIndex];
    const globalId = `${state.currentAssessment}-${state.currentQuestionIndex}`;

    if (state.answeredQuestions.has(globalId)) return;

    state.answeredQuestions.add(globalId);

    const optionBtns = modalOptions.querySelectorAll('.option-btn');

    optionBtns.forEach((btn, i) => {
      btn.style.pointerEvents = 'none';
      if (i === q.correct) {
        btn.classList.add('correct');
      } else if (i === selectedIndex && selectedIndex !== q.correct) {
        btn.classList.add('wrong');
      } else {
        btn.classList.add('dimmed');
      }
    });

    // Show explanation
    showExplanation(q, selectedIndex);

    // Mark card as answered
    const card = document.querySelector(`[data-global-id="${globalId}"]`);
    if (card) card.classList.add('answered');

    // Show toast
    if (selectedIndex === q.correct) {
      showToast('🎉 إجابة صحيحة! برافو عليك');
    } else {
      showToast('❌ إجابة غلط - شوف الشرح تحت');
    }

    // Update progress
    saveProgress();
    updateProgress();
    updateStats();
  };

  function showExplanation(q, selectedIndex) {
    let html = `<p>${q.exp}</p>`;

    if (q.wrongExp) {
      html += '<div class="why-wrong">';
      html += '<strong style="color: var(--accent-3); display: block; margin-bottom: 8px;">⬇️ ليه الاختيارات التانية غلط:</strong>';

      const letters = ['A', 'B', 'C', 'D'];
      for (const idx in q.wrongExp) {
        const i = parseInt(idx);
        if (i === q.correct) continue;
        const isSelected = i === selectedIndex;
        html += `<span>
          <span class="${isSelected ? 'wrong-label' : ''}">${isSelected ? '❌' : '•'} ${letters[i]}. ${q.opts[i]}:</span>
          ${q.wrongExp[idx]}
        </span>`;
      }
      html += '</div>';
    }

    explanationContent.innerHTML = html;
    explanationBox.classList.add('visible');

    // Scroll to explanation
    setTimeout(() => {
      explanationBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  }

  // ============================================================
  // ESSAY TOGGLE
  // ============================================================
  window.toggleEssay = function(el) {
    const answer = el.querySelector('.essay-answer');
    answer.classList.toggle('visible');
  };

  // ============================================================
  // PROGRESS TRACKING
  // ============================================================
  function updateProgress() {
    const total = state.totalQuestions;
    const answered = state.answeredQuestions.size;
    const percent = Math.round((answered / total) * 100);

    progressFill.style.transform = `scaleX(${answered / total})`;
    progressText.textContent = `${percent}%`;

    // Per-assessment progress
    for (const key in QUIZ_DATA) {
      const assessment = QUIZ_DATA[key];
      let count = 0;
      assessment.mcq.forEach((_, i) => {
        if (state.answeredQuestions.has(`${key}-${i}`)) count++;
      });

      const fill = document.getElementById(`progress-${key}`);
      const text = document.getElementById(`progress-text-${key}`);
      if (fill) fill.style.width = `${(count / assessment.mcq.length) * 100}%`;
      if (text) text.textContent = `${count} / ${assessment.mcq.length}`;
    }
  }

  function updateStats() {
    const answeredEl = $('#answeredCount');
    if (answeredEl) answeredEl.textContent = state.answeredQuestions.size;
  }

  function saveProgress() {
    try {
      localStorage.setItem('networkQuizProgress', JSON.stringify([...state.answeredQuestions]));
    } catch (e) {}
  }

  function loadProgress() {
    try {
      const saved = localStorage.getItem('networkQuizProgress');
      if (saved) {
        const arr = JSON.parse(saved);
        arr.forEach(id => state.answeredQuestions.add(id));
        updateProgress();
      }
    } catch (e) {}
  }

  // ============================================================
  // TOAST
  // ============================================================
  function showToast(message) {
    toastText.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  // ============================================================
  // RANDOM QUESTION
  // ============================================================
  function openRandomQuestion() {
    const keys = Object.keys(QUIZ_DATA);
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    const assessment = QUIZ_DATA[randomKey];
    const randomIndex = Math.floor(Math.random() * assessment.mcq.length);
    window.openQuestion(randomKey, randomIndex);
  }

  // ============================================================
  // EVENTS
  // ============================================================
  function bindEvents() {
    // Modal close
    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });

    // Keyboard
    document.addEventListener('keydown', (e) => {
      if (!modalOverlay.classList.contains('active')) return;

      if (e.key === 'Escape') closeModal();

      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        // In RTL, arrows are conceptually reversed for "next/prev"
        if (e.key === 'ArrowLeft') navigateQuestion(1);
        else navigateQuestion(-1);
      }

      // Number keys to select options
      if (['1','2','3','4'].includes(e.key)) {
        const idx = parseInt(e.key) - 1;
        const q = state.currentQuestionList[state.currentQuestionIndex];
        if (idx < q.opts.length) {
          window.selectOption(idx);
        }
      }
    });

    // Navigation buttons
    prevBtn.addEventListener('click', () => navigateQuestion(-1));
    nextBtn.addEventListener('click', () => navigateQuestion(1));

    // Navbar scroll
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      // Active section tracking
      updateActiveNav();
    });

    // Hamburger menu
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });

    // Nav link click - close mobile menu
    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });

    // Random question
    $('#randomQuestionBtn').addEventListener('click', (e) => {
      e.preventDefault();
      openRandomQuestion();
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  function navigateQuestion(direction) {
    const newIndex = state.currentQuestionIndex + direction;
    if (newIndex < 0 || newIndex >= state.currentQuestionList.length) return;
    state.currentQuestionIndex = newIndex;
    showQuestionInModal();
  }

  function updateActiveNav() {
    const sections = ['hero', ...Object.keys(QUIZ_DATA)];
    let activeSection = 'hero';

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 200) {
          activeSection = id;
        }
      }
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.section === activeSection);
    });
  }

  // ============================================================
  // SCROLL ANIMATIONS
  // ============================================================
  function animateOnScroll() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    // Observe cards after a tick (so DOM is ready)
    setTimeout(() => {
      document.querySelectorAll('.question-card').forEach((card, i) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.4s ease ${i % 12 * 0.05}s, transform 0.4s ease ${i % 12 * 0.05}s`;
        observer.observe(card);
      });

      document.querySelectorAll('.essay-item').forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `opacity 0.4s ease ${i * 0.1}s, transform 0.4s ease ${i * 0.1}s`;
        observer.observe(item);
      });

      document.querySelectorAll('.section-header').forEach(header => {
        header.style.opacity = '0';
        header.style.transform = 'translateY(20px)';
        header.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(header);
      });
    }, 100);
  }

  // ============================================================
  // HELPERS
  // ============================================================
  function lightenColor(hex, percent) {
    const num = parseInt(hex.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.min(255, (num >> 16) + amt);
    const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
    const B = Math.min(255, (num & 0x0000FF) + amt);
    return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
  }

  // ============================================================
  // COUNTER ANIMATION
  // ============================================================
  function animateCounter(el, target) {
    let current = 0;
    const step = Math.max(1, Math.floor(target / 30));
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      el.textContent = current;
    }, 30);
  }

  // Start when DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    init();

    // Animate hero stats
    setTimeout(() => {
      animateCounter($('#totalQuestions'), state.totalQuestions);
    }, 500);
  });

})();
