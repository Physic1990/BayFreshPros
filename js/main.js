/* =============================================
   BayFresh Pros — Main JavaScript
   ============================================= */

// ---------- Header scroll effect ----------
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  header?.classList.toggle('scrolled', window.scrollY > 40);
  backToTop?.classList.toggle('visible', window.scrollY > 400);
});

// ---------- Mobile nav ----------
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileNav?.classList.toggle('open');
  document.body.style.overflow = mobileNav?.classList.contains('open') ? 'hidden' : '';
});
mobileNav?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ---------- Back to top ----------
const backToTop = document.querySelector('.back-to-top');
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ---------- Active nav link ----------
function setActiveLink() {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href')?.split('/').pop();
    a.classList.toggle('active', href === path || (path === '' && href === 'index.html'));
  });
}
setActiveLink();

// ---------- Scroll reveal ----------
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
reveals.forEach(el => io.observe(el));

// ---------- FAQ accordion ----------
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ---------- Toast notification ----------
function showToast(msg, type = 'success') {
  const t = document.createElement('div');
  t.className = 'toast';
  t.style.background = type === 'error' ? '#c0392b' : 'var(--green)';
  t.innerHTML = `<span>${type === 'success' ? '✓' : '!'}</span> ${msg}`;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 400);
  }, 3500);
}

// ---------- Quote / Contact form ----------
function handleForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<span>Sending…</span>';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.disabled = false;
      form.reset();
      showToast('Message sent! We\'ll be in touch within 24 hours.');
    }, 1400);
  });
}
handleForm('quoteForm');
handleForm('contactForm');

// ---------- ZIP code lookup ----------
const serviceAreas = [
  '94102','94103','94105','94107','94108','94109','94110','94111','94112','94114',
  '94115','94116','94117','94118','94121','94122','94123','94124','94127','94131',
  '94132','94133','94134','94158','94401','94402','94403','94404','94501','94502',
  '94536','94538','94539','94541','94545','94546','94550','94551','94555','94560',
  '94566','94568','94577','94578','94579','94580','94587','94588','94601','94602',
  '94603','94605','94606','94607','94608','94609','94610','94611','94612','94618',
  '94619','94621','94702','94703','94704','94705','94706','94707','94708','94709',
  '94710','94720','95002','95008','95014','95050','95051','95054','95070','95110',
  '95112','95116','95117','95118','95119','95120','95121','95122','95123','95124',
  '95125','95126','95127','95128','95129','95130','95131','95132','95133','95134',
  '95135','95136','95138','95139','95148'
];

const zipInput = document.getElementById('zipInput');
const zipResult = document.getElementById('zipResult');
const zipBtn = document.getElementById('zipBtn');

function checkZip() {
  const zip = zipInput?.value.trim();
  if (!zip || zip.length < 5) { showToast('Please enter a valid 5-digit ZIP code.', 'error'); return; }
  const found = serviceAreas.includes(zip);
  if (zipResult) {
    zipResult.style.display = 'block';
    zipResult.style.background = found ? 'var(--green-pale)' : '#fef3f2';
    zipResult.style.borderColor = found ? 'var(--green)' : '#fca5a5';
    zipResult.style.color = found ? 'var(--green)' : '#b91c1c';
    zipResult.innerHTML = found
      ? `<strong>✓ Great news!</strong> We service the <strong>${zip}</strong> area. <a href="../pages/quote.html" style="color:var(--green);font-weight:700;">Get a free quote →</a>`
      : `<strong>✗ Not yet.</strong> We don't currently serve <strong>${zip}</strong>, but we're expanding! Leave your email to be notified.`;
  }
}
zipBtn?.addEventListener('click', checkZip);
zipInput?.addEventListener('keydown', e => { if (e.key === 'Enter') checkZip(); });

// ---------- Counter animation ----------
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || '';
    let current = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString() + suffix;
      if (current >= target) clearInterval(timer);
    }, 20);
  });
}
const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) { animateCounters(); }
  }, { threshold: 0.5 }).observe(statsSection);
}
