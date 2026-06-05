/* ==========================================
   ABOUT.JS — animated counters
========================================== */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString('ru-RU');
  }, 16);
}

let started = false;
function checkCounters() {
  if (started) return;
  const section = document.querySelector('.about-intro');
  if (!section) return;
  if (section.getBoundingClientRect().top < window.innerHeight - 80) {
    started = true;
    document.querySelectorAll('.aisc__num').forEach(animateCounter);
  }
}
window.addEventListener('scroll', checkCounters, { passive: true });
checkCounters();
