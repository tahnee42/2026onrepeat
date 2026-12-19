/* Cartoon artworks for each song, drawn as inline SVG (viewBox 0 0 340 420).
   Style: flat colours, thick dark outlines, friendly faces. */
(function () {
  const K = '#1A1A1A';
  const W = 'stroke="' + K + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
  const w4 = 'stroke="' + K + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';

  function star(x, y, r, fill) {
    const a = r * 0.3;
    return `<path d="M${x} ${y - r} L${x + a} ${y - a} L${x + r} ${y} L${x + a} ${y + a} L${x} ${y + r} L${x - a} ${y + a} L${x - r} ${y} L${x - a} ${y - a}Z" fill="${fill}" ${w4}/>`;
  }
  function dot(x, y, r, fill) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill || '#fff'}"/>`; }
  function note(x, y, fill) {
    fill = fill || K;
    return `<g><line x1="${x + 10}" y1="${y}" x2="${x + 10}" y2="${y - 34}" stroke="${fill}" stroke-width="5" stroke-linecap="round"/><path d="M${x + 10} ${y - 34} q14 4 16 16" fill="none" stroke="${fill}" stroke-width="5" stroke-linecap="round"/><ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="${fill}"/></g>`;
  }
  // Face: type = smile | closed | open | wink | shades | hearts | shiver
  function face(cx, cy, s, type) {
    s = s || 1; type = type || 'smile';
    const ex = 15 * s, er = 5.5 * s, sw = 5 * s;
    let eyes = '';
    if (type === 'closed') {
      eyes = `<path d="M${cx - ex - 7 * s} ${cy} q${7 * s} ${7 * s} ${14 * s} 0 M${cx + ex - 7 * s} ${cy} q${7 * s} ${7 * s} ${14 * s} 0" fill="none" stroke="${K}" stroke-width="${sw}" stroke-linecap="round"/>`;
    } else if (type === 'wink') {
      eyes = `<circle cx="${cx - ex}" cy="${cy}" r="${er}" fill="${K}"/><path d="M${cx + ex - 7 * s} ${cy} q${7 * s} ${-6 * s} ${14 * s} 0" fill="none" stroke="${K}" stroke-width="${sw}" stroke-linecap="round"/>`;
    } else if (type === 'shades') {
      eyes = `<rect x="${cx - ex - 15 * s}" y="${cy - 10 * s}" width="${26 * s}" height="${18 * s}" rx="${7 * s}" fill="${K}"/><rect x="${cx + ex - 11 * s}" y="${cy - 10 * s}" width="${26 * s}" height="${18 * s}" rx="${7 * s}" fill="${K}"/><line x1="${cx - 4 * s}" y1="${cy - 4 * s}" x2="${cx + 4 * s}" y2="${cy - 4 * s}" stroke="${K}" stroke-width="${4 * s}"/><path d="M${cx - ex - 9 * s} ${cy - 4 * s} l${6 * s} ${-3 * s}" stroke="#fff" stroke-width="${3 * s}" stroke-linecap="round"/>`;
    } else if (type === 'hearts') {
      const h = (x) => `<path d="M${x} ${cy + 6 * s} l${-9 * s} ${-9 * s} a${5 * s} ${5 * s} 0 0 1 ${9 * s} ${-6 * s} a${5 * s} ${5 * s} 0 0 1 ${9 * s} ${6 * s}z" fill="#FF3B6B" stroke="${K}" stroke-width="${2.5 * s}" stroke-linejoin="round"/>`;
      eyes = h(cx - ex) + h(cx + ex);
    } else if (type === 'shiver') {
      eyes = `<path d="M${cx - ex - 6 * s} ${cy - 5 * s} l${12 * s} ${5 * s} l${-12 * s} ${5 * s} M${cx + ex + 6 * s} ${cy - 5 * s} l${-12 * s} ${5 * s} l${12 * s} ${5 * s}" fill="none" stroke="${K}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
    } else {
      eyes = `<circle cx="${cx - ex}" cy="${cy}" r="${er}" fill="${K}"/><circle cx="${cx + ex}" cy="${cy}" r="${er}" fill="${K}"/>`;
    }
    let mouth;
    if (type === 'open') mouth = `<ellipse cx="${cx}" cy="${cy + 20 * s}" rx="${8 * s}" ry="${10 * s}" fill="${K}"/>`;
    else if (type === 'shiver') mouth = `<path d="M${cx - 14 * s} ${cy + 18 * s} l${7 * s} ${-5 * s} l${7 * s} ${5 * s} l${7 * s} ${-5 * s} l${7 * s} ${5 * s}" fill="none" stroke="${K}" stroke-width="${4 * s}" stroke-linecap="round" stroke-linejoin="round"/>`;
    else mouth = `<path d="M${cx - 13 * s} ${cy + 14 * s} q${13 * s} ${13 * s} ${26 * s} 0" fill="none" stroke="${K}" stroke-width="${sw}" stroke-linecap="round"/>`;
    const cheeks = `<circle cx="${cx - ex - 10 * s}" cy="${cy + 12 * s}" r="${6 * s}" fill="#FF8FC0" opacity="0.85"/><circle cx="${cx + ex + 10 * s}" cy="${cy + 12 * s}" r="${6 * s}" fill="#FF8FC0" opacity="0.85"/>`;
    return cheeks + eyes + mouth;
  }
  const svg = (label, body) => `<svg viewBox="0 0 340 420" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label}">${body}</svg>`;

  const ART = {
    intro: () => svg('A smiling cartoon vinyl record surrounded by stars and music notes', `
      ${star(46, 70, 26, '#fff')}${star(300, 52, 20, '#3A5BFF')}${star(306, 300, 22, '#FF5FA2')}
      <circle cx="170" cy="200" r="132" fill="${K}"/>
      <circle cx="170" cy="200" r="112" fill="none" stroke="#3A3A3A" stroke-width="3"/><circle cx="170" cy="200" r="92" fill="none" stroke="#3A3A3A" stroke-width="3"/><circle cx="170" cy="200" r="72" fill="none" stroke="#3A3A3A" stroke-width="3"/>
      <path d="M86 130 A110 110 0 0 1 150 94" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.8"/>
      <circle cx="170" cy="200" r="52" fill="#FF5FA2" ${W}/>${face(170, 192, 1)}
      ${note(48, 330)}${note(282, 160)}`),

    // 1 My Moon My Man: moon in a tuxedo at a grand piano, spotlight
    1: () => svg('A smiling cartoon moon in a tuxedo playing a grand piano under a spotlight', `
      <path d="M170 0 L60 380 L280 380Z" fill="#fff" opacity="0.14"/>
      ${star(50, 70, 18, '#FFD23F')}${star(292, 110, 14, '#fff')}${dot(260, 40, 4)}${dot(80, 200, 4)}${dot(300, 220, 3)}
      <path d="M110 230 L230 230 L250 320 L90 320Z" fill="${K}"/>
      <path d="M150 230 L170 280 L190 230Z" fill="#fff"/>
      <circle cx="170" cy="150" r="72" fill="#FFF6E5" ${W}/>
      <circle cx="140" cy="118" r="9" fill="#EADBB8"/><circle cx="200" cy="112" r="6" fill="#EADBB8"/>
      ${face(170, 152, 1, 'closed')}
      <path d="M170 228 L146 214 L146 242Z M170 228 L194 214 L194 242Z" fill="#FF5FA2" ${w4}/>
      <path d="M40 300 L300 300 L300 340 L60 350 Q30 340 40 300Z" fill="${K}"/>
      <path d="M48 284 L250 284 L250 302 L48 302Z" fill="#fff" ${w4}/>
      <g fill="${K}">${[64, 92, 134, 162, 190, 222].map((x) => `<rect x="${x}" y="284" width="12" height="11"/>`).join('')}</g>
      <path d="M250 300 L300 230 L306 240 L262 300Z" fill="${K}" ${w4}/>
      <line x1="70" y1="348" x2="66" y2="392" ${W}/><line x1="280" y1="342" x2="284" y2="392" ${W}/>
      ${note(286, 200, '#fff')}`),

    // 2 Could Have Been Me: glam-rock microphone in a sequin cape
    2: () => svg('A grinning cartoon microphone in a sparkly glam-rock cape, striking a pose on a stage full of stars', `
      ${star(56, 70, 22, '#FFD23F')}${star(290, 60, 18, '#fff')}${star(300, 220, 14, '#FF5FA2')}${star(40, 250, 12, '#fff')}
      <path d="M120 170 L60 330 Q170 360 280 330 L220 170Z" fill="#8B5CF6" ${W}/>
      <g fill="#fff">${[[90, 300], [120, 260], [150, 310], [190, 290], [230, 310], [250, 270], [140, 220], [210, 230]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
      <rect x="152" y="200" width="36" height="150" rx="14" fill="#2A2A2A" ${W}/>
      <circle cx="170" cy="130" r="66" fill="#D8DDE6" ${W}/>
      <path d="M118 104 h104 M108 130 h124 M118 156 h104" stroke="#AEB6C4" stroke-width="4"/>
      <rect x="128" y="104" width="84" height="70" rx="28" fill="#FFF6E5" ${w4}/>
      ${face(170, 132, 0.9, 'wink')}
      <rect x="110" y="390" width="120" height="16" rx="8" fill="${K}"/><line x1="170" y1="350" x2="170" y2="392" ${W}/>
      <path d="M100 70 l10 -30 M240 70 l-10 -30 M170 50 v-34" stroke="#FFD23F" stroke-width="7" stroke-linecap="round"/>`),

    // 3 GOLD: phone with a cape, showering gold coins
    3: () => svg('A grinning cartoon phone in a red superhero cape, with gold coins bursting out of its screen', `
      <path d="M110 150 L50 360 L200 330 Z" fill="#FF4D4D" ${W}/>
      ${[[60, 80], [270, 70], [290, 190], [40, 210], [250, 330], [110, 40], [220, 40]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="#FFD23F" ${w4}/><circle cx="${x}" cy="${y}" r="12" fill="none" stroke="#E0A800" stroke-width="4"/>`).join('')}
      ${star(160, 40, 16, '#fff')}${star(300, 120, 12, '#fff')}${star(36, 140, 12, '#fff')}
      <rect x="110" y="90" width="130" height="250" rx="26" fill="${K}"/>
      <rect x="122" y="108" width="106" height="200" rx="14" fill="#FFF6E5"/>
      <rect x="155" y="318" width="40" height="8" rx="4" fill="#444"/>
      ${face(175, 190, 1.2)}
      <path d="M120 250 L90 300 M230 250 L262 210" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="262" cy="206" r="10" fill="#FFF6E5" ${w4}/>`),

    // 4 I'll Believe in Anything: earworm in an ear
    4: () => svg('A cute green earworm wearing headphones, curled up inside a big cartoon ear and humming music notes', `
      ${dot(60, 50, 4)}${dot(290, 80, 4)}${dot(270, 360, 4)}${star(50, 340, 16, '#FF5FA2')}${star(296, 40, 14, '#FFD23F')}
      <path d="M120 70 C220 30 300 110 270 210 C255 260 210 270 205 320 C200 370 140 390 120 350 C105 320 140 300 130 270 C100 240 60 200 70 140 C78 100 95 80 120 70Z" fill="#F7C9A8" ${W}/>
      <path d="M140 120 C200 100 240 150 220 200 C205 235 170 230 165 260" fill="none" stroke="#E3A57F" stroke-width="12" stroke-linecap="round"/>
      <g>${[[150, 210], [172, 196], [196, 190], [218, 196]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#6DD47E" ${w4}/>`).join('')}
      <circle cx="236" cy="214" r="24" fill="#6DD47E" ${w4}/>${face(236, 210, 0.7, 'closed')}
      <path d="M212 200 A26 26 0 0 1 260 200" fill="none" stroke="${K}" stroke-width="5"/><rect x="206" y="198" width="10" height="16" rx="4" fill="#FF5FA2" ${w4}/><rect x="256" y="198" width="10" height="16" rx="4" fill="#FF5FA2" ${w4}/></g>
      ${note(270, 140, '#fff')}${note(70, 300, '#fff')}`),

    // 5 Reliquia: two mind-blown tickets
    5: () => svg('Two cartoon concert tickets standing side by side in a beam of stage light, jaws dropped, with stars bursting from their heads', `
      <path d="M100 0 L20 400 L320 400 L240 0Z" fill="#fff" opacity="0.18"/>
      ${[[110, -8], [235, 8]].map(([x, r], i) => `<g transform="rotate(${r} ${x} 250)">
        <path d="M${x - 58} 160 h116 v50 a14 14 0 0 0 0 28 v130 h-116 v-130 a14 14 0 0 0 0 -28z" fill="${i ? '#FFD23F' : '#FFF6E5'}" ${W}/>
        <line x1="${x - 44}" y1="224" x2="${x + 44}" y2="224" stroke="${K}" stroke-width="4" stroke-dasharray="8 8"/>
        ${face(x, 270, 1, 'open')}
        <text x="${x}" y="350" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="22" fill="${K}">LUX</text></g>`).join('')}
      ${star(100, 100, 18, '#fff')}${star(150, 70, 12, '#FFD23F')}${star(250, 90, 20, '#fff')}${star(300, 140, 12, '#FFD23F')}
      <path d="M70 130 q-10 -20 6 -30 M290 110 q14 -18 0 -34 M180 120 q10 -30 -6 -50" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`),

    // 6 OMG: disco-ball spider in a greenhouse
    6: () => svg('A tiny sparkly disco-ball spider in heart sunglasses dancing in a greenhouse full of plants, with an OMG speech bubble', `
      <path d="M30 400 V150 Q170 30 310 150 V400" fill="#fff" opacity="0.35" ${W}/>
      <path d="M170 60 V400 M30 260 H310 M90 90 V400 M250 90 V400" stroke="${K}" stroke-width="4" opacity="0.5"/>
      ${[[50, 380, -20], [290, 380, 20], [70, 330, -40], [270, 330, 40]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="46" transform="rotate(${r} ${x} ${y})" fill="#3DDC97" ${w4}/>`).join('')}
      <g stroke="${K}" stroke-width="6" stroke-linecap="round" fill="none">
        <path d="M130 250 l-40 -30 l-14 30"/><path d="M126 270 l-46 0 l-14 30"/><path d="M130 290 l-36 26 l0 30"/><path d="M140 304 l-20 40"/>
        <path d="M210 250 l40 -30 l14 30"/><path d="M214 270 l46 0 l14 30"/><path d="M210 290 l36 26 l0 30"/><path d="M200 304 l20 40"/></g>
      <circle cx="170" cy="262" r="56" fill="#D8DDE6" ${W}/>
      <path d="M118 262 H222 M126 232 H214 M126 292 H214 M170 208 V316 M140 214 V310 M200 214 V310" stroke="#AEB6C4" stroke-width="3"/>
      <rect x="142" y="226" width="16" height="16" fill="#fff"/><rect x="190" y="282" width="12" height="12" fill="#fff"/>
      ${face(170, 260, 0.95, 'hearts')}
      <path d="M210 70 h100 a18 18 0 0 1 18 18 v40 a18 18 0 0 1 -18 18 h-60 l-22 22 l2 -22 h-20 a18 18 0 0 1 -18 -18 v-40 a18 18 0 0 1 18 -18z" fill="#FFF6E5" ${W}/>
      <text x="258" y="122" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="34" fill="${K}">OMG!</text>`),

    // 7 Cryogen: frozen guitar beamed up by a UFO, city stamps
    7: () => svg('A grinning, shivering cartoon guitar frozen in an ice block, beamed up by a UFO, with six city stamps orbiting around it', `
      <path d="M140 80 L70 400 L270 400 L200 80Z" fill="#9EF0FF" opacity="0.22"/>
      <ellipse cx="170" cy="70" rx="80" ry="22" fill="#B8BCC8" ${W}/><path d="M125 62 a45 34 0 0 1 90 0" fill="#9EF0FF" ${W}/>
      ${[130, 170, 210].map((x) => `<circle cx="${x}" cy="80" r="5" fill="#FFD23F"/>`).join('')}
      <rect x="90" y="170" width="160" height="200" rx="18" fill="#BFF3FF" opacity="0.85" ${W}/>
      <path d="M110 190 l30 0 M110 205 l14 0 M226 340 l-30 0" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
      <rect x="162" y="150" width="16" height="120" fill="#8B5A2B" ${w4}/>
      <rect x="156" y="138" width="28" height="22" rx="6" fill="${K}"/>
      <path d="M170 260 C120 250 120 300 140 312 C110 330 130 370 170 362 C210 370 230 330 200 312 C220 300 220 250 170 260Z" fill="#FF4D4D" ${W}/>
      ${face(170, 306, 0.8, 'shiver')}
      ${[['MUC', 40, 160], ['VIE', 300, 180], ['ROM', 36, 260], ['MIL', 304, 280], ['KÖL', 50, 360], ['ZRH', 292, 372]].map(([t, x, y], i) => `<g><rect x="${x - 26}" y="${y - 18}" width="52" height="36" rx="4" fill="${i === 5 ? '#FFD23F' : '#FFF6E5'}" stroke="${K}" stroke-width="3" stroke-dasharray="${i === 5 ? '0' : '5 3'}"/><text x="${x}" y="${y + 6}" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="15" fill="${K}">${t}</text></g>`).join('')}`),

    // 8 Dracula: bat on a pool float
    8: () => svg('A cartoon bat in a red cape and sunglasses floating on a pool ring under a tiny beach umbrella with a disco ball, sipping a drink', `
      <path d="M0 250 Q42 232 85 250 T170 250 T255 250 T340 250 V420 H0Z" fill="#6FE3DA" ${W}/>
      <path d="M40 300 q14 -8 28 0 M240 330 q14 -8 28 0 M140 380 q14 -8 28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="170" cy="280" rx="120" ry="44" fill="#FF5FA2" ${W}/><ellipse cx="170" cy="276" rx="60" ry="18" fill="#6FE3DA" ${w4}/>
      <path d="M70 262 l20 26 M250 262 l-20 26 M120 318 l6 -20 M220 318 l-6 -20" stroke="#fff" stroke-width="14"/>
      <line x1="250" y1="80" x2="230" y2="250" ${W}/><path d="M170 100 Q250 20 330 100Z" fill="#FFD23F" ${W}/>
      <circle cx="250" cy="122" r="14" fill="#D8DDE6" ${w4}/>
      <path d="M130 220 L90 190 L100 230 L70 230 L120 260Z M210 220 L250 190 L240 230 L270 230 L220 260Z" fill="#3A3A4A" ${W}/>
      <path d="M140 200 L120 270 L220 270 L200 200Z" fill="#E11D48" ${W}/>
      <circle cx="170" cy="200" r="40" fill="#3A3A4A" ${W}/><path d="M140 172 l-6 -26 l20 16 M200 172 l6 -26 l-20 16" fill="#3A3A4A" ${W}/>
      ${face(170, 198, 0.9, 'shades')}
      <path d="M162 222 l3 7 l3 -7 M174 222 l3 7 l3 -7" fill="#fff"/>
      <path d="M90 170 L110 230 L70 230Z" fill="#FF8A3D" ${w4} transform="translate(-30 0)"/><line x1="66" y1="160" x2="80" y2="210" stroke="${K}" stroke-width="4"/>`),

    // 9 Free: flower-crowned broomstick across the moon
    9: () => svg('A cartoon broomstick wearing a flower crown swooping across a big full moon, followed by four tiny dancing witch hats and a red ribbon', `
      <circle cx="200" cy="170" r="120" fill="#FFF6E5" ${W}/>
      <circle cx="160" cy="130" r="16" fill="#EADBB8"/><circle cx="240" cy="210" r="20" fill="#EADBB8"/><circle cx="250" cy="120" r="10" fill="#EADBB8"/>
      <path d="M10 330 C90 300 150 330 220 270" fill="none" stroke="#FF4D4D" stroke-width="10" stroke-linecap="round"/>
      <line x1="60" y1="300" x2="270" y2="160" stroke="#8B5A2B" stroke-width="16" stroke-linecap="round"/>      <path d="M250 175 L320 120 L330 170 L300 200Z" fill="#E0A800" ${W}/>
      <circle cx="160" cy="232" r="34" fill="#FFD23F" ${W}/>${face(160, 228, 0.75)}
      ${[[132, 196, '#FF5FA2'], [160, 188, '#fff'], [188, 196, '#3DDC97']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="10" fill="${c}" ${w4}/><circle cx="${x}" cy="${y}" r="3" fill="#FFD23F"/>`).join('')}
      ${[[60, 380], [120, 368], [180, 384], [240, 370]].map(([x, y]) => `<path d="M${x - 22} ${y} h44 l-14 -10 l-8 -34 l-12 34 l-14 10z" fill="${K}"/><rect x="${x - 10}" y="${y - 12}" width="20" height="5" fill="#8B5CF6"/>`).join('')}
      ${star(50, 70, 18, '#FFD23F')}${star(310, 300, 14, '#fff')}${star(40, 200, 10, '#fff')}`),

    // 10 Bad Habit: treasure chest with a record jumping out
    10: () => svg('A cartoon treasure chest bursting open with a happy dusty vinyl record leaping out, shaking off cobwebs, surrounded by sparkles', `
      <path d="M70 250 L70 360 L270 360 L270 250Z" fill="#A0522D" ${W}/>
      <path d="M70 250 L80 180 L260 180 L270 250" fill="#7A3E1D" ${W} transform="rotate(-18 70 250)"/>
      <rect x="70" y="250" width="200" height="22" fill="#FFD23F" ${w4}/><rect x="155" y="270" width="30" height="36" rx="5" fill="#FFD23F" ${w4}/>
      <path d="M70 300 H270 M120 250 V360 M220 250 V360" stroke="${K}" stroke-width="3" opacity="0.4"/>
      <circle cx="190" cy="150" r="78" fill="${K}"/><circle cx="190" cy="150" r="62" fill="none" stroke="#3A3A3A" stroke-width="3"/><circle cx="190" cy="150" r="44" fill="none" stroke="#3A3A3A" stroke-width="3"/>
      <circle cx="190" cy="150" r="32" fill="#F4A261" ${w4}/>${face(190, 146, 0.65)}
      <path d="M120 100 l-30 -20 M116 120 l-36 -4 M250 90 l20 -28 M262 110 l34 -12" stroke="#B8BCC8" stroke-width="3"/>
      <path d="M96 78 q8 14 0 28 q-8 -14 0 -28" fill="none" stroke="#B8BCC8" stroke-width="3"/>
      ${[[60, 150], [290, 200], [260, 40], [110, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14" fill="#E8DCC8" opacity="0.8"/>`).join('')}
      ${star(50, 210, 16, '#FFD23F')}${star(300, 140, 18, '#fff')}${star(150, 40, 12, '#fff')}
      <path d="M100 390 h40 M200 390 h40" stroke="${K}" stroke-width="5" stroke-linecap="round" opacity="0.4"/>`),

    // 11 WHO'S THAT: giant flower rocking out on a festival stage
    11: () => svg('A giant cartoon flower in sunglasses rocking out on a festival stage while a field of little flowers cheers with question marks', `
      <path d="M40 0 L0 260 M300 0 L340 260" stroke="#fff" stroke-width="18" opacity="0.25"/>
      <rect x="40" y="250" width="260" height="40" fill="${K}"/><rect x="40" y="250" width="260" height="10" fill="#555"/>
      <line x1="170" y1="250" x2="170" y2="170" stroke="#2E9E5B" stroke-width="14" stroke-linecap="round"/>
      <path d="M170 220 q-40 -10 -50 -40 q40 0 50 30" fill="#2E9E5B" ${w4}/>
      ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="170" cy="70" rx="24" ry="40" transform="rotate(${a} 170 120)" fill="#FF5FA2" ${w4}/>`).join('')}
      <circle cx="170" cy="120" r="46" fill="#FFD23F" ${W}/>${face(170, 118, 0.95, 'shades')}
      ${[[40, 340, '#fff'], [90, 370, '#FFD23F'], [150, 350, '#FF8A3D'], [210, 372, '#fff'], [265, 345, '#FFD23F'], [310, 375, '#FF5FA2']].map(([x, y, c]) => `<line x1="${x}" y1="${y}" x2="${x}" y2="420" stroke="#2E9E5B" stroke-width="6"/><circle cx="${x}" cy="${y}" r="17" fill="${c}" ${w4}/><circle cx="${x}" cy="${y}" r="6" fill="${K}"/>`).join('')}
      <text x="60" y="318" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="30" fill="#fff" stroke="${K}" stroke-width="1.5">?</text>
      <text x="230" y="324" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="34" fill="#fff" stroke="${K}" stroke-width="1.5">?!</text>
      ${star(290, 60, 16, '#fff')}${star(50, 80, 14, '#FFD23F')}`),

    // 12 Rebel Love: dancing gramophone under a disco ball
    12: () => svg('A grinning cartoon gramophone dancing under a disco ball, with violin bows, hearts and music notes flying around', `
      <line x1="170" y1="0" x2="170" y2="40" ${w4}/><circle cx="170" cy="72" r="34" fill="#D8DDE6" ${W}/>
      <path d="M140 72 H200 M144 56 H196 M144 88 H196 M170 40 V106" stroke="#AEB6C4" stroke-width="3"/>
      <path d="M150 106 L60 220 M190 106 L280 220 M170 106 V230" stroke="#fff" stroke-width="10" opacity="0.25"/>
      <path d="M200 180 C230 120 320 120 320 190 C320 250 240 250 210 230Z" fill="#FFD23F" ${W}/>
      <ellipse cx="300" cy="188" rx="14" ry="46" fill="#E0A800" ${w4}/>
      <path d="M200 200 L170 250" stroke="${K}" stroke-width="12" stroke-linecap="round"/>
      <rect x="80" y="250" width="160" height="100" rx="14" fill="#8B5A2B" ${W}/>
      <ellipse cx="160" cy="250" rx="80" ry="16" fill="${K}"/>
      ${face(160, 295, 1)}
      <path d="M80 270 C40 250 40 200 60 180 M240 270 C280 250 290 210 270 190" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
      <path d="M100 350 l-20 40 M220 350 l24 36" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
      <line x1="30" y1="130" x2="110" y2="170" stroke="#8B5A2B" stroke-width="6" stroke-linecap="round"/>
      ${['M40 330 l-10 -10 a6 6 0 0 1 10 -8 a6 6 0 0 1 10 8z', 'M300 330 l-12 -12 a7 7 0 0 1 12 -9 a7 7 0 0 1 12 9z'].map((d) => `<path d="${d}" fill="#FF3B6B" ${w4}/>`).join('')}
      ${note(60, 120, '#fff')}${note(290, 100, '#fff')}`),

    // 13 Modern Jesus: blobs arm in arm under string lights
    13: () => svg('A little gang of colourful cartoon blobs standing arm in arm under festival string lights, singing along, with a lightbulb popping up above one of them', `
      <path d="M0 60 Q85 120 170 70 T340 60" fill="none" stroke="${K}" stroke-width="4"/>
      ${[[30, 82, '#FFD23F'], [80, 104, '#FF5FA2'], [130, 90, '#fff'], [190, 80, '#3DDC97'], [240, 74, '#FFD23F'], [300, 70, '#FF5FA2']].map(([x, y, c]) => `<rect x="${x - 6}" y="${y - 2}" width="12" height="8" fill="${K}"/><ellipse cx="${x}" cy="${y + 16}" rx="10" ry="14" fill="${c}" ${w4}/>`).join('')}
      <path d="M120 150 a32 32 0 1 1 52 25 v18 h-40 v-18 a32 32 0 0 1 -12 -25z" fill="#FFF6A0" ${W} transform="translate(-6 0)"/>
      <path d="M128 196 h40 M130 206 h36" stroke="${K}" stroke-width="5" stroke-linecap="round" transform="translate(-6 0)"/>
      <path d="M100 130 l-14 -10 M190 130 l14 -10 M146 100 v-14" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
      ${[[70, 320, '#FF5FA2', 60], [170, 300, '#3A5BFF', 70], [270, 320, '#FFD23F', 60]].map(([x, y, c, r]) => `<path d="M${x - r} 420 C${x - r} ${y - r} ${x + r} ${y - r} ${x + r} 420Z" fill="${c}" ${W}/>`).join('')}
      ${face(70, 330, 0.9, 'closed')}${face(170, 300, 1, 'open')}${face(270, 330, 0.9, 'closed')}
      <path d="M110 380 Q120 360 140 370 M200 370 Q220 360 230 380" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/>
      ${note(40, 230, '#fff')}${note(290, 220, '#fff')}`),

    // 14 Berghain: tiny orchestra in a kitchen
    14: () => svg('A surreal cartoon kitchen: a tiny orchestra with a violin, a tuba and a conductor follows an ironing board, while a baby bird sings from the toaster', `
      <rect x="0" y="280" width="340" height="140" fill="#FFF6E5" ${W}/><path d="M0 300 H340" stroke="${K}" stroke-width="4"/>
      <rect x="30" y="40" width="110" height="80" rx="8" fill="#9EF0FF" ${W}/><path d="M85 40 V120 M30 80 H140" stroke="${K}" stroke-width="4"/>
      <rect x="200" y="210" width="110" height="74" rx="18" fill="#D8DDE6" ${W}/><rect x="222" y="200" width="28" height="14" rx="3" fill="${K}"/><rect x="262" y="200" width="28" height="14" rx="3" fill="${K}"/>
      <circle cx="248" cy="186" r="22" fill="#FFD23F" ${W}/><path d="M266 184 l16 4 l-16 6z" fill="#FF8A3D" ${w4}/><circle cx="244" cy="180" r="4" fill="${K}"/>
      ${note(286, 150, '#fff')}${note(220, 130, '#fff')}
      <path d="M40 260 L190 240" stroke="#3A5BFF" stroke-width="14" stroke-linecap="round"/><path d="M80 254 L70 300 M150 246 L170 300" stroke="${K}" stroke-width="6"/>
      ${face(120, 220, 0.6)}
      <path d="M70 340 C50 320 60 290 80 300 C90 280 120 290 110 320 C130 330 120 370 90 370 C70 372 60 356 70 340Z" fill="#A0522D" ${W}/>
      <line x1="96" y1="300" x2="120" y2="250" stroke="${K}" stroke-width="5"/>
      <circle cx="200" cy="350" r="34" fill="#FFD23F" ${W}/><path d="M200 316 V280 h24" fill="none" stroke="#E0A800" stroke-width="10" stroke-linecap="round"/>
      <circle cx="280" cy="340" r="16" fill="#FF5FA2" ${w4}/><path d="M270 356 L264 400 M290 356 L296 400" stroke="${K}" stroke-width="6"/><line x1="292" y1="330" x2="322" y2="300" stroke="${K}" stroke-width="4"/>`),

    // 15 Sonic: speaker blasting neon sound waves
    15: () => svg('A big cartoon speaker with a gleeful face blasting neon sound waves while laser beams criss-cross a dark rave sky', `
      <path d="M0 40 L340 200 M340 30 L0 240 M60 0 L280 420 M280 0 L30 420" stroke-width="4" opacity="0.8" stroke="#FF3BD4"/><path d="M0 120 L340 120" stroke="#3DFFB8" stroke-width="4" opacity="0.7"/>
      ${[70, 100, 130].map((r, i) => `<path d="M${80 - i * 30} ${150 - i * 20} Q${50 - i * 30} 250 ${80 - i * 30} ${350 + i * 20}" fill="none" stroke="${['#3DFFB8', '#FF3BD4', '#FFE14D'][i]}" stroke-width="7" stroke-linecap="round"/><path d="M${260 + i * 30} ${150 - i * 20} Q${290 + i * 30} 250 ${260 + i * 30} ${350 + i * 20}" fill="none" stroke="${['#3DFFB8', '#FF3BD4', '#FFE14D'][i]}" stroke-width="7" stroke-linecap="round"/>`).join('')}
      <rect x="100" y="130" width="140" height="240" rx="18" fill="#2E2E3A" stroke="#fff" stroke-width="6"/>
      <circle cx="170" cy="190" r="34" fill="#3DFFB8" ${W}/>${face(170, 186, 0.8)}
      <circle cx="170" cy="300" r="50" fill="#1A1A1A" stroke="#FF3BD4" stroke-width="6"/><circle cx="170" cy="300" r="22" fill="#FF3BD4"/>`),

    // 16 Self Aware: hand mirror winking at its reflection
    16: () => svg('A cool cartoon hand mirror in sunglasses lounging back and winking at its own reflection, with sparkles', `
      <path d="M60 380 Q170 330 280 380 L280 400 L60 400Z" fill="#FF5FA2" ${W}/>
      <rect x="150" y="250" width="40" height="120" rx="16" fill="#FF8A3D" ${W} transform="rotate(20 170 310)"/>
      <ellipse cx="150" cy="170" rx="95" ry="115" fill="#FFD23F" ${W}/>
      <ellipse cx="150" cy="170" rx="74" ry="94" fill="#BFF3FF" ${w4}/>
      <path d="M100 110 l30 -30 M98 140 l50 -50" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
      ${face(150, 175, 1, 'wink')}
      <rect x="230" y="70" width="80" height="40" rx="12" fill="#FFF6E5" ${w4}/><text x="270" y="98" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="20" fill="${K}">chill</text>
      ${star(60, 60, 18, '#fff')}${star(290, 200, 16, '#fff')}${star(40, 290, 12, '#FFD23F')}`),

    // 17 as good a reason: two roses passing a crown under the moon
    17: () => svg('Two cartoon roses under a full moon, the big one passing a tiny golden crown to the smaller one in a spotlight', `
      <circle cx="270" cy="80" r="60" fill="#FFF6E5" ${W}/><circle cx="250" cy="66" r="10" fill="#EADBB8"/>
      <path d="M90 140 L30 420 L310 420 L250 140Z" fill="#fff" opacity="0.12"/>
      <path d="M110 420 V240 M240 420 V300" stroke="#2E9E5B" stroke-width="12" stroke-linecap="round"/>
      <path d="M110 330 q-40 -10 -50 -40 q40 0 50 30 M240 360 q40 -10 50 -36 q-40 0 -50 26" fill="#3DDC97" ${w4}/>
      <circle cx="110" cy="190" r="62" fill="#FF4D4D" ${W}/>
      <path d="M80 160 q30 -30 60 0 q-10 30 -30 30 q-20 0 -30 -30" fill="none" stroke="#C81E3A" stroke-width="5"/>
      ${face(110, 200, 1)}
      <circle cx="240" cy="270" r="44" fill="#FF8FC0" ${W}/>${face(240, 276, 0.75)}
      <path d="M150 210 Q190 190 210 220" fill="none" stroke="#2E9E5B" stroke-width="8" stroke-linecap="round"/>
      <path d="M196 210 l6 -22 l12 14 l12 -14 l6 22z" fill="#FFD23F" ${w4}/>
      ${star(50, 60, 16, '#FFD23F')}${star(170, 90, 10, '#fff')}`),

    // 18 Staying Still: heart-eyed guitar hit by a music-note arrow
    18: () => svg('A cartoon acoustic guitar with heart eyes, struck by a Cupid arrow shaped like a music note, next to a little red phone booth with fireflies', `
      <rect x="240" y="170" width="70" height="200" rx="8" fill="#E11D48" ${W}/><rect x="254" y="200" width="42" height="80" fill="#BFF3FF" ${w4}/><path d="M254 240 H296 M275 200 V280" stroke="${K}" stroke-width="4"/>
      <rect x="248" y="152" width="54" height="22" rx="4" fill="#E11D48" ${w4}/>
      <rect x="132" y="40" width="26" height="150" fill="#8B5A2B" ${w4}/><rect x="126" y="24" width="38" height="30" rx="6" fill="${K}"/>
      <path d="M145 170 C80 160 70 230 100 250 C60 280 80 360 145 360 C210 360 230 280 190 250 C220 230 210 160 145 170Z" fill="#F4A261" ${W}/>
      <circle cx="145" cy="290" r="22" fill="${K}"/>
      ${face(145, 220, 0.9, 'hearts')}
      <line x1="20" y1="320" x2="120" y2="260" stroke="${K}" stroke-width="6" stroke-linecap="round"/>
      <path d="M20 320 l-4 -18 M20 320 l-18 2" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
      ${note(130, 268, '#E11D48')}
      ${[[40, 90], [90, 60], [220, 70], [300, 110], [60, 200], [210, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#FFE14D" opacity="0.5"/><circle cx="${x}" cy="${y}" r="4" fill="#FFE14D"/>`).join('')}`),

    // 19 Questions: question mark with headphones, flowers, on-repeat sticker
    19: () => svg('A big cartoon question mark wearing headphones bopping along among blooming flowers, with an on repeat sticker', `
      <path d="M110 140 C110 60 250 50 250 130 C250 190 180 190 180 240 V260" fill="none" stroke="${K}" stroke-width="58" stroke-linecap="round"/>
      <path d="M110 140 C110 60 250 50 250 130 C250 190 180 190 180 240 V260" fill="none" stroke="#FFF6E5" stroke-width="46" stroke-linecap="round"/>
      <circle cx="180" cy="320" r="30" fill="#FFF6E5" ${W}/>
      ${face(182, 116, 0.85)}
      <path d="M130 120 A54 54 0 0 1 236 112" fill="none" stroke="${K}" stroke-width="7"/><rect x="118" y="112" width="20" height="34" rx="8" fill="#3A5BFF" ${w4}/><rect x="228" y="104" width="20" height="34" rx="8" fill="#3A5BFF" ${w4}/>
      ${[[50, 380, '#FFD23F'], [100, 400, '#fff'], [260, 390, '#FFD23F'], [310, 370, '#fff']].map(([x, y, c]) => `${[0, 72, 144, 216, 288].map((a) => `<circle cx="${x}" cy="${y - 14}" r="10" transform="rotate(${a} ${x} ${y})" fill="${c}" ${w4}/>`).join('')}<circle cx="${x}" cy="${y}" r="8" fill="#FF8A3D" ${w4}/>`).join('')}
      <g transform="rotate(-12 280 230)"><circle cx="280" cy="230" r="42" fill="#FFD23F" ${W}/><path d="M258 220 a24 24 0 0 1 42 -6 l4 -12 M302 240 a24 24 0 0 1 -42 6 l-4 12" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>
      ${note(50, 200, '#fff')}${star(60, 70, 14, '#fff')}`),

    // 20 Hit the Wall: singing car bursting through a glass-brick wall
    20: () => svg('A cheerful cartoon car with its windows down singing at the top of its lungs as it bursts through a wall of glass bricks, with a gold most played badge', `
      ${[[230, 40], [290, 80], [250, 130], [300, 170], [240, 220], [300, 260], [260, 300]].map(([x, y]) => `<rect x="${x}" y="${y}" width="56" height="32" rx="4" fill="#BFF3FF" ${w4} transform="rotate(${(x + y) % 30 - 15} ${x + 28} ${y + 16})"/>`).join('')}
      ${star(220, 160, 12, '#fff')}${star(320, 220, 10, '#fff')}
      <path d="M30 300 L40 240 Q60 200 110 196 L180 196 Q220 200 240 240 L280 250 Q300 256 300 280 L300 310 L30 310Z" fill="#FF4D4D" ${W}/>
      <path d="M70 240 Q86 210 116 208 L130 208 L130 244Z M146 208 L176 208 Q206 212 220 244 L146 244Z" fill="#BFF3FF" ${w4}/>
      <circle cx="90" cy="312" r="30" fill="${K}"/><circle cx="90" cy="312" r="12" fill="#D8DDE6"/><circle cx="240" cy="312" r="30" fill="${K}"/><circle cx="240" cy="312" r="12" fill="#D8DDE6"/>
      <circle cx="172" cy="226" r="5" fill="${K}"/><circle cx="196" cy="226" r="5" fill="${K}"/>
      <ellipse cx="268" cy="282" rx="18" ry="14" fill="${K}"/><ellipse cx="268" cy="286" rx="10" ry="6" fill="#FF8FC0"/>
      <circle cx="290" cy="264" r="8" fill="#FFF6A0" ${w4}/>
      ${note(30, 190, '#fff')}${note(80, 150, '#fff')}${note(140, 120, '#fff')}
      <g transform="rotate(-10 90 60)"><circle cx="90" cy="60" r="46" fill="#FFD23F" ${W}/><text x="90" y="56" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="15" fill="${K}">MOST</text><text x="90" y="74" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="15" fill="${K}">PLAYED</text></g>
      <path d="M0 360 H340" stroke="${K}" stroke-width="5"/><path d="M20 390 h50 M140 390 h50 M260 390 h50" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`),

    // 21 Rich: TV with crown and gold chain, jackpot of coins
    21: () => svg('A cartoon TV set wearing a tiny crown and a gold chain, with a jackpot of gold coins tumbling out of its screen', `
      <path d="M140 80 L110 40 M200 80 L230 40" stroke="${K}" stroke-width="6" stroke-linecap="round"/><circle cx="108" cy="36" r="8" fill="#FFD23F" ${w4}/><circle cx="232" cy="36" r="8" fill="#FFD23F" ${w4}/>
      <path d="M140 84 l6 -26 l14 16 l10 -20 l10 20 l14 -16 l6 26z" fill="#FFD23F" ${w4}/>
      <rect x="60" y="88" width="220" height="170" rx="22" fill="#FF8A3D" ${W}/>
      <rect x="80" y="106" width="150" height="132" rx="14" fill="#FFF6E5" ${w4}/>
      <circle cx="256" cy="130" r="9" fill="${K}"/><circle cx="256" cy="160" r="9" fill="${K}"/>
      ${face(155, 166, 1, 'shades')}
      <path d="M100 258 Q170 300 240 258" fill="none" stroke="#FFD23F" stroke-width="10" stroke-dasharray="14 6"/>
      <path d="M100 290 L80 270 M240 290 L260 270" stroke="${K}" stroke-width="6"/>
      ${[[90, 330], [140, 360], [190, 340], [240, 370], [120, 400], [210, 400], [270, 330], [60, 380]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="#FFD23F" ${w4}/><circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#E0A800" stroke-width="4"/>`).join('')}
      ${star(40, 120, 14, '#fff')}${star(310, 70, 16, '#fff')}`),

    // 22 Hush: UFO saying shhh, radio telescope catching a Wow! signal
    22: () => svg('A little cartoon UFO holding a finger to its lips among the stars, above a radio telescope catching a tiny Wow signal, with two little stars holding hands', `
      ${dot(40, 40, 3)}${dot(300, 60, 4)}${dot(80, 160, 3)}${dot(310, 200, 3)}${dot(200, 30, 3)}
      <ellipse cx="170" cy="130" rx="100" ry="28" fill="#B8BCC8" ${W}/><path d="M112 118 a58 52 0 0 1 116 0" fill="#9EF0FF" ${W}/>
      ${face(170, 92, 0.8, 'closed')}
      <rect x="165" y="92" width="10" height="34" rx="5" fill="#FFD23F" ${w4}/>
      ${[110, 150, 190, 230].map((x) => `<circle cx="${x}" cy="140" r="6" fill="#FFD23F"/>`).join('')}
      <path d="M0 420 V360 Q120 300 340 350 V420Z" fill="#2E9E5B" ${W}/>
      <path d="M200 330 L230 290" stroke="${K}" stroke-width="8"/><path d="M180 300 A60 60 0 0 0 280 250 Z" fill="#D8DDE6" ${W}/><line x1="230" y1="275" x2="250" y2="250" stroke="${K}" stroke-width="5"/>
      <path d="M262 236 q12 -12 24 0 M268 222 q18 -18 36 0" fill="none" stroke="#FFD23F" stroke-width="5" stroke-linecap="round"/>
      <text x="290" y="200" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="22" fill="#FFD23F">Wow!</text>
      ${star(70, 250, 22, '#FFD23F')}${star(120, 270, 18, '#FFD23F')}<path d="M86 256 L106 266" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`),

    // 23 The Fate of Ophelia: flower crown safely on a lily pad
    23: () => svg('A cheerful flower crown sitting safely on a big lily pad in a sparkly pond, with a showgirl feather fan, orange glitter and a little life ring floating nearby', `
      <ellipse cx="170" cy="300" rx="170" ry="110" fill="#19B8B0" ${W}/>
      <path d="M60 300 q14 -8 28 0 M250 350 q14 -8 28 0 M200 250 q14 -8 28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <path d="M170 280 L250 250 A100 60 0 1 1 210 230Z" fill="#3DDC97" ${W}/>
      <ellipse cx="160" cy="276" rx="64" ry="22" fill="none" stroke="#2E9E5B" stroke-width="10"/>
      ${[[100, 276, '#FF5FA2'], [126, 260, '#FFD23F'], [160, 256, '#fff'], [194, 260, '#FF8A3D'], [220, 276, '#FF5FA2'], [194, 294, '#FFD23F'], [160, 298, '#fff'], [126, 294, '#FF8A3D']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}" ${w4}/><circle cx="${x}" cy="${y}" r="4" fill="#FFD23F"/>`).join('')}
      ${face(160, 270, 0.6)}
      <g transform="rotate(-20 70 140)">${[-40, -20, 0, 20, 40].map((a) => `<ellipse cx="70" cy="90" rx="16" ry="50" transform="rotate(${a} 70 150)" fill="#FF8A3D" ${w4}/>`).join('')}<rect x="62" y="140" width="16" height="40" rx="6" fill="#FFD23F" ${w4}/></g>
      <circle cx="280" cy="140" r="34" fill="#fff" ${W}/><circle cx="280" cy="140" r="16" fill="#FF8A3D" ${w4}/>
      <path d="M256 116 l12 12 M304 116 l-12 12 M256 164 l12 -12 M304 164 l-12 -12" stroke="#E11D48" stroke-width="9"/>
      ${[[120, 60], [200, 90], [240, 40], [40, 220], [310, 230], [170, 160]].map(([x, y], i) => i % 2 ? star(x, y, 10, '#FFD23F') : `<circle cx="${x}" cy="${y}" r="5" fill="#FF8A3D"/>`).join('')}`),

    // 24 Chemical Light: dancing glow sticks on a grey street postcard
    24: () => svg('A vintage postcard of a grey street where a group of happy neon glow sticks dance in the dark, with glowing music notes swirling between them', `
      <rect x="14" y="20" width="312" height="380" rx="10" fill="#FFF6E5" ${W}/>
      <rect x="34" y="40" width="272" height="270" fill="#4B5060" ${w4}/>
      <rect x="250" y="50" width="44" height="52" fill="#FF5FA2" stroke="${K}" stroke-width="3" stroke-dasharray="5 3"/>
      <path d="M60 70 v80 h40 v-80z M120 90 v60 h30 v-60z M190 60 v90 h40 v-90z" fill="#3A3E4C"/>
      <rect x="34" y="250" width="272" height="60" fill="#6B7080"/><path d="M50 280 h40 M130 280 h40 M210 280 h40" stroke="#FFD23F" stroke-width="5"/>
      ${[[90, '#3DFFB8', -12], [170, '#FF3BD4', 6], [250, '#5BC0F8', -6]].map(([x, c, r]) => `<g transform="rotate(${r} ${x} 210)"><rect x="${x - 30}" y="140" width="60" height="140" rx="30" fill="${c}" opacity="0.3"/><rect x="${x - 16}" y="150" width="32" height="120" rx="16" fill="${c}" ${w4}/>${face(x, 190, 0.55)}<path d="M${x - 16} 210 l-20 -26 M${x + 16} 210 l20 -26" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>`).join('')}
      ${note(60, 110, '#3DFFB8')}${note(270, 140, '#FF3BD4')}
      <text x="170" y="350" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="24" fill="${K}">Greetings from</text>
      <text x="170" y="380" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="24" fill="#FF3BD4">Bleak St.</text>`),

    // 25 Fortnight: calendar page with a mohawk crowd-surfing
    25: () => svg('A cartoon calendar page showing the number 14, with a spiky mohawk and a studded jacket, crowd-surfing over a packed tiny club with tulips in the crowd', `
      ${[[40, 60], [130, 40], [220, 70], [300, 40], [80, 130], [280, 140]].map(([x, y], i) => i % 2 ? star(x, y, 10, '#FFD23F') : `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/>`).join('')}
      <path d="M120 130 l10 -40 l14 34 l12 -44 l12 44 l14 -34 l10 40z" fill="#3DDC97" ${W}/>
      <rect x="100" y="130" width="140" height="150" rx="12" fill="#FFF6E5" ${W} transform="rotate(-8 170 205)"/>
      <rect x="100" y="130" width="140" height="36" rx="12" fill="#E11D48" ${W} transform="rotate(-8 170 205)"/>
      <text x="168" y="246" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="64" fill="${K}" transform="rotate(-8 170 205)">14</text>
      ${face(168, 184, 0.6)}
      <path d="M90 260 L60 300 M250 240 L290 280" stroke="${K}" stroke-width="10" stroke-linecap="round"/>
      ${[[40, 340, '#FFD23F'], [100, 330, '#FF5FA2'], [160, 344, '#5BC0F8'], [220, 330, '#FFD23F'], [280, 340, '#FF5FA2'], [330, 335, '#5BC0F8']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="26" fill="${c}" ${w4}/><path d="M${x - 14} ${y - 22} l-8 -36 M${x + 14} ${y - 22} l8 -36" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`).join('')}
      ${[[70, 300], [190, 296], [300, 300]].map(([x, y]) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + 40}" stroke="#2E9E5B" stroke-width="5"/><path d="M${x - 12} ${y} q0 -26 12 -26 q12 0 12 26 l-6 -8 l-6 8 l-6 -8z" fill="#FF4D4D" ${w4}/>`).join('')}
      <rect x="0" y="380" width="340" height="40" fill="${K}"/>`),
  };

  window.ART = ART;
  window.ARTHELP = { star, note, face };
})();
