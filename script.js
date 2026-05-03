/* =========================================================
   כרמית BeautyClinic – Interactivity & Motion
   ========================================================= */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ----- Year ----- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----- Sticky nav state ----- */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 20) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');

    // back to top
    const toTop = document.getElementById('toTop');
    if (toTop) {
      if (window.scrollY > 600) toTop.classList.add('is-visible');
      else toTop.classList.remove('is-visible');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ----- Mobile menu ----- */
  const burger = document.getElementById('navBurger');
  const menu = document.getElementById('mobileMenu');
  const toggleMenu = (force) => {
    const open = force ?? burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger?.addEventListener('click', () => toggleMenu());
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') toggleMenu(false);
  });

  /* ----- Back to top ----- */
  document.getElementById('toTop')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  /* ----- Reveal on scroll ----- */
  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          entry.target.style.setProperty('--rd', `${delay}ms`);
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ----- Cursor aura (desktop) ----- */
  const aura = document.querySelector('.aura');
  if (aura && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let raf;
    let tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    let cx = tx, cy = ty;
    const lerp = (a, b, t) => a + (b - a) * t;
    const animate = () => {
      cx = lerp(cx, tx, 0.08);
      cy = lerp(cy, ty, 0.08);
      aura.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(animate);
    };
    document.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
    }, { passive: true });
    animate();
  }

  /* ----- 3D tilt on hover ----- */
  const tiltEls = document.querySelectorAll('[data-tilt]');
  if (!prefersReducedMotion) {
    tiltEls.forEach(el => {
      const rect = () => el.getBoundingClientRect();
      let r;
      el.addEventListener('mouseenter', () => { r = rect(); });
      el.addEventListener('mousemove', (e) => {
        if (!r) r = rect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        const rx = (y - 0.5) * -8;
        const ry = (x - 0.5) * 8;
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.01)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ----- Parallax orbs (hero) ----- */
  if (!prefersReducedMotion) {
    const orbs = document.querySelectorAll('.orb');
    let ticking = false;
    const onMove = (e) => {
      if (ticking) return;
      const x = (e.clientX / window.innerWidth - 0.5);
      const y = (e.clientY / window.innerHeight - 0.5);
      ticking = true;
      requestAnimationFrame(() => {
        orbs.forEach((orb, i) => {
          const factor = (i + 1) * 8;
          orb.style.translate = `${x * factor}px ${y * factor}px`;
        });
        ticking = false;
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    /* Scroll parallax */
    const onScrollParallax = () => {
      const sc = window.scrollY;
      orbs.forEach((orb, i) => {
        orb.style.setProperty('--py', `${sc * (i % 2 === 0 ? 0.15 : -0.1)}px`);
        orb.style.transform += ` translateY(var(--py, 0px))`;
      });
    };
  }

  /* ----- Smooth anchor scroll (with offset for sticky nav) ----- */
  const navHeight = () => (nav?.offsetHeight || 80);
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - navHeight() - 12;
      window.scrollTo({ top: y, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  });

  /* ----- Contact form ----- */
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#f-name')?.value.trim();
    const phone = form.querySelector('#f-phone')?.value.trim();
    if (!name || !phone) {
      form.querySelector(name ? '#f-phone' : '#f-name')?.focus();
      return;
    }
    success.hidden = false;
    form.reset();
    setTimeout(() => { success.hidden = true; }, 6000);
  });

  /* ----- Hero scroll reveal trigger ----- */
  document.documentElement.classList.add('js-ready');

})();
