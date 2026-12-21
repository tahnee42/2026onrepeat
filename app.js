(function () {
  const songs = window.SONGS;
  const ART = window.ART;
  const { star, note } = window.ARTHELP;
  const total = songs.length;

  const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const backArrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
  const replay = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/></svg>';

  // ---- Language (English / German) ----
  const UI = {
    en: {
      eyebrow: '2026 · Best of', sub: '25 songs from my year, and why each one stuck.', start: 'Tap to start',
      listen: 'Listen to the playlist on', songOf: (n, t) => `Song ${n} of ${t}`, why: (n) => `Why it’s #${n}`,
      fact: 'Did you know?', next: 'Next slide', prev: 'Previous slide', outroTitle: 'That was my 2026.',
      outroSub: 'All 25 songs. Tap one to jump back to it.', again: 'Play it again', hint: 'Tap right for next, left for back. Hold to pause.',
      langLabel: 'Language', slide: 'slide', of: 'of', intro: 'Intro', list: 'The full list', artwork: 'artwork', whyLabel: 'why it’s here',
    },
    de: {
      eyebrow: '2026 · Best of', sub: '25 Songs aus meinem Jahr, und warum jeder einzelne hängen geblieben ist.', start: 'Tippen zum Starten',
      listen: 'Die Playlist anhören auf', songOf: (n, t) => `Song ${n} von ${t}`, why: (n) => `Darum #${n}`,
      fact: 'Wusstest du schon?', next: 'Nächste Folie', prev: 'Vorherige Folie', outroTitle: 'Das war mein 2026.',
      outroSub: 'Alle 25 Songs. Tippe einen an, um zu ihm zurückzuspringen.', again: 'Nochmal abspielen', hint: 'Rechts tippen: weiter, links: zurück. Gedrückt halten: Pause.',
      langLabel: 'Sprache', slide: 'Folie', of: 'von', intro: 'Intro', list: 'Die ganze Liste', artwork: 'Artwork', whyLabel: 'darum ist er dabei',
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
        </div>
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
          <div class="player-slot">${doodle(s.accent)}</div>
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
  // Story-style progress: one segment per song
  const progress = document.querySelector('.progress');
  progress.innerHTML = songs.map(() => '<span><i></i></span>').join('');
  const segs = Array.from(progress.querySelectorAll('i'));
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
    go(keep, { keepHash: true, still: true });
    const btn = els[keep].querySelector(`[data-lang="${l}"]`);
    if (btn) btn.focus({ preventScroll: true });
  }

  function go(i, opts) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    if (i === current) return;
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
    auto.elapsed = 0;
    drawProgress();
    prevZone.hidden = i === 0;
    if (typeof placePlayer === 'function') placePlayer();
    if (!opts || !opts.keepHash) history.replaceState(null, '', i ? '#slide-' + (i + 1) : location.pathname + location.search);
    if (opts && opts.focus) {
      const target = el.querySelector('[data-go]');
      if (target) target.focus({ preventScroll: true });
    }
  }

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
    const show = sl && sl.kind === 'art';
    // On the story slide the mini player stays visible, so you can see how far the song is
    const showWhy = sl && sl.kind === 'why' && song && 'spotify:track:' + song.spotify === player.uri;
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
    if (!song || uri !== player.uri) { try { player.ctrl.pause(); } catch (e) {} }
    player.wrap.classList.toggle('on', !!(show || showWhy));
    if (show || showWhy) {
      const card = els[current].querySelector(show ? '.title-card' : '.player-slot');
      if (card) {
        player.wrap.style.left = card.offsetLeft + 'px';
        player.wrap.style.width = card.offsetWidth + 'px';
        player.wrap.style.top = (card.offsetTop + card.offsetHeight - 84 - els[current].scrollTop) + 'px';
      }
    }
  }
  window.addEventListener('resize', () => placePlayer());
  host.addEventListener('scroll', () => placePlayer(), true);

  // ---- Auto-advance like Instagram/WhatsApp stories; press and hold to pause ----
  const DUR = { art: 5000, why: 25000 };
  const auto = { elapsed: 0, holding: false, paused: false, last: 0, holdStart: 0, suppress: false };
  function songIndex(i) { const k = slides[i]; return k.kind === 'intro' ? -1 : k.kind === 'outro' ? songs.length : Math.floor((i - 1) / 2); }
  function drawProgress() {
    const k = slides[current], si = songIndex(current);
    let frac = 0;
    if (k.kind === 'art') frac = Math.min(1, auto.elapsed / DUR.art) * DUR.art / (DUR.art + DUR.why);
    else if (k.kind === 'why') frac = (DUR.art + Math.min(DUR.why, auto.elapsed)) / (DUR.art + DUR.why);
    segs.forEach((g, n) => { g.style.width = (n < si ? 100 : n > si ? 0 : frac * 100) + '%'; });
  }
  function frame(now) {
    const dt = Math.min(100, now - (auto.last || now));
    auto.last = now;
    const k = slides[current];
    if (k && DUR[k.kind] && !auto.holding && !auto.paused && !document.hidden) {
      auto.elapsed += dt;
      if (auto.elapsed >= DUR[k.kind]) go(current + 1);
      else drawProgress();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  phone.addEventListener('pointerdown', (e) => {
    if (e.button > 0 || e.target.closest('button:not(.nav-zone), a, .player-wrap, .list')) return;
    auto.holding = true; auto.holdStart = performance.now();
    phone.classList.add('holding');
  });
  const release = () => {
    if (!auto.holding) return;
    auto.holding = false;
    phone.classList.remove('holding');
    // A long press only pauses; it should not also count as a tap
    if (performance.now() - auto.holdStart > 250) auto.suppress = true;
  };
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => phone.addEventListener(ev, release));
  phone.addEventListener('click', (e) => {
    if (auto.suppress) { auto.suppress = false; e.stopPropagation(); e.preventDefault(); }
  }, true);
  phone.addEventListener('contextmenu', (e) => { if (!e.target.closest('a')) e.preventDefault(); });

  let userTapped = false;
  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => document.addEventListener(ev, () => { userTapped = true; }, { capture: true, passive: true }));

  const next = () => go(current + 1);
  const prev = () => go(current - 1);

  // Buttons with data-go jump to a slide
  host.addEventListener('click', (e) => {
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
    else if (e.key === ' ' && !e.target.closest('button, a')) { e.preventDefault(); auto.paused = !auto.paused; phone.classList.toggle('holding', auto.paused); }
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
