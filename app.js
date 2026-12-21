(function () {
  const songs = window.SONGS;
  const ART = window.ART;
  const { star, note } = window.ARTHELP;
  const total = songs.length;

  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const replay = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/></svg>';

  const L = window.PLAYLIST_LINKS || {};
  const services = [['spotify', 'Spotify', '#1ED760'], ['appleMusic', 'Apple Music', '#FF5A6E'], ['deezer', 'Deezer', '#B79CFF']]
    .filter(([key]) => L[key]);
  function listenLinks() {
    if (!services.length) return '';
    return `<div class="listen"><span class="listen-label">Listen to the playlist on</span><div class="listen-row">${services
      .map(([key, name, color]) => `<a class="listen-btn" href="${L[key]}" target="_blank" rel="noopener" style="background:${color}">${name}</a>`).join('')}</div></div>`;
  }

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Small doodle for the bottom of each "why" slide
  function doodle(color) {
    return `<svg class="doodle" viewBox="0 0 110 100" aria-hidden="true">${star(30, 40, 22, color)}${note(70, 80)}${star(96, 20, 10, '#FFD23F')}</svg>`;
  }

  // Build the list of slides: intro, then artwork + why for each song, then the outro
  const slides = [];
  slides.push({ kind: 'intro', bg: '#FFD23F', dark: false, label: 'Intro' });
  songs.forEach((s, i) => {
    slides.push({ kind: 'art', song: s, n: i + 1, bg: s.bg, dark: s.dark, label: `Song ${i + 1}: ${s.title}, artwork` });
    slides.push({ kind: 'why', song: s, n: i + 1, bg: '#FFF6E5', dark: false, label: `Song ${i + 1}: ${s.title}, why it’s here` });
  });
  slides.push({ kind: 'outro', bg: '#3DDC97', dark: false, label: 'The full list' });

  function render(sl, idx) {
    if (sl.kind === 'intro') {
      return `<section class="slide intro" style="background:${sl.bg}">
        <div class="eyebrow">2026 · Best of</div>
        <div class="art">${ART.intro()}</div>
        <h1>2026, On Repeat</h1>
        <p>25 songs from my year, and why each one stuck.</p>
        <button class="pill-btn" type="button" data-go="1">Tap to start ${arrow}</button>
        ${listenLinks()}
      </section>`;
    }
    if (sl.kind === 'art') {
      const s = sl.song;
      const ink = s.dark ? '#FFFFFF' : '#1A1A1A';
      return `<section class="slide art-slide" style="background:${s.bg};color:${ink}">
        <div class="row">
          <div class="eyebrow">Song ${sl.n} of ${total}</div>
          <div class="sticker" style="background:${s.sticker};transform:rotate(${sl.n % 2 ? -8 : 8}deg)">#${sl.n}</div>
        </div>
        <div class="art">${ART[sl.n]()}</div>
        <div class="row-end">
          <div class="title-card">
            ${s.badge ? `<span class="badge">★ ${esc(s.badge)}</span>` : ''}
            <div class="t">${esc(s.title)}</div>
            <div class="a">${esc(s.artist)}</div>
          </div>
          <button class="next${s.dark ? ' light' : ''}" type="button" data-go="${idx + 1}" aria-label="Next slide">${arrow}</button>
        </div>
      </section>`;
    }
    if (sl.kind === 'why') {
      const s = sl.song;
      return `<section class="slide why">
        <div class="label" style="background:${s.accent};color:${s.dark || isDarkHex(s.accent) ? '#FFFFFF' : '#1A1A1A'}">Why it’s #${sl.n}</div>
        <h2>${esc(s.title)}</h2>
        <div class="artist">${esc(s.artist)}</div>
        <div class="bubble" style="box-shadow:8px 8px 0 ${s.accent}"><p>${esc(s.why)}</p></div>
        <div class="chips">${s.tags.map((t) => `<span class="chip" style="background:${s.sticker === '#FFF6E5' ? '#FFD23F' : s.sticker}">${esc(t)}</span>`).join('')}</div>
        ${s.fact ? `<div class="fact" style="border-color:${s.accent}"><span class="fact-label" style="background:${s.accent};color:${isDarkHex(s.accent) ? '#FFFFFF' : '#1A1A1A'}">Did you know?</span><p>${esc(s.fact)}</p></div>` : ''}
        <div class="grow"></div>
        <div class="row" style="align-items:flex-end">
          ${doodle(s.accent)}
          <button class="next" type="button" data-go="${idx + 1}" aria-label="Next slide">${arrow}</button>
        </div>
      </section>`;
    }
    // Outro
    const colors = ['#FF5FA2', '#7FA6FF', '#FFD23F', '#FF9CC6', '#FFFFFF'];
    return `<section class="slide outro" style="background:${sl.bg}">
      <h2>That was my 2026.</h2>
      <p>All 25 songs. Tap one to jump back to it.</p>
      <ol class="list">
        ${songs.map((s, i) => `<li><button type="button" data-go="${1 + i * 2}"><span class="num" style="background:${colors[i % colors.length]}">${i + 1}</span><span><span class="t">${esc(s.title)}</span><span class="a">${esc(s.artist)}</span></span></button></li>`).join('')}
      </ol>
      ${listenLinks()}
      <button class="pill-btn" type="button" data-go="0">${replay} Play it again</button>
      <div class="spacer"></div>
    </section>`;
  }

  function isDarkHex(hex) {
    const n = parseInt(hex.slice(1), 16);
    const r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) < 150;
  }

  const phone = document.getElementById('phone');
  const host = document.getElementById('slides');
  const fill = document.getElementById('progress-fill');
  const prevZone = document.getElementById('nav-prev');

  host.innerHTML = slides.map(render).join('');
  const els = Array.from(host.children);
  els.forEach((el, i) => {
    el.setAttribute('role', 'group');
    el.setAttribute('aria-roledescription', 'slide');
    el.setAttribute('aria-label', `${i + 1} of ${slides.length}: ${slides[i].label}`);
    el.hidden = true;
  });

  let current = -1;

  function go(i, opts) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === current) return;
    const back = i < current;
    if (current >= 0) { els[current].classList.remove('active', 'back'); els[current].hidden = true; }
    current = i;
    const el = els[i];
    el.hidden = false;
    el.classList.toggle('back', back);
    el.classList.add('active');
    el.scrollTop = 0;
    phone.style.background = slides[i].bg;
    phone.classList.toggle('dark', !!slides[i].dark);
    fill.style.width = (i / (slides.length - 1) * 100) + '%';
    prevZone.hidden = i === 0;
    if (!opts || !opts.keepHash) history.replaceState(null, '', i ? '#slide-' + (i + 1) : location.pathname + location.search);
    if (opts && opts.focus) {
      const target = el.querySelector('[data-go]');
      if (target) target.focus({ preventScroll: true });
    }
  }

  const next = () => go(current + 1);
  const prev = () => go(current - 1);

  // Buttons with data-go jump to a slide
  host.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-go]');
    if (btn) { go(parseInt(btn.dataset.go, 10), { focus: e.detail === 0 }); return; }
    if (e.target.closest('a, .list')) return;
    if (slides[current].kind === 'outro') return;
    next();
  });
  prevZone.addEventListener('click', prev);

  // Keyboard
  document.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
    else if (e.key === 'Home') { e.preventDefault(); go(0); }
    else if (e.key === 'End') { e.preventDefault(); go(slides.length - 1); }
  });

  // Swipe
  let sx = 0, sy = 0, swiping = false;
  phone.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiping = true;
  }, { passive: true });
  phone.addEventListener('touchend', (e) => {
    if (!swiping) return;
    swiping = false;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      e.preventDefault();
      dx < 0 ? next() : prev();
    }
  });

  // Deep links: #slide-5
  function fromHash() {
    const m = location.hash.match(/^#slide-(\d+)$/);
    go(m ? parseInt(m[1], 10) - 1 : 0, { keepHash: true });
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
