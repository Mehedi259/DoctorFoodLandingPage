// ══════════════════════════════════════════════════════
// 1.  AOS – Animate On Scroll init
// ══════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  if (typeof AOS !== 'undefined') {
    AOS.init({ once: true, easing: 'ease-out-cubic', offset: 60 });
  }
});

// ── Dark Mode ────────────────────────────────────────────────────────────────
const html = document.documentElement;
const darkBtn = document.getElementById('dark-toggle');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');

function applyTheme(dark) {
  html.classList.toggle('dark', dark);
  sunIcon.classList.toggle('hidden', !dark);
  moonIcon.classList.toggle('hidden', dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme === 'dark' || (!savedTheme && prefersDark));

darkBtn.addEventListener('click', () => applyTheme(!html.classList.contains('dark')));

// ── Mobile Menu ───────────────────────────────────────────────────────────────
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
let menuOpen = false;

menuBtn.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('hidden', !menuOpen);
  menuBtn.innerHTML = menuOpen
    ? '<span class="material-symbols-outlined">close</span>'
    : '<span class="material-symbols-outlined">menu</span>';
});

mobileMenu.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.add('hidden');
    menuBtn.innerHTML = '<span class="material-symbols-outlined">menu</span>';
  })
);

// ── Navbar scroll shrink ──────────────────────────────────────────────────────
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  nav.classList.toggle('py-2', window.scrollY > 50);
  nav.classList.toggle('py-4', window.scrollY <= 50);
  nav.classList.toggle('shadow-md', window.scrollY > 50);
});

// ── Smooth Scroll ────────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── Active nav link on scroll ─────────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[data-section]');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => {
        const active = l.dataset.section === entry.target.id;
        l.classList.toggle('text-[#9f411d]', active);
        l.classList.toggle('border-b-2', active);
        l.classList.toggle('border-[#9f411d]', active);
        l.classList.toggle('text-[#154452]/70', !active);
      });
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => sectionObserver.observe(s));

// ══════════════════════════════════════════════════════
// 2.  Hero Entrance Animations (CSS class toggle)
// ══════════════════════════════════════════════════════
const heroAnims = [
  { sel: '.hero-badge',  delay: 100,  props: { opacity: '1', transform: 'translateY(0)' } },
  { sel: '.hero-title',  delay: 250,  props: { opacity: '1', transform: 'translateY(0)' } },
  { sel: '.hero-sub',    delay: 420,  props: { opacity: '1', transform: 'translateY(0)' } },
  { sel: '.hero-btns',   delay: 580,  props: { opacity: '1', transform: 'translateY(0)' } },
  { sel: '.hero-image',  delay: 300,  props: { opacity: '1', transform: 'translateX(0)' } },
];

heroAnims.forEach(({ sel, delay, props }) => {
  const el = document.querySelector(sel);
  if (!el) return;
  el.style.transition = 'opacity 0.85s cubic-bezier(.25,.8,.25,1), transform 0.85s cubic-bezier(.25,.8,.25,1)';
  setTimeout(() => Object.assign(el.style, props), delay);
});

// ══════════════════════════════════════════════════════
// 3.  Floating Particle Canvas
// ══════════════════════════════════════════════════════
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const N = 50;
  const particles = Array.from({ length: N }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    alpha: Math.random() * 0.5 + 0.1,
  }));

  function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(253,136,94,${p.alpha})`;
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
})();

// ══════════════════════════════════════════════════════
// 4.  Animated scan progress bar in hero float card
// ══════════════════════════════════════════════════════
(function animateScanBar() {
  const bar = document.getElementById('scan-bar');
  if (!bar) return;
  let pct = 0;
  let direction = 1;
  setInterval(() => {
    pct += direction * 0.8;
    if (pct >= 98.2) { pct = 98.2; direction = -1; }
    if (pct <= 5)    { pct = 5;    direction =  1; }
    bar.style.width = pct + '%';
  }, 30);
})();

// ══════════════════════════════════════════════════════
// 5.  Glow-underline trigger for section headings
// ══════════════════════════════════════════════════════
const glowHeadings = document.querySelectorAll('.glow-underline');
const glowObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    entry.target.classList.toggle('active', entry.isIntersecting);
  });
}, { threshold: 0.6 });
glowHeadings.forEach(h => glowObserver.observe(h));

// ══════════════════════════════════════════════════════
// 6.  Animated counter numbers
// ══════════════════════════════════════════════════════
function animateCounter(el, target, duration = 1800) {
  const start = performance.now();
  function update(ts) {
    const elapsed = ts - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = target >= 1000 ? current.toLocaleString() : current;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      animateCounter(el, target);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));

// ══════════════════════════════════════════════════════
// 7.  Video section — inline play overlay
// ══════════════════════════════════════════════════════
const mainVideo   = document.getElementById('main-video');
const mainOverlay = document.getElementById('main-video-overlay');

if (mainVideo && mainOverlay) {
  mainOverlay.addEventListener('click', () => {
    mainOverlay.style.display = 'none';
    mainVideo.play();
    mainVideo.controls = true;
  });
  // If user pauses, show overlay again
  mainVideo.addEventListener('pause', () => {
    if (!mainVideo.ended) mainOverlay.style.display = 'flex';
  });
  mainVideo.addEventListener('play', () => {
    mainOverlay.style.display = 'none';
  });
}

// Modal animation keyframe (inject once)
const modalStyle = document.createElement('style');
modalStyle.textContent = `
  @keyframes modalIn {
    from { opacity: 0; transform: scale(0.92) translateY(20px); }
    to   { opacity: 1; transform: scale(1)    translateY(0); }
  }
`;
document.head.appendChild(modalStyle);

// ── Demo video modal ──────────────────────────────────────────────────────────
const demoBtn   = document.getElementById('demo-btn');
const modal     = document.getElementById('demo-modal');
const modalClose = document.getElementById('modal-close');
const modalVideo = document.getElementById('modal-video');

if (demoBtn && modal) {
  demoBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    if (modalVideo) { modalVideo.load(); modalVideo.play(); }
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
    if (modalVideo) { modalVideo.pause(); modalVideo.currentTime = 0; }
  }

  // ESC key
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

// ── Pricing toggle (monthly / yearly) ────────────────────────────────────────
const priceToggle   = document.getElementById('price-toggle');
const monthlyLabel  = document.getElementById('label-monthly');
const yearlyLabel   = document.getElementById('label-yearly');
const priceMonthly  = document.querySelectorAll('.price-monthly');
const priceYearly   = document.querySelectorAll('.price-yearly');

if (priceToggle) {
  priceToggle.addEventListener('change', () => {
    const yearly = priceToggle.checked;
    priceMonthly.forEach(el => el.classList.toggle('hidden', yearly));
    priceYearly.forEach(el  => el.classList.toggle('hidden', !yearly));
    monthlyLabel.classList.toggle('font-bold', !yearly);
    yearlyLabel.classList.toggle('font-bold',   yearly);
  });
}

// ── Toast notification ─────────────────────────────────────────────────────────
function showToast(msg, color = '#154452') {
  const t = document.createElement('div');
  t.textContent = msg;
  t.style.cssText = `
    position:fixed;bottom:2rem;right:2rem;background:${color};color:#fff;
    padding:1rem 1.5rem;border-radius:1rem;font-weight:600;font-size:0.875rem;
    box-shadow:0 8px 32px rgba(0,0,0,0.2);z-index:9999;
    animation:slideUp 0.4s ease;
  `;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

document.querySelectorAll('[data-cta="start"]').forEach(btn =>
  btn.addEventListener('click', () => showToast('🎉 Welcome! Creating your account…'))
);
document.querySelectorAll('[data-cta="premium"]').forEach(btn =>
  btn.addEventListener('click', () => showToast('⭐ Redirecting to Premium checkout…', '#9f411d'))
);

// ── Ripple & slide-up & cursor-glow keyframes ──────────────────────────────────
const style = document.createElement('style');
style.textContent = `
  button { position: relative; overflow: hidden; }
  @keyframes ripple  { to { width:200px; height:200px; opacity:0; } }
  @keyframes slideUp { from { transform:translateY(2rem); opacity:0; } to { transform:translateY(0); opacity:1; } }
`;
document.head.appendChild(style);

// ── CTA Button ripple effect ──────────────────────────────────────────────────
document.querySelectorAll('button').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    const rect = btn.getBoundingClientRect();
    ripple.style.cssText = `
      position:absolute;left:${e.clientX - rect.left}px;top:${e.clientY - rect.top}px;
      width:0;height:0;border-radius:50%;background:rgba(255,255,255,0.4);
      transform:translate(-50%,-50%);animation:ripple 0.6s ease-out;pointer-events:none;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});
