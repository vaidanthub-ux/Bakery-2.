/* ============================================================
   MAISON DORÉE — script.js
   ============================================================ */

// ─── LOADER ─────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initReveal();
  }, 1600);
});

// ─── CUSTOM CURSOR ───────────────────────────────────────────
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');
let mouseX = 0, mouseY = 0, trailX = 0, trailY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateCursorTrail() {
  trailX += (mouseX - trailX) * 0.12;
  trailY += (mouseY - trailY) * 0.12;
  cursorTrail.style.left = trailX + 'px';
  cursorTrail.style.top  = trailY + 'px';
  requestAnimationFrame(animateCursorTrail);
}
animateCursorTrail();

// ─── NAVBAR ──────────────────────────────────────────────────
const navbar    = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = navToggle.querySelectorAll('span');
  const open  = navLinks.classList.contains('open');
  spans[0].style.transform = open ? 'rotate(45deg) translate(4px, 4px)' : '';
  spans[1].style.opacity   = open ? '0' : '1';
  spans[2].style.transform = open ? 'rotate(-45deg) translate(4px, -4px)' : '';
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity = '1';
    });
  });
});

// Smooth active state on scroll
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
  });
  navLinkEls.forEach(l => {
    l.classList.toggle('active', l.getAttribute('href') === '#' + current);
  });
});

// ─── HERO CANVAS PARTICLES ───────────────────────────────────
const canvas = document.getElementById('heroCanvas');
const ctx    = canvas.getContext('2d');
let particles = [];
let W, H;

function resizeCanvas() {
  W = canvas.width  = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x  = Math.random() * W;
    this.y  = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.r  = Math.random() * 1.5 + 0.5;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.life   = 0;
    this.maxLife = Math.random() * 300 + 200;
  }
  update() {
    this.x    += this.vx;
    this.y    += this.vy;
    this.life += 1;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H || this.life > this.maxLife) this.reset();
  }
  draw() {
    const progress = this.life / this.maxLife;
    const a = this.alpha * Math.sin(progress * Math.PI);
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(201,168,76,${a})`;
    ctx.fill();
  }
}

for (let i = 0; i < 100; i++) {
  const p = new Particle();
  p.life = Math.random() * p.maxLife;
  particles.push(p);
}

function drawParticleConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(201,168,76,${0.04 * (1 - dist / 100)})`;
        ctx.lineWidth = 0.5;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  drawParticleConnections();
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ─── 3D CAKE TILT ON MOUSE MOVE ──────────────────────────────
const cake3d = document.getElementById('cake3d');
const heroSection = document.getElementById('home');

heroSection.addEventListener('mousemove', e => {
  const rect = heroSection.getBoundingClientRect();
  const cx   = rect.left + rect.width / 2;
  const cy   = rect.top  + rect.height / 2;
  const dx   = (e.clientX - cx) / (rect.width  / 2);
  const dy   = (e.clientY - cy) / (rect.height / 2);
  const rotY = 15 + dx * 25;
  const rotX = -dy * 15;
  cake3d.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  cake3d.style.transition = 'transform 0.1s ease';
});

heroSection.addEventListener('mouseleave', () => {
  cake3d.style.transform = '';
  cake3d.style.transition = 'transform 0.8s ease';
});

// ─── SCROLL REVEAL ───────────────────────────────────────────
function initReveal() {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const observer  = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  revealEls.forEach(el => observer.observe(el));
}

// ─── PRODUCT CARD 3D TILT ────────────────────────────────────
const tiltCards = document.querySelectorAll('[data-tilt]');
tiltCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect  = card.getBoundingClientRect();
    const x     = e.clientX - rect.left;
    const y     = e.clientY - rect.top;
    const cx    = rect.width  / 2;
    const cy    = rect.height / 2;
    const rotX  = ((y - cy) / cy) * -10;
    const rotY  = ((x - cx) / cx) *  10;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateZ(6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateZ(0)';
    card.style.transition = 'transform 0.5s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});

// ─── MENU FILTER ─────────────────────────────────────────────
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards  = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    menuCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      if (show) {
        card.classList.remove('hidden');
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      } else {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        setTimeout(() => card.classList.add('hidden'), 400);
      }
    });
  });
});

// ─── COUNTER ANIMATION ───────────────────────────────────────
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const statNums = document.querySelectorAll('.stat-num[data-target]');
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      animateCounter(el, parseInt(el.dataset.target));
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => counterObs.observe(el));

// ─── TESTIMONIALS SLIDER ─────────────────────────────────────
const track  = document.getElementById('testimonialsTrack');
const tPrev  = document.getElementById('tPrev');
const tNext  = document.getElementById('tNext');
const dotsEl = document.getElementById('tDots');
const cards  = track.querySelectorAll('.testimonial-card');
let currentSlide = 0;
let autoSlideTimer;

function getVisibleCount() {
  return window.innerWidth < 700 ? 1 : window.innerWidth < 1100 ? 2 : 3;
}
function getMaxSlide() {
  return Math.max(0, cards.length - getVisibleCount());
}

// Build dots
function buildDots() {
  dotsEl.innerHTML = '';
  const max = getMaxSlide();
  for (let i = 0; i <= max; i++) {
    const dot = document.createElement('div');
    dot.className = 'tctrl-dot' + (i === currentSlide ? ' active' : '');
    dot.addEventListener('click', () => goToSlide(i));
    dotsEl.appendChild(dot);
  }
}

function updateDots() {
  dotsEl.querySelectorAll('.tctrl-dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

function goToSlide(index) {
  const max = getMaxSlide();
  currentSlide = Math.max(0, Math.min(index, max));
  const cardWidth = cards[0].offsetWidth + 32; // gap
  track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
  updateDots();
}

tPrev.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAutoSlide(); });
tNext.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAutoSlide(); });

function startAutoSlide() {
  autoSlideTimer = setInterval(() => {
    const max = getMaxSlide();
    goToSlide(currentSlide >= max ? 0 : currentSlide + 1);
  }, 4500);
}
function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  startAutoSlide();
}

window.addEventListener('resize', () => { buildDots(); goToSlide(currentSlide); });
buildDots();
startAutoSlide();

// Touch swipe for testimonials
let touchStartX = 0;
track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; });
track.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
    resetAutoSlide();
  }
});

// ─── CONTACT FORM ────────────────────────────────────────────
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message';
    btn.disabled = false;
    form.reset();
    formSuccess.classList.add('visible');
    setTimeout(() => formSuccess.classList.remove('visible'), 5000);
  }, 1400);
});

// ─── PARALLAX ON SCROLL ──────────────────────────────────────
window.addEventListener('scroll', () => {
  const sy = window.scrollY;
  const bgText = document.querySelector('.hero-bg-text');
  if (bgText) bgText.style.transform = `translate(-50%, calc(-50% + ${sy * 0.25}px))`;
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) heroContent.style.transform = `translateY(${sy * 0.12}px)`;
});

// ─── CARD ORDER BUTTON MICRO-INTERACTION ─────────────────────
document.querySelectorAll('.card-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const original = this.textContent;
    this.textContent = '✦ Added';
    this.style.background = 'var(--gold)';
    this.style.color = 'var(--black)';
    setTimeout(() => {
      this.textContent = original;
      this.style.background = '';
      this.style.color = '';
    }, 1800);
  });
});

// ─── SMOOTH ANCHOR SCROLL ────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── HERO FLOATING ITEMS PARALLAX ────────────────────────────
const floatingItems = document.querySelectorAll('.floating-item');
document.addEventListener('mousemove', e => {
  const mx = (e.clientX / window.innerWidth  - 0.5) * 2;
  const my = (e.clientY / window.innerHeight - 0.5) * 2;
  floatingItems.forEach((item, i) => {
    const depth = (i % 3 + 1) * 8;
    item.style.transform = `translate(${mx * depth}px, ${my * depth}px)`;
  });
});

// ─── FOOTER LINK HOVER RIPPLE ────────────────────────────────
document.querySelectorAll('.footer-col a').forEach(link => {
  link.style.transition = 'color 0.3s, padding-left 0.3s';
  link.addEventListener('mouseenter', () => { link.style.paddingLeft = '8px'; });
  link.addEventListener('mouseleave', () => { link.style.paddingLeft = '0'; });
});

// ─── VALUE ITEM STAGGER ─────────────────────────────────────
const valueItems = document.querySelectorAll('.value-item');
const valueObs = new IntersectionObserver(entries => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateX(0)';
      }, idx * 150);
      valueObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
valueItems.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateX(-20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  valueObs.observe(el);
});

// ─── MARQUEE PAUSE ON HOVER ──────────────────────────────────
const marqueeTrack = document.querySelector('.marquee-track');
if (marqueeTrack) {
  marqueeTrack.addEventListener('mouseenter', () => {
    marqueeTrack.style.animationPlayState = 'paused';
  });
  marqueeTrack.addEventListener('mouseleave', () => {
    marqueeTrack.style.animationPlayState = 'running';
  });
}

// ─── SECTION ENTRANCE GLOW ──────────────────────────────────
function addSectionGlow() {
  const goldSections = document.querySelectorAll('.menu-section, .contact-section');
  goldSections.forEach(sec => {
    const glow = document.createElement('div');
    glow.style.cssText = `
      position:absolute; top:0; left:50%; transform:translateX(-50%);
      width:600px; height:1px;
      background: linear-gradient(to right, transparent, rgba(201,168,76,0.15), transparent);
      pointer-events:none;
    `;
    sec.style.position = 'relative';
    sec.prepend(glow);
  });
}
addSectionGlow();
