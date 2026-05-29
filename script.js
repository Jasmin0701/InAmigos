/* ============================================
   INAMIGOS FOUNDATION – script.js v2.0
   Professional interactions & animations
   ============================================ */

/* ===== PAGE LOADER ===== */
(function () {
  const loader   = document.getElementById('page-loader');
  const progress = document.getElementById('loader-progress');
  let pct = 0;
  const tick = setInterval(() => {
    pct += Math.random() * 18;
    if (pct >= 100) { pct = 100; clearInterval(tick); }
    progress.style.width = pct + '%';
  }, 80);
  window.addEventListener('load', () => {
    progress.style.width = '100%';
    setTimeout(() => loader.classList.add('hidden'), 400);
  });
})();

/* ===== YEAR IN FOOTER ===== */
const yrEl = document.getElementById('yr');
if (yrEl) yrEl.textContent = new Date().getFullYear();

/* ===== NAVBAR ===== */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
const btt       = document.getElementById('btt');

window.addEventListener('scroll', () => {
  const s = window.scrollY;
  navbar.classList.toggle('scrolled', s > 60);
  btt.classList.toggle('show', s > 400);
  highlightNav();
}, { passive: true });

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

document.querySelectorAll('.nav-link').forEach(l => {
  l.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', false);
    document.body.style.overflow = '';
  });
});

function highlightNav() {
  const y = window.scrollY + 100;
  document.querySelectorAll('section[id]').forEach(sec => {
    const top = sec.offsetTop, h = sec.offsetHeight, id = sec.id;
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) link.classList.toggle('active', y >= top && y < top + h);
  });
}

/* ===== HERO SLIDESHOW ===== */
(function () {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.dot');
  if (!slides.length) return;
  let current = 0, timer;

  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }
  function next() { goTo(current + 1); }
  function startTimer() { timer = setInterval(next, 5000); }
  function resetTimer() { clearInterval(timer); startTimer(); }

  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); resetTimer(); }));
  startTimer();
})();

/* ===== TYPEWRITER ===== */
(function () {
  const el = document.getElementById('typewriter');
  if (!el) return;
  const words = ['Change Lives', 'Build Futures', 'Empower India', 'Feed the Hungry', 'Heal the Earth'];
  let wi = 0, ci = 0, deleting = false;

  function tick() {
    const word = words[wi];
    el.innerHTML = word.slice(0, ci) + '<span class="hero-cursor">|</span>';
    if (!deleting) {
      if (ci < word.length) { ci++; setTimeout(tick, 90); }
      else { deleting = true; setTimeout(tick, 1800); }
    } else {
      if (ci > 0) { ci--; setTimeout(tick, 45); }
      else { deleting = false; wi = (wi + 1) % words.length; setTimeout(tick, 300); }
    }
  }
  setTimeout(tick, 800);
})();

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el, target, duration) {
  let start = null;
  function step(ts) {
    if (!start) start = ts;
    const p = Math.min((ts - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3); // ease-out-cubic
    el.textContent = Math.floor(eased * target).toLocaleString('en-IN');
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = target.toLocaleString('en-IN');
  }
  requestAnimationFrame(step);
}

/* ===== INTERSECTION OBSERVER ===== */
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;

    // Scroll reveal
    if (el.hasAttribute('data-reveal')) {
      el.classList.add('revealed');
    }

    // Counter — hero
    el.querySelectorAll('.stat-number[data-target]').forEach(c => {
      animateCounter(c, +c.dataset.target, 1800);
    });

    // Counter — impact
    el.querySelectorAll('.impact-num[data-target]').forEach(c => {
      animateCounter(c, +c.dataset.target, 2000);
    });

    io.unobserve(el);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

// Observe all reveal targets
document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

// Observe hero stats separately
const heroStats = document.querySelector('.glass-card');
if (heroStats) io.observe(heroStats);

// Observe impact section for counters
const impactSection = document.querySelector('.impact-stats');
if (impactSection) io.observe(impactSection);

/* ===== STAGGER PROJECT CARDS ===== */
(function () {
  const grid = document.querySelector('.projects-grid');
  if (!grid) return;
  const cards = grid.querySelectorAll('.project-card');
  const cardIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cards.forEach((c, i) => setTimeout(() => {
          c.style.opacity = '1';
          c.style.transform = 'translateY(0)';
        }, i * 90));
        cardIO.disconnect();
      }
    });
  }, { threshold: 0.1 });
  cards.forEach(c => { c.style.opacity = '0'; c.style.transform = 'translateY(28px)'; c.style.transition = 'opacity 0.6s ease, transform 0.6s ease'; });
  cardIO.observe(grid);
})();

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' });
    }
  });
});

/* ===== BACK TO TOP ===== */
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== GALLERY 3-D TILT ===== */
document.querySelectorAll('.gal-item').forEach(item => {
  item.addEventListener('mousemove', e => {
    const r = item.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 10;
    const y = ((e.clientY - r.top)  / r.height - 0.5) * -10;
    item.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) scale(1.03)`;
  });
  item.addEventListener('mouseleave', () => item.style.transform = '');
});

/* ===== CONTACT FORM ===== */
function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('cf-submit');
  const msg = document.getElementById('form-success');
  if (!btn || !msg) return;

  // Basic validation
  const name    = document.getElementById('cf-name').value.trim();
  const email   = document.getElementById('cf-email').value.trim();
  const message = document.getElementById('cf-message').value.trim();
  if (!name || !email || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  btn.textContent = 'Sending… ⏳';
  btn.disabled = true;
  btn.style.opacity = '0.7';

  setTimeout(() => {
    btn.textContent = 'Sent Successfully! ✅';
    btn.style.background = 'var(--green-dark)';
    msg.classList.remove('hidden');
    setTimeout(() => {
      e.target.reset();
      btn.textContent = 'Send Message 📤';
      btn.disabled = false;
      btn.style.opacity = '';
      btn.style.background = '';
      msg.classList.add('hidden');
    }, 3500);
  }, 1600);
}

/* ===== NAVBAR HOVER UNDERLINE MICRO-ANIMATION ===== */
document.querySelectorAll('.nav-link').forEach(link => {
  link.style.position = 'relative';
});

/* ===== ACTIVE STATE ON LOAD ===== */
highlightNav();
