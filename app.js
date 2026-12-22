// ============================================================
// Devamittran M | portfolio scripts
// 1 Theme  2 Resume link  4 Track filter
// 5 Copy email  6 Active nav link
// ============================================================

(function () {
  const root = document.documentElement;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  // ---------- 1. Theme (dark by default) ----------
  $('#theme-toggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // ---------- 2. Resume link ----------
  // Upload resume.pdf to the repo root and the button downloads it.
  // Until then it falls back to LinkedIn so nobody hits a missing file.
  const resume = $('#resume-link');
  fetch(resume.getAttribute('href'), { method: 'HEAD' })
    .then((r) => { if (!r.ok) throw new Error('missing'); })
    .catch(() => {
      resume.removeAttribute('download');
      resume.href = 'https://www.linkedin.com/in/devamittran-m/';
      resume.target = '_blank';
      resume.rel = 'noopener';
      resume.textContent = 'Resume on request';
    });

  // ---------- 4. Track filter ----------
  const names = { quant: 'Finance and compliance', analytics: 'Analytics, policy and supply chain', ai: 'AI safety and agents' };
  const trackBtns = $$('.track');
  const filterable = $$('[data-tracks]');
  const status = $('#filter-status');
  const clearBtn = $('#clear-filter');
  let active = null;

  function applyFilter(track) {
    active = track;
    trackBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.track === track)));
    filterable.forEach((el) => {
      const match = !track || el.dataset.tracks.split(' ').includes(track);
      el.classList.toggle('dim', !match);
    });
    status.firstChild.textContent = track ? `Highlighting work in ${names[track]}. ` : 'Showing everything. ';
    clearBtn.hidden = !track;
  }
  trackBtns.forEach((b) => b.addEventListener('click', () => applyFilter(active === b.dataset.track ? null : b.dataset.track)));
  clearBtn.addEventListener('click', () => applyFilter(null));

  // ---------- 5. Copy email ----------
  const copyBtn = $('#copy-email');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      copyBtn.textContent = 'Copied';
    } catch (e) {
      copyBtn.textContent = 'Select and copy the address';
    }
    setTimeout(() => { copyBtn.textContent = 'Copy email'; }, 2000);
  });

  // ---------- 6. Active nav link ----------
  const links = $$('.topbar nav a').filter((a) => a.getAttribute('href').startsWith('#'));
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((s) => s && navObserver.observe(s));


  // ---------- 7. Certificate lightbox ----------
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-caption');
  $$('[data-full]').forEach((el) => el.addEventListener('click', () => {
    lbImg.src = el.dataset.full;
    lbImg.alt = el.dataset.caption || '';
    lbCap.textContent = el.dataset.caption || '';
    if (typeof lb.showModal === 'function') lb.showModal();
    else window.open(el.dataset.full, '_blank');
  }));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
