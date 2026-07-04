/* ============================================================
   Rajneesh Pandey — Portfolio | shared behaviour
   ============================================================ */

// --- Mobile nav toggle ---
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => links.classList.remove('open'))
    );
  }
})();

// --- Highlight active nav link based on current file ---
(function () {
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// --- Scroll reveal animation ---
// Uses IntersectionObserver, but ALWAYS falls back to revealing everything
// after a short delay so content is never left invisible if IO doesn't fire.
(function () {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const revealAll = () => els.forEach(el => el.classList.add('in'));

  if (!('IntersectionObserver' in window)) { revealAll(); return; }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('in'), i * 60);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));

  // Safety net: guarantee visibility even in environments where IO never fires.
  setTimeout(revealAll, 1500);
})();

// --- Animated counters (stats) ---
(function () {
  const nums = document.querySelectorAll('[data-count]');
  if (!nums.length) return;

  const finalOf = (el) => el.dataset.count + (el.dataset.suffix || '');

  const run = (el) => {
    if (el.dataset.started) return;
    el.dataset.started = '1';
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const dur = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target % 1 === 0 ? Math.round(target * eased) : (target * eased).toFixed(2);
      el.textContent = val + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.5 });
    nums.forEach(n => io.observe(n));
  }

  // Safety net: force final numbers directly (covers environments where
  // IntersectionObserver or requestAnimationFrame never fire).
  setTimeout(() => nums.forEach(el => { el.dataset.started = '1'; el.textContent = finalOf(el); }), 1800);
})();

// --- Contact form (client-side; opens mail client) ---
(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const status = document.getElementById('form-status');

    if (!name || !email || !message) {
      status.textContent = 'Please fill in all fields.';
      status.style.color = '#f87171';
      return;
    }
    const subject = encodeURIComponent(`Portfolio contact from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:discretescisyhp1251@gmail.com?subject=${subject}&body=${body}`;
    status.textContent = 'Opening your email client… Thank you for reaching out!';
    status.style.color = '#2dd4bf';
    form.reset();
  });
})();

// --- Footer year ---
(function () {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

/* ============================================================
   ENHANCEMENTS
   ============================================================ */

// --- Preloader: hide once loaded (with hard fallback) ---
(function () {
  const pre = document.getElementById('preloader');
  if (!pre) return;
  const hide = () => pre.classList.add('hidden');
  window.addEventListener('load', () => setTimeout(hide, 350));
  setTimeout(hide, 2200); // safety net
})();

// --- Scroll progress bar (injected) ---
(function () {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.appendChild(bar);
  const update = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

// --- Cursor spotlight (desktop pointer only) ---
(function () {
  if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const sp = document.createElement('div');
  sp.id = 'spotlight';
  document.body.appendChild(sp);
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
  const loop = () => {
    cx += (tx - cx) * 0.15; cy += (ty - cy) * 0.15;
    sp.style.transform = `translate(${cx}px, ${cy}px)`;
    if (Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) raf = requestAnimationFrame(loop);
    else raf = null;
  };
  window.addEventListener('mousemove', (e) => {
    tx = e.clientX; ty = e.clientY; sp.classList.add('show');
    if (!raf) raf = requestAnimationFrame(loop);
  });
  window.addEventListener('mouseleave', () => sp.classList.remove('show'));
})();

// --- Card spotlight vars + subtle 3D tilt ---
(function () {
  if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.card, .tech').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.setProperty('--mx', px * 100 + '%');
      card.style.setProperty('--my', py * 100 + '%');
      const rx = (0.5 - py) * 6, ry = (px - 0.5) * 6;
      card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
})();

// --- Magnetic buttons ---
(function () {
  if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
})();

// --- Typewriter (cycles through data-words) ---
(function () {
  const el = document.querySelector('[data-typewriter]');
  if (!el) return;
  let words;
  try { words = JSON.parse(el.dataset.typewriter); } catch (e) { words = [el.dataset.typewriter]; }
  if (!words.length) return;

  const textNode = document.createElement('span');
  const cursor = document.createElement('span');
  cursor.className = 'typed-cursor';
  cursor.innerHTML = '&nbsp;';
  el.textContent = '';
  el.append(textNode, cursor);

  let wi = 0, ci = 0, deleting = false;
  const tick = () => {
    const word = words[wi];
    textNode.textContent = word.slice(0, ci);
    if (!deleting && ci < word.length) { ci++; setTimeout(tick, 75); }
    else if (!deleting && ci === word.length) { deleting = true; setTimeout(tick, 1400); }
    else if (deleting && ci > 0) { ci--; setTimeout(tick, 40); }
    else { deleting = false; wi = (wi + 1) % words.length; setTimeout(tick, 350); }
  };
  tick();
  // Fallback: if timers/paint are throttled, at least show the first word.
  setTimeout(() => { if (!textNode.textContent) textNode.textContent = words[0]; }, 1500);
})();

// --- Skill bars: fill on reveal (with fallback) ---
(function () {
  const bars = document.querySelectorAll('.skillbar-fill[data-pct]');
  if (!bars.length) return;
  const fill = (b) => { b.style.width = b.dataset.pct + '%'; };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { fill(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.3 });
    bars.forEach(b => io.observe(b));
  }
  setTimeout(() => bars.forEach(fill), 1600); // safety net
})();

// --- Accurate SAP logo (SVG) injected into every .sap-logo element ---
(function () {
  const logos = document.querySelectorAll('.sap-logo');
  if (!logos.length) return;
  logos.forEach((el, i) => {
    const gid = 'sapGrad' + i;
    el.innerHTML =
      '<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SAP">' +
        '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0" stop-color="#13b5ea"/>' +
          '<stop offset="0.6" stop-color="#0a80cf"/>' +
          '<stop offset="1" stop-color="#0257a0"/>' +
        '</linearGradient></defs>' +
        '<polygon points="0,0 200,0 200,16 122,100 0,100" fill="url(#' + gid + ')"/>' +
        '<text x="82" y="74" text-anchor="middle" font-family="Arial Black, Arial, Helvetica, sans-serif" ' +
          'font-size="60" font-weight="800" fill="#ffffff">SAP</text>' +
      '</svg>';
    el.classList.add('svg-on');
  });
})();

// --- Contribution heatmap generator (decorative, deterministic) ---
(function () {
  const grid = document.getElementById('heatmap');
  if (!grid) return;
  const cols = 26, rows = 7, total = cols * rows;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < total; i++) {
    // deterministic pseudo-pattern so it looks organic without Math.random
    const v = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const lvl = Math.floor(Math.abs(v) * 5); // 0..4
    const cell = document.createElement('div');
    cell.className = 'cell' + (lvl ? ' l' + lvl : '');
    cell.style.transitionDelay = (i % cols) * 12 + 'ms';
    frag.appendChild(cell);
  }
  grid.appendChild(frag);
})();

// --- Particle constellation background (index only) ---
(function () {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let w, h, pts = [], raf = null;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);

  const resize = () => {
    w = canvas.width = innerWidth * DPR;
    h = canvas.height = innerHeight * DPR;
    canvas.style.width = innerWidth + 'px';
    canvas.style.height = innerHeight + 'px';
    const count = Math.min(70, Math.floor(innerWidth / 22));
    pts = Array.from({ length: count }, (_, i) => ({
      x: ((i * 97) % innerWidth) * DPR,
      y: ((i * 53) % innerHeight) * DPR,
      vx: (((i % 7) - 3) / 12) * DPR,
      vy: (((i % 5) - 2) / 12) * DPR
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.6 * DPR, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(10,110,209,.5)';
      ctx.fill();
    }
    const maxD = 130 * DPR;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
        const d = Math.hypot(dx, dy);
        if (d < maxD) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(10,110,209,${0.18 * (1 - d / maxD)})`;
          ctx.lineWidth = DPR;
          ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(draw);
  };

  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  resize();
  window.addEventListener('resize', resize);
  if (!reduce) draw();
})();
