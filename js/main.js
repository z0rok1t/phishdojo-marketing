/* ============================================================
   PhishDojo Marketing — Main JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Lucide icons ──────────────────────────────────────── */
  if (window.lucide) lucide.createIcons();

  /* ── Mobile nav ────────────────────────────────────────── */
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
      const icon = navToggle.querySelector('i');
      if (icon) {
        const isOpen = mobileMenu.classList.contains('open');
        icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
        lucide.createIcons();
      }
    });
    // Close on outside click
    document.addEventListener('click', e => {
      if (!navToggle.contains(e.target) && !mobileMenu.contains(e.target)) {
        mobileMenu.classList.remove('open');
      }
    });
  }

  /* ── Sticky nav ────────────────────────────────────────── */
  const nav = document.getElementById('main-nav');
  if (nav) {
    const update = () => {
      if (window.scrollY > 24) {
        nav.style.background = 'rgba(5,8,15,0.88)';
        nav.style.borderBottom = '1px solid rgba(255,255,255,0.07)';
      } else {
        nav.style.background = 'transparent';
        nav.style.borderBottom = '1px solid transparent';
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ── Scroll animations ─────────────────────────────────── */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-up, .fade-in').forEach(el => io.observe(el));

  /* ── FAQ accordion ─────────────────────────────────────── */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-btn');
    const body = item.querySelector('.faq-body');
    const icon = item.querySelector('.faq-icon');
    if (!btn || !body) return;
    btn.addEventListener('click', () => {
      const open = body.style.maxHeight;
      // Close all
      document.querySelectorAll('.faq-body').forEach(b => { b.style.maxHeight = ''; b.style.paddingTop = ''; });
      document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = '');
      // Open clicked if it was closed
      if (!open) {
        body.style.maxHeight = body.scrollHeight + 32 + 'px';
        body.style.paddingTop = '12px';
        if (icon) icon.style.transform = 'rotate(45deg)';
      }
    });
    body.style.overflow = 'hidden';
    body.style.maxHeight = '';
    body.style.transition = 'max-height 0.3s ease, padding-top 0.3s ease';
  });

  /* ── Pricing toggle ────────────────────────────────────── */
  const monthlyBtn = document.getElementById('billing-monthly');
  const annualBtn  = document.getElementById('billing-annual');
  const prices     = document.querySelectorAll('[data-monthly]');
  if (monthlyBtn && annualBtn) {
    const setMode = annual => {
      prices.forEach(el => {
        el.textContent = annual ? el.dataset.annual : el.dataset.monthly;
      });
      monthlyBtn.classList.toggle('bg-white/10', !annual);
      annualBtn.classList.toggle('bg-white/10', annual);
    };
    monthlyBtn.addEventListener('click', () => setMode(false));
    annualBtn.addEventListener('click',  () => setMode(true));
  }

  /* ── Smooth scroll for anchor links ────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        mobileMenu?.classList.remove('open');
      }
    });
  });

  /* ── Contact form ──────────────────────────────────────── */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('[type=submit]');
      const msg = document.getElementById('form-success');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      setTimeout(() => {
        form.style.display = 'none';
        if (msg) msg.classList.remove('hidden');
      }, 800);
    });
  }
});
