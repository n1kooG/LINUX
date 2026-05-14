// Copy button
function initCopyBtns() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pre = btn.closest('.code-block').querySelector('pre');
      const text = pre.innerText;
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = 'copiado ✓';
        btn.classList.add('copied');
        setTimeout(() => { btn.textContent = 'copiar'; btn.classList.remove('copied'); }, 2000);
      });
    });
  });
}

// Quiz system
function initQuiz(id, correctIndex, explanation) {
  const quiz = document.getElementById(id);
  if (!quiz) return;
  const opts = quiz.querySelectorAll('.quiz-opt');
  const feedback = quiz.querySelector('.quiz-feedback');
  const reset = quiz.querySelector('.quiz-reset');

  opts.forEach((opt, i) => {
    opt.addEventListener('click', () => {
      opts.forEach(o => o.classList.add('disabled'));
      if (i === correctIndex) {
        opt.classList.add('correct');
        feedback.className = 'quiz-feedback show ok';
        feedback.textContent = '✓ Correcto. ' + explanation;
      } else {
        opt.classList.add('wrong');
        opts[correctIndex].classList.add('correct');
        feedback.className = 'quiz-feedback show fail';
        feedback.textContent = '✗ Incorrecto. ' + explanation;
      }
    });
  });

  if (reset) {
    reset.addEventListener('click', () => {
      opts.forEach(o => { o.classList.remove('disabled','correct','wrong'); });
      feedback.className = 'quiz-feedback';
    });
  }
}

// Sidebar active on scroll
function initScrollSpy() {
  const modules = document.querySelectorAll('.module');
  const links = document.querySelectorAll('.sidebar a[href^="#"]');
  if (!modules.length || !links.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.sidebar a[href="#${e.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-20% 0px -75% 0px' });

  modules.forEach(m => obs.observe(m));
}

// Progress tracking with localStorage
function initProgress() {
  const page = window.location.pathname.split('/').pop();
  const stored = JSON.parse(localStorage.getItem('linux-course-progress') || '{}');

  document.querySelectorAll('.quiz').forEach(quiz => {
    const key = page + ':' + quiz.id;
    if (stored[key]) {
      const bar = document.querySelector('.progress-fill');
      if (bar) updateProgress();
    }
  });
}

function markDone(quizId) {
  const page = window.location.pathname.split('/').pop();
  const stored = JSON.parse(localStorage.getItem('linux-course-progress') || '{}');
  stored[page + ':' + quizId] = true;
  localStorage.setItem('linux-course-progress', JSON.stringify(stored));
}

function updateProgress() {
  const page = window.location.pathname.split('/').pop();
  const stored = JSON.parse(localStorage.getItem('linux-course-progress') || '{}');
  const total = document.querySelectorAll('.quiz').length;
  const done = Object.keys(stored).filter(k => k.startsWith(page)).length;
  const bar = document.querySelector('.progress-fill');
  if (bar && total > 0) bar.style.width = Math.round((done / total) * 100) + '%';
}

document.addEventListener('DOMContentLoaded', () => {
  initCopyBtns();
  initScrollSpy();
  initProgress();
});
