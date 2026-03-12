/* ═══════════════════════════════════════════════════════════
   ALMACATION — script.js
   ═══════════════════════════════════════════════════════════ */

'use strict';

/* ─── SCROLL REVEAL ─── */
function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        const delay = e.target.dataset.delay ? parseFloat(e.target.dataset.delay) : i * 0.07;
        e.target.style.transitionDelay = `${delay}s`;
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  items.forEach(el => io.observe(el));
}

/* ─── NAV SCROLL ─── */
function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hamburger
  const ham  = document.getElementById('hamburger');
  const mob  = document.getElementById('mobileNav');
  if (ham && mob) {
    ham.addEventListener('click', () => {
      const open = mob.classList.toggle('open');
      ham.setAttribute('aria-expanded', open);
      const spans = ham.querySelectorAll('span');
      if (open) {
        spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
        spans[1].style.opacity   = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });
    // Close on link click
    mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mob.classList.remove('open');
      const spans = ham.querySelectorAll('span');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }));
  }

  // Active link
  const navLinks = document.querySelectorAll('.nav-links a[data-page], .nav-mobile a[data-page]');
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  navLinks.forEach(a => {
    const page = a.getAttribute('data-page');
    if (currentPage === page || (currentPage === '' && page === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ─── SCROLL TO TOP ─── */
function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ─── STAT COUNTERS ─── */
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';
  const duration = 2000;
  const start = performance.now();
  const isFloat = target % 1 !== 0;
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;
    el.textContent = prefix + (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  counters.forEach(el => io.observe(el));
}

/* ─── SKILL BARS ─── */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar-fill');
  if (!bars.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width;
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(b => io.observe(b));
}

/* ─── DONUT CHARTS ─── */
function initDonuts() {
  document.querySelectorAll('[data-donut]').forEach(el => {
    const pct = parseFloat(el.dataset.donut);
    const color = el.dataset.color || '#4F46E5';
    const r  = 68;
    const cx = 90; const cy = 90;
    const circ = 2 * Math.PI * r;
    const dash = (pct / 100) * circ;
    el.innerHTML = `
      <svg viewBox="0 0 180 180">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="14"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#dg${pct})" stroke-width="14"
          stroke-dasharray="${circ}" stroke-dashoffset="${circ}"
          stroke-linecap="round"
          style="transition:stroke-dashoffset 1.5s cubic-bezier(0.4,0,0.2,1);"
          data-dash="${dash}" class="donut-arc"/>
        <defs>
          <linearGradient id="dg${pct}" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%"   stop-color="#4F46E5"/>
            <stop offset="100%" stop-color="#22D3EE"/>
          </linearGradient>
        </defs>
      </svg>
    `;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const arc = e.target.querySelector('.donut-arc');
          if (arc) {
            const d = parseFloat(arc.dataset.dash);
            const total = parseFloat(arc.getAttribute('stroke-dasharray'));
            arc.style.strokeDashoffset = total - d;
          }
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    io.observe(el);
  });
}

/* ─── TABS ─── */
function initTabs() {
  document.querySelectorAll('.tab-bar').forEach(bar => {
    const btns   = bar.querySelectorAll('.tab-btn');
    const panels = bar.closest('[data-tabs]')?.querySelectorAll('.tab-panel') || [];
    btns.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        if (panels[i]) panels[i].classList.add('active');
      });
    });
  });
}

/* ─── ACCORDION ─── */
function initAccordion() {
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const body  = btn.nextElementSibling;
      const isOpen = btn.classList.contains('open');

      // Close all in same group
      const parent = btn.closest('[data-accordion]');
      if (parent) {
        parent.querySelectorAll('.accordion-btn.open').forEach(b => {
          b.classList.remove('open');
          b.nextElementSibling?.classList.remove('open');
        });
      }

      if (!isOpen) {
        btn.classList.add('open');
        body?.classList.add('open');
      }
    });
  });
}

/* ─── SLIDER ─── */
function initSliders() {
  document.querySelectorAll('[data-slider]').forEach(wrap => {
    const track = wrap.querySelector('.slider-track');
    const items = track?.querySelectorAll('.slider-item');
    const dots  = wrap.querySelectorAll('.slider-dot');
    if (!track || !items?.length) return;

    let current = 0;
    let timer;

    const goTo = (idx) => {
      current = (idx + items.length) % items.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    };

    const next = () => goTo(current + 1);

    dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(timer); goTo(i); timer = setInterval(next, 4000); }));

    wrap.querySelector('[data-prev]')?.addEventListener('click', () => { clearInterval(timer); goTo(current - 1); timer = setInterval(next, 4000); });
    wrap.querySelector('[data-next]')?.addEventListener('click', () => { clearInterval(timer); next(); timer = setInterval(next, 4000); });

    goTo(0);
    timer = setInterval(next, 4000);

    // Touch support
    let startX = 0;
    track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) { clearInterval(timer); diff > 0 ? next() : goTo(current - 1); timer = setInterval(next, 4000); }
    });
  });
}

/* ─── FORM SUBMIT ─── */
function initForms() {
  document.querySelectorAll('[data-contact-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('[type=submit]');
      const orig = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';
      setTimeout(() => {
        btn.textContent = '✓ Message Sent!';
        btn.style.background = 'linear-gradient(135deg,#10B981,#059669)';
        form.reset();
        setTimeout(() => {
          btn.textContent = orig;
          btn.style.background = '';
          btn.disabled = false;
        }, 3500);
      }, 1500);
    });
  });
}

/* ─── PILLAR RADIAL DIAGRAM ─── */
function initPillarDiagram() {
  const wrap = document.getElementById('pillarDiagram');
  if (!wrap) return;
  const pillars = [
    { icon:'💬', label:'Social &\nComms' },
    { icon:'🧭', label:'Career\nSkills' },
    { icon:'💰', label:'Finance\n& Biz' },
    { icon:'⏱️', label:'Self-\nMgmt' },
    { icon:'💻', label:'Digital\nSkills' },
    { icon:'🧠', label:'Logical\nThinking' },
  ];
  const n = pillars.length;
  const radius = 42; // % from center
  const centerPct = 50;

  const itemsEl = wrap.querySelector('.pillar-items');
  if (!itemsEl) return;
  itemsEl.innerHTML = '';

  pillars.forEach((p, i) => {
    const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
    const x = centerPct + radius * Math.cos(angle);
    const y = centerPct + radius * Math.sin(angle);
    const div = document.createElement('div');
    div.className = 'pillar-item';
    div.style.left = `${x}%`;
    div.style.top  = `${y}%`;
    div.innerHTML  = `<div class="pillar-item-icon">${p.icon}</div><span>${p.label.replace('\n','<br>')}</span>`;
    itemsEl.appendChild(div);
  });
}

/* ─── SMOOTH ANCHOR SCROLL ─── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id  = a.getAttribute('href').slice(1);
      const el  = document.getElementById(id);
      if (el) {
        e.preventDefault();
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

/* ─── ANNOUNCEMENT DISMISS ─── */
function initAnnouncement() {
  const btn = document.getElementById('announceDismiss');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const bar = btn.closest('.announcement');
    if (bar) {
      bar.style.transition = 'max-height 0.3s, opacity 0.3s';
      bar.style.overflow   = 'hidden';
      bar.style.maxHeight  = bar.scrollHeight + 'px';
      requestAnimationFrame(() => {
        bar.style.maxHeight = '0';
        bar.style.opacity   = '0';
        bar.style.padding   = '0';
      });
    }
  });
}

/* ─── NUMBERS STRIP ─── */
function initNumberStrip() {
  document.querySelectorAll('[data-counter]').forEach(el => {
    // already handled in initCounters
  });
}

/* ─── PARALLAX ─── */
function initParallax() {
  const blobs = document.querySelectorAll('.hero-blob');
  if (!blobs.length) return;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    blobs.forEach((b, i) => {
      b.style.transform = `translateY(${y * (0.08 + i * 0.04)}px)`;
    });
  }, { passive: true });
}

/* ─── CURSOR GLOW (desktop only) ─── */
function initCursorGlow() {
  if (window.innerWidth < 1024) return;
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed;pointer-events:none;z-index:9999;
    width:400px;height:400px;border-radius:50%;
    background:radial-gradient(circle,rgba(79,70,229,.06) 0%,transparent 70%);
    transform:translate(-50%,-50%);
    transition:left .12s ease,top .12s ease;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
}

/* ─── INIT ALL ─── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initReveal();
  initScrollTop();
  initCounters();
  initSkillBars();
  initDonuts();
  initTabs();
  initAccordion();
  initSliders();
  initForms();
  initPillarDiagram();
  initSmoothScroll();
  initAnnouncement();
  initParallax();
  initCursorGlow();
});
