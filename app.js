(function () {
  const songs = window.SONGS;
  const ART = window.ART;
  const { star, note } = window.ARTHELP;
  const total = songs.length;

  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const headphones = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/></svg>';
  const backArrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const replay = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/></svg>';

  // ---- Language (English / German) ----
  const UI = {
    en: {
      eyebrow: '2026 · Best of', sub: '25 songs from my year, and why each one stuck.', start: 'Tap to start',
      listen: 'Listen to the playlist on', songOf: (n, t) => `Song ${n} of ${t}`, why: (n) => `Why it’s #${n}`,
      fact: 'Did you know?', next: 'Next slide', prev: 'Previous slide', outroTitle: 'That was my 2026.',
      outroSub: 'All 25 songs. Tap one to jump back to it.', again: 'Play it again', hint: 'Tap, swipe or use the arrow keys',
      langLabel: 'Language', slide: 'slide', of: 'of', intro: 'Intro', list: 'The full list', artwork: 'artwork', whyLabel: 'why it’s here',
      along: 'Listen along', alongHelp: 'Press play on the playlist (shuffle off) and tap at the same moment. The slides then move on with the music.',
      pause: 'Pause listen-along', resume: 'Resume listen-along', stop: 'Stop listen-along',
    },
    de: {
      eyebrow: '2026 · Best of', sub: '25 Songs aus meinem Jahr, und warum jeder einzelne hängen geblieben ist.', start: 'Tippen zum Starten',
      listen: 'Die Playlist anhören auf', songOf: (n, t) => `Song ${n} von ${t}`, why: (n) => `Darum #${n}`,
      fact: 'Wusstest du schon?', next: 'Nächste Folie', prev: 'Vorherige Folie', outroTitle: 'Das war mein 2026.',
      outroSub: 'Alle 25 Songs. Tippe einen an, um zu ihm zurückzuspringen.', again: 'Nochmal abspielen', hint: 'Tippen, wischen oder Pfeiltasten benutzen',
      langLabel: 'Sprache', slide: 'Folie', of: 'von', intro: 'Intro', list: 'Die ganze Liste', artwork: 'Artwork', whyLabel: 'darum ist er dabei',
      along: 'Mithören', alongHelp: 'Starte die Playlist (ohne Shuffle) und tippe im selben Moment hier. Die Folien laufen dann mit der Musik weiter.',
      pause: 'Mithören pausieren', resume: 'Mithören fortsetzen', stop: 'Mithören beenden',
    },
  };
  function pickLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'de' || q === 'en') return q;
    try { const s = localStorage.getItem('lang'); if (s === 'de' || s === 'en') return s; } catch (e) {}
    return (navigator.language || '').toLowerCase().startsWith('de') ? 'de' : 'en';
  }
  let lang = pickLang();
  const t = () => UI[lang];
  const pick = (s, key) => (lang === 'de' && s[key + 'De']) || s[key];
  function langSwitch() {
    return `<div class="lang" role="group" aria-label="${t().langLabel}">${['en', 'de']
      .map((l) => `<button type="button" data-lang="${l}" aria-pressed="${l === lang}" lang="${l}">${l.toUpperCase()}</button>`).join('')}</div>`;
  }

  const L = window.PLAYLIST_LINKS || {};
  const services = [['spotify', 'Spotify', '#1ED760'], ['appleMusic', 'Apple Music', '#FF5A6E'], ['deezer', 'Deezer', '#B79CFF']]
    .filter(([key]) => L[key]);
  function listenLinks() {
    if (!services.length) return '';
    return `<div class="listen"><span class="listen-label">${t().listen}</span><div class="listen-row">${services
      .map(([key, name, color]) => `<a class="listen-btn" href="${L[key]}" target="_blank" rel="noopener" style="background:${color}">${name}</a>`).join('')}</div></div>`;
  }

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // Small doodle for the bottom of each "why" slide
  function doodle(color) {
    return `<svg class="doodle" viewBox="0 0 110 100" aria-hidden="true">${star(30, 40, 22, color)}${note(70, 80)}${star(96, 20, 10, '#FFD23F')}</svg>`;
  }

  // Build the list of slides: intro, then artwork + why for each song, then the outro
  const slides = [];
  slides.push({ kind: 'intro', bg: '#FFD23F', dark: false, label: () => t().intro });
  songs.forEach((s, i) => {
    slides.push({ kind: 'art', song: s, n: i + 1, bg: s.bg, dark: s.dark, label: () => `Song ${i + 1}: ${s.title}, ${t().artwork}` });
    slides.push({ kind: 'why', song: s, n: i + 1, bg: '#FFF6E5', dark: false, label: () => `Song ${i + 1}: ${s.title}, ${t().whyLabel}` });
  });
  slides.push({ kind: 'outro', bg: '#3DDC97', dark: false, label: () => t().list });

  function render(sl, idx) {
    if (sl.kind === 'intro') {
      return `<section class="slide intro" style="background:${sl.bg}">
        <div class="row"><div class="eyebrow">${t().eyebrow}</div>${langSwitch()}</div>
        <div class="art">${ART.intro()}</div>
        <h1>2026, On Repeat</h1>
        <p>${t().sub}</p>
        <div class="row" style="justify-content:flex-start;flex-wrap:wrap">
          <button class="pill-btn" type="button" data-go="1">${t().start} ${arrow}</button>
          <button class="pill-btn along-btn" type="button" data-along="start">${headphones} ${t().along}</button>
        </div>
        <p class="along-help">${t().alongHelp}</p>
        ${listenLinks()}
      </section>`;
    }
    if (sl.kind === 'art') {
      const s = sl.song;
      const ink = s.dark ? '#FFFFFF' : '#1A1A1A';
      return `<section class="slide art-slide" style="background:${s.bg};color:${ink}">
        <div class="row">
          <div class="eyebrow">${t().songOf(sl.n, total)}</div>
          <div class="sticker" style="background:${s.sticker};transform:rotate(${sl.n % 2 ? -8 : 8}deg)">#${sl.n}</div>
        </div>
        <div class="art">${ART[sl.n]()}</div>
        <div class="row-end">
          <button class="back${s.dark ? ' light' : ''}" type="button" data-go="${idx - 1}" aria-label="${t().prev}">${backArrow}</button>
          <div class="card-col">
            ${s.badge ? `<span class="badge">★ ${esc(pick(s, 'badge'))}</span>` : ''}
            <div class="title-card">
              <div class="t">${esc(s.title)}</div>
              <div class="a">${esc(pick(s, 'artist'))}</div>
            </div>
          </div>
          <button class="next${s.dark ? ' light' : ''}" type="button" data-go="${idx + 1}" aria-label="${t().next}">${arrow}</button>
        </div>
      </section>`;
    }
    if (sl.kind === 'why') {
      const s = sl.song;
      return `<section class="slide why">
        <div class="label" style="background:${s.accent};color:${s.dark || isDarkHex(s.accent) ? '#FFFFFF' : '#1A1A1A'}">${t().why(sl.n)}</div>
        <h2>${esc(s.title)}</h2>
        <div class="artist">${esc(pick(s, 'artist'))}</div>
        <div class="bubble" style="box-shadow:8px 8px 0 ${s.accent}"><p>${esc(pick(s, 'why'))}</p></div>
        <div class="chips">${pick(s, 'tags').map((tag) => `<span class="chip" style="background:${s.sticker === '#FFF6E5' ? '#FFD23F' : s.sticker}">${esc(tag)}</span>`).join('')}</div>
        ${s.fact ? `<div class="fact" style="border-color:${s.accent}"><span class="fact-label" style="background:${s.accent};color:${isDarkHex(s.accent) ? '#FFFFFF' : '#1A1A1A'}">${t().fact}</span><p>${esc(pick(s, 'fact'))}</p></div>` : ''}
        <div class="grow"></div>
        <div class="row" style="align-items:flex-end">
          <button class="back" type="button" data-go="${idx - 1}" aria-label="${t().prev}">${backArrow}</button>
          ${doodle(s.accent)}
          <button class="next" type="button" data-go="${idx + 1}" aria-label="${t().next}">${arrow}</button>
        </div>
      </section>`;
    }
    // Outro
    const colors = ['#FF5FA2', '#7FA6FF', '#FFD23F', '#FF9CC6', '#FFFFFF'];
    return `<section class="slide outro" style="background:${sl.bg}">
      <div class="row" style="justify-content:flex-end">${langSwitch()}</div>
      <h2>${t().outroTitle}</h2>
      <p>${t().outroSub}</p>
      <ol class="list">
        ${songs.map((s, i) => `<li><button type="button" data-go="${1 + i * 2}"><span class="num" style="background:${colors[i % colors.length]}">${i + 1}</span><span><span class="t">${esc(s.title)}</span><span class="a">${esc(pick(s, 'artist'))}</span></span></button></li>`).join('')}
      </ol>
      ${listenLinks()}
      <div class="row" style="justify-content:flex-start">
        <button class="back" type="button" data-go="${idx - 1}" aria-label="${t().prev}">${backArrow}</button>
        <button class="pill-btn" type="button" data-go="0">${replay} ${t().again}</button>
      </div>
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

  let els = [];
  let current = -1;
  const hint = document.querySelector('.hint');

  function build() {
    document.documentElement.lang = lang;
    prevZone.setAttribute('aria-label', t().prev);
    if (hint) hint.textContent = t().hint;
    host.innerHTML = slides.map(render).join('');
    els = Array.from(host.children);
    els.forEach((el, i) => {
      el.setAttribute('role', 'group');
      el.setAttribute('aria-roledescription', t().slide);
      el.setAttribute('aria-label', `${i + 1} ${t().of} ${slides.length}: ${slides[i].label()}`);
      el.hidden = true;
    });
  }
  build();

  function setLang(l) {
    if (l === lang) return;
    lang = l;
    try { localStorage.setItem('lang', l); } catch (e) {}
    const keep = current;
    build();
    current = -1;
    go(keep, { keepHash: true, still: true, fromAlong: true });
    if (along.on) drawBar();
    const btn = els[keep].querySelector(`[data-lang="${l}"]`);
    if (btn) btn.focus({ preventScroll: true });
  }

  function go(i, opts) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === current) return;
    if (along.on && !(opts && opts.fromAlong)) {
      if (i === 0 || i === slides.length - 1) stopAlong();
      else {
        along.start = (along.paused ? along.pausedAt : performance.now()) - timeline[i] * 1000;
        setTimeout(drawBar, 0);
      }
    }
    const back = i < current;
    if (current >= 0) { els[current].classList.remove('active', 'back'); els[current].hidden = true; }
    current = i;
    const el = els[i];
    el.hidden = false;
    el.classList.toggle('back', back);
    el.classList.toggle('still', !!(opts && opts.still));
    el.classList.add('active');
    el.scrollTop = 0;
    phone.style.background = slides[i].bg;
    phone.classList.toggle('dark', !!slides[i].dark);
    fill.style.width = (i / (slides.length - 1) * 100) + '%';
    prevZone.hidden = i === 0;
    if (typeof placePlayer === 'function') placePlayer();
    if (!opts || !opts.keepHash) history.replaceState(null, '', i ? '#slide-' + (i + 1) : location.pathname + location.search);
    if (opts && opts.focus) {
      const target = el.querySelector('[data-go]');
      if (target) target.focus({ preventScroll: true });
    }
  }

  // ---- Listen-along mode: slides follow the song lengths ----
  const ART_SECONDS = 35;
  const secs = (len) => { const [m, s] = len.split(':').map(Number); return m * 60 + s; };
  const timeline = []; // start time (seconds) of each slide
  (function () {
    let tt = 0;
    timeline[0] = 0;
    songs.forEach((s, i) => {
      const d = secs(s.len);
      const artDur = Math.min(ART_SECONDS, Math.round(d * 0.25));
      timeline[1 + i * 2] = tt;
      timeline[2 + i * 2] = tt + artDur;
      tt += d;
    });
    timeline[slides.length - 1] = tt;
  })();
  const along = { on: false, paused: false, start: 0, pausedAt: 0, timer: null };
  const bar = document.createElement('div');
  bar.className = 'along-bar';
  bar.hidden = true;
  phone.appendChild(bar);
  const fmt = (x) => `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
  const pos = () => ((along.paused ? along.pausedAt : performance.now()) - along.start) / 1000;
  function slideAt(p) {
    let k = 1;
    for (let i = 1; i < timeline.length; i++) if (p >= timeline[i]) k = i;
    return k;
  }
  function songRemaining(p) {
    const k = slideAt(p);
    if (k >= slides.length - 1) return 0;
    const songIdx = Math.floor((k - 1) / 2);
    return Math.max(0, timeline[3 + songIdx * 2] !== undefined ? timeline[3 + songIdx * 2] - p : timeline[slides.length - 1] - p);
  }
  function drawBar() {
    const p = pos();
    bar.innerHTML = `<button type="button" data-along="${along.paused ? 'resume' : 'pause'}" aria-label="${along.paused ? t().resume : t().pause}">${along.paused
      ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z" fill="currentColor"/></svg>'
      : '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" fill="currentColor"/><rect x="14" y="5" width="4" height="14" fill="currentColor"/></svg>'}</button>
      <span class="along-time">${headphones}<span>${fmt(songRemaining(p))}</span></span>
      <button type="button" data-along="stop" aria-label="${t().stop}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg></button>`;
  }
  function tick() {
    if (!along.on || along.paused) return;
    const p = pos();
    const k = slideAt(p);
    if (k !== current) go(k, { fromAlong: true });
    if (k >= slides.length - 1) { stopAlong(); return; }
    const timeEl = bar.querySelector('.along-time span');
    if (timeEl) timeEl.textContent = fmt(songRemaining(p));
  }
  function startAlong(at) {
    along.on = true; along.paused = false;
    along.start = performance.now() - (timeline[at] || 0) * 1000;
    phone.classList.add('along');
    bar.hidden = false;
    drawBar();
    clearInterval(along.timer);
    along.timer = setInterval(tick, 500);
    go(at, { fromAlong: true });
  }
  function stopAlong() {
    along.on = false;
    clearInterval(along.timer);
    phone.classList.remove('along');
    bar.hidden = true;
  }
  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-along]');
    if (!b) return;
    e.stopPropagation();
    const act = b.dataset.along;
    if (act === 'pause') { along.paused = true; along.pausedAt = performance.now(); }
    else if (act === 'resume') { along.start += performance.now() - along.pausedAt; along.paused = false; }
    else if (act === 'stop') stopAlong();
    if (along.on) { drawBar(); bar.querySelector('button').focus(); }
  });
  document.addEventListener('visibilitychange', tick);

  // ---- Spotify player on the artwork slides (official embed) ----
  const player = { ctrl: null, uri: null, wrap: null };
  player.wrap = document.createElement('div');
  player.wrap.className = 'player-wrap';
  player.wrap.innerHTML = '<div id="spotify-embed"></div>';
  phone.appendChild(player.wrap);
  window.onSpotifyIframeApiReady = (api) => {
    api.createController(document.getElementById('spotify-embed'),
      { uri: 'spotify:track:' + songs[0].spotify, width: '100%', height: 80 },
      (ctrl) => {
        player.ctrl = ctrl; player.uri = 'spotify:track:' + songs[0].spotify; player.paused = true; player.lastSlide = current;
        ctrl.addListener('playback_update', (e) => { if (e && e.data) player.paused = e.data.isPaused; });
        phone.classList.add('has-player'); placePlayer();
      });
  };
  function songOfSlide(i) { const k = slides[i]; return k && (k.kind === 'art' || k.kind === 'why') ? k.song : null; }
  function placePlayer() {
    if (!player.ctrl) return;
    const sl = slides[current];
    const song = songOfSlide(current);
    const show = sl && sl.kind === 'art' && !along.on;
    const uri = song && song.spotify ? 'spotify:track:' + song.spotify : null;
    const entering = player.lastSlide !== current;
    player.lastSlide = current;
    if (show && uri && uri !== player.uri) {
      player.ctrl.loadUri(uri); player.uri = uri; player.paused = true;
      // Start the new song as soon as it has loaded (browsers allow this after a tap)
      if (entering && userTapped) setTimeout(() => { if (slides[current].kind === 'art' && player.uri === uri) { try { player.ctrl.play(); } catch (e) {} } }, 800);
    } else if (show && entering && userTapped && player.paused) {
      try { player.ctrl.play(); } catch (e) {}
    }
    // Keep playing on the story slide of the same song; stop anywhere else
    if (!song || uri !== player.uri || along.on) { try { player.ctrl.pause(); } catch (e) {} }
    player.wrap.classList.toggle('on', !!show);
    if (show) {
      const card = els[current].querySelector('.title-card');
      if (card) {
        player.wrap.style.left = card.offsetLeft + 'px';
        player.wrap.style.width = card.offsetWidth + 'px';
        player.wrap.style.top = (card.offsetTop + card.offsetHeight - 84) + 'px';
      }
    }
  }
  window.addEventListener('resize', () => placePlayer());

  let userTapped = false;
  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => document.addEventListener(ev, () => { userTapped = true; }, { capture: true, passive: true }));

  const next = () => go(current + 1);
  const prev = () => go(current - 1);

  // Buttons with data-go jump to a slide
  host.addEventListener('click', (e) => {
    const alongBtn = e.target.closest('[data-along="start"]');
    if (alongBtn) { startAlong(1); return; }
    const langBtn = e.target.closest('[data-lang]');
    if (langBtn) { setLang(langBtn.dataset.lang); return; }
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
