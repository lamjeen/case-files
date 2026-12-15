/* Case Files — painted assets for Case A (1975) and shared sounds.
   Source: the team's shared "Case Files" Drive folder (backgrounds, portraits, evidence icons, sounds).
   Images were resized to WebP for the web. Every lookup falls back to the code-drawn art in art.js. */
(function () {
  const P = 'assets/';
  const slug = (s) => s.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase();

  // Case A portraits: name -> moods that have a painted version
  const PORTRAITS = {
    'Rosa Lin': ['Calm'],
    'Sheriff Dale Merrick': ['Calm', 'Annoyed'],
    'Det. Walt Ostrow': ['Calm'],
    'Trooper Hank Ostrow': ['Calm'],
    'Dr. Victor Sandoval': ['Calm'],
    'Paul Greer': ['Calm', 'Sharp'],
    'Adrian Vale': ['Calm', 'Nervous'],
    'Marcus Doyle': ['Nervous', 'Hostile'],
    'Leon Pratt': ['Calm'],
    'Simon Kerr': ['Hostile'],
    'Clara Moss': ['Calm', 'Guarded'],
    'Megan Hart': ['Guarded', 'Relieved'],
    'Tom Reyes': ['Calm'],
    'Jess': ['Calm'],
    'Ben Sato': ['Calm'],
    'Ice cream stand worker': ['Calm'],
    'Rita': ['Calm'],
    'Granger Heights neighbour': ['Calm'],
    'Kyle Benson': ['Calm']
  };
  const ALIAS = {
    'Sheriff Merrick': 'Sheriff Dale Merrick', 'Merrick': 'Sheriff Dale Merrick', 'Dale Merrick': 'Sheriff Dale Merrick',
    'Walt Ostrow': 'Det. Walt Ostrow', 'Hank Ostrow': 'Trooper Hank Ostrow', 'Trooper Ostrow': 'Trooper Hank Ostrow',
    'Dr. Sandoval': 'Dr. Victor Sandoval', 'Victor Sandoval': 'Dr. Victor Sandoval', 'Greer': 'Paul Greer',
    'Adrian': 'Adrian Vale', 'Doyle': 'Marcus Doyle', 'Pratt': 'Leon Pratt', 'Kerr': 'Simon Kerr', 'Clara': 'Clara Moss', 'Megan': 'Megan Hart'
  };
  // When a mood has no painting, use the closest one we have
  const NEAR = { Annoyed: ['Hostile', 'Guarded'], Hostile: ['Annoyed', 'Guarded', 'Nervous'], Guarded: ['Nervous', 'Calm'], Nervous: ['Guarded', 'Calm'], Relieved: ['Calm'], Sharp: ['Calm'], Calm: [] };

  function portrait(name, mood, caseId) {
    if (caseId !== 'a' || !name) return null;
    let n = String(name).replace(/\s*\(.*\)\s*$/, '').trim();
    n = ALIAS[n] || n;
    const moods = PORTRAITS[n];
    if (!moods) return null;
    const want = [mood || 'Calm'].concat(NEAR[mood] || [], ['Calm']);
    const m = want.find((x) => moods.includes(x)) || moods[0];
    return P + 'por/' + slug(n + ' ' + m) + '.webp';
  }

  const ICONS = {
    witness: 'icon-witness-statement', file: 'icon-case-file-folder', diary: 'icon-diary-or-notebook', receipt: 'icon-receipt',
    record: 'icon-record-or-list', cuff: 'icon-handcuff', key: 'icon-key', hair: 'icon-microscope-or-hair',
    tooth: 'icon-tooth-or-bite', disguise: 'icon-disguise', tools: 'icon-tools', quote: 'icon-quote'
  };
  /* Interface icons. The evidence icons from the Drive kit are reused where they fit; the few the kit
     does not have are drawn here in the same style (48 grid, 2px #332D1C outline, kit palette). */
  const K = { ink: '#332D1C', paper: '#E8D1A7', olive: '#9D9167', rust: '#743014' };
  const svgIcon = (body) => 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><g stroke="' + K.ink + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + body + '</g></svg>');
  const star = (() => { let s = ''; for (let i = 0; i < 12; i++) { const r = i % 2 ? 8.5 : 18, a = Math.PI / 6 * i - Math.PI / 2; s += (i ? 'L' : 'M') + (24 + r * Math.cos(a)).toFixed(1) + ' ' + (25 + r * Math.sin(a)).toFixed(1); } return s + 'Z'; })();
  const DRAWN = {
    pin: '<path d="M24 44C24 44 10 29 10 19A14 14 0 0 1 38 19C38 29 24 44 24 44Z" fill="' + K.rust + '"/><circle cx="24" cy="19" r="5" fill="' + K.paper + '"/>',
    phone: '<path d="M10 39L14 25H34L38 39Z" fill="' + K.rust + '"/><circle cx="24" cy="32" r="4.5" fill="' + K.paper + '"/><path d="M7 19Q7 11 15 11H33Q41 11 41 19V21H34V17H14V21H7Z" fill="' + K.olive + '"/>',
    scales: '<path d="M24 9V38M10 14H38M10 14L5 27M10 14L15 27M38 14L33 27M38 14L43 27" fill="none"/><path d="M4 27Q10 34 16 27Z" fill="' + K.paper + '"/><path d="M32 27Q38 34 44 27Z" fill="' + K.paper + '"/><rect x="15" y="37" width="18" height="5" rx="1" fill="' + K.olive + '"/><circle cx="24" cy="9" r="2.5" fill="' + K.rust + '"/>',
    car: '<path d="M4 33V27Q4 23 8 22L14 21L19 14H31L36 21L42 22Q44 23 44 27V33Z" fill="' + K.olive + '"/><path d="M21 17H29L32 21H18Z" fill="' + K.paper + '"/><circle cx="13" cy="34" r="4.5" fill="' + K.ink + '"/><circle cx="35" cy="34" r="4.5" fill="' + K.ink + '"/><path d="M40 25H43" stroke="' + K.paper + '"/>',
    people: '<circle cx="14" cy="15" r="5" fill="' + K.paper + '"/><path d="M5 32Q5 23 14 23Q20 23 22 27" fill="' + K.olive + '"/><circle cx="34" cy="15" r="5" fill="' + K.paper + '"/><path d="M43 32Q43 23 34 23Q28 23 26 27" fill="' + K.olive + '"/><circle cx="24" cy="20" r="6" fill="' + K.paper + '"/><path d="M12 42Q12 30 24 30Q36 30 36 42Z" fill="' + K.rust + '"/>',
    lock: '<path d="M16 22V16A8 8 0 0 1 32 16V22" fill="none"/><rect x="11" y="22" width="26" height="19" rx="3" fill="' + K.olive + '"/><circle cx="24" cy="30" r="2.5" fill="' + K.ink + '"/><path d="M24 32V36"/>',
    note: '<path d="M10 9H38V41H10Z" fill="' + K.paper + '"/><path d="M15 20H33M15 26H33M15 32H27" stroke="' + K.olive + '"/><circle cx="24" cy="10" r="3" fill="' + K.rust + '"/>',
    badge: '<path d="' + star + '" fill="' + K.olive + '"/><circle cx="24" cy="25" r="6" fill="' + K.paper + '"/>'
  };
  const UI_FILES = { witness: 'icon-witness-statement', file: 'icon-case-file-folder', diary: 'icon-diary-or-notebook', record: 'icon-record-or-list', microscope: 'icon-microscope-or-hair', key: 'icon-key', cuff: 'icon-handcuff', receipt: 'icon-receipt' };
  const ui = (name) => (UI_FILES[name] ? P + 'icon/' + UI_FILES[name] + '.svg' : DRAWN[name] ? svgIcon(DRAWN[name]) : null);
  const CARD_EXTRA = { note: 'note', phone: 'phone', car: 'car' }; // evidence card icons the kit has no file for
  const icon = (key, caseId) => (caseId !== 'a' ? null : ICONS[key] ? P + 'icon/' + ICONS[key] + '.svg' : CARD_EXTRA[key] ? ui(CARD_EXTRA[key]) : null);

  // place scenes (Case A only)
  const SCENES = { library: 'college-library', room: 'indoor-room', lot: 'parking-lot-at-night', car: 'car-interior' };
  const scene = (type, caseId) => (caseId === 'a' && SCENES[type] ? P + 'bg/' + SCENES[type] + '.webp' : null);

  // full-screen backdrops per screen
  function backdrop(screen, caseId, extra) {
    if (screen === 'title') return 'title-screen';
    if (screen === 'mode' || screen === 'team' || screen === 'cases') return 'homepage';
    if (caseId !== 'a') return null;
    if (screen === 'brief' || screen === 'dayend' || screen === 'intro' || screen === 'real') return 'sheriffs-office';
    if (screen === 'iv') return 'interview-room';
    if (screen === 'mini') return /LAB|FORENSIC|DENT|MICRO/i.test(extra || '') ? 'forensic-lab' : 'sheriffs-office';
    if (screen === 'court' || screen === 'verdict' || screen === 'plea') return 'courtroom';
    return null;
  }

  const victims = { Ellen: P + 'misc/victim-folder-ellen.svg', Nora: P + 'misc/victim-folder-nora.svg', June: P + 'misc/victim-folder-june.svg' };

  const SOUNDS = {
    pin: 'sfx-pin-drop', thud: 'sfx-soft-thud', stamp: 'sfx-stamp', flip: 'sfx-paper-flip', phone: 'sfx-phone-ring',
    key: 'sfx-key-click', gavel: 'sfx-gavel', type: 'sfx-typewriter', timer: 'sfx-timer-beep', ok: 'sfx-correct',
    enterLibrary: 'sfx-enter-library', enterRoom: 'sfx-enter-room', enterOutside: 'sfx-enter-outside', enterCar: 'sfx-enter-car'
  };
  const LOOPS = { court: 'amb-courtroom-murmur', rain: 'amb-rain-clock', library: 'amb-library', room: 'amb-room', outside: 'amb-night', car: 'amb-car' };

  /* Cold open panels (Case A), built on the painted backgrounds so the story opening
     matches the rest of the game. Returns null for anything without a painted version,
     and the engine then falls back to the code-drawn panel in art.js. */
  const bgImg = (k, cls) => '<img class="co-bg' + (cls ? ' ' + cls : '') + '" src="' + P + 'bg/' + k + '.webp" alt="" decoding="async">';
  // 1971 two-door coupe, side view, drawn facing right (long hood at the front, short fastback rear)
  const CAR = '<g class="co-car-body">' +
    '<ellipse cx="106" cy="2" rx="112" ry="7" fill="rgba(0,0,0,.55)"/>' +
    '<path d="M4 -10 L4 -24 Q6 -30 16 -31 L44 -33 Q58 -50 80 -52 L118 -52 Q130 -51 140 -34 L196 -31 Q206 -30 208 -24 L208 -10 Q207 -6 202 -6 L180 -6 A16 16 0 0 0 148 -6 L60 -6 A16 16 0 0 0 28 -6 L10 -6 Q4 -6 4 -10Z" fill="url(#coCarPaint)"/>' +
    '<path d="M16 -31 L44 -33 L140 -34 L196 -31" stroke="#e3c48c" stroke-opacity=".45" stroke-width="1.4" fill="none"/>' +
    '<path d="M54 -35 Q63 -46 80 -47.5 L96 -47.5 L96 -35Z" fill="#1c1712"/><path d="M100 -47.5 L115 -47.5 Q125 -47 133 -35 L100 -35Z" fill="#1c1712"/>' +
    '<path d="M60 -37 Q66 -44 78 -45" stroke="#f1d6a2" stroke-opacity=".25" stroke-width="2" fill="none"/>' +
    '<line x1="98" y1="-34" x2="98" y2="-8" stroke="#3b2d1f" stroke-width="1"/>' +
    '<circle cx="44" cy="-6" r="13" fill="#141210"/><circle cx="44" cy="-6" r="5.5" fill="#6d6458"/>' +
    '<circle cx="164" cy="-6" r="13" fill="#141210"/><circle cx="164" cy="-6" r="5.5" fill="#6d6458"/>' +
    '<rect x="3" y="-25" width="4" height="7" rx="1" fill="#c23b2e"/>' +
    '<ellipse cx="206" cy="-21" rx="3" ry="3.5" fill="#fff1c9"/>' +
    '</g>';
  const PANELS_A = {
    // the library at night, lamps going off one by one
    libraryNight: () => bgImg('college-library', 'co-zoom') +
      '<div class="co-lamp" style="left:8%;top:47%"></div><div class="co-lamp" style="left:80%;top:37%"></div><div class="co-lamp" style="left:51%;top:10%"></div>' +
      '<div class="co-dark co-dark-steps"></div>',
    // three back-page clippings from three towns, pinned on the valley map
    clippings: () => bgImg('halden-valley-map-1975', 'co-zoom co-dim') +
      [['MAPLE RIDGE', 'Coed missing after library closes', 'March 13, 1975'],
        ['CARROW', 'Nursing student not seen since Saturday', 'May 5, 1975'],
        ['WESTBROOK', 'Family asks for help finding daughter', 'July 4, 1975']]
        .map((c, i) => '<div class="co-clip" style="--i:' + i + '"><i class="co-pin"></i><b>' + c[0] + ' HERALD</b><span class="co-head">' + c[1] + '</span>' +
          '<span class="co-lines"></span><small>' + c[2] + ' · page ' + (9 + i * 3) + '</small></div>').join(''),
    // a tan two-door car crosses the lot and passes under the streetlight, headlights first
    carLight: () => bgImg('parking-lot-at-night', 'co-zoom') +
      '<svg class="co-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="coCarPaint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8945f"/><stop offset=".45" stop-color="#8a6a42"/><stop offset="1" stop-color="#3e2e1e"/></linearGradient>' +
      '<linearGradient id="coBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe7a6" stop-opacity=".55"/><stop offset="1" stop-color="#ffe7a6" stop-opacity="0"/></linearGradient>' +
      '<radialGradient id="coPool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd58a" stop-opacity=".35"/><stop offset="1" stop-color="#ffd58a" stop-opacity="0"/></radialGradient></defs>' +
      '<ellipse cx="330" cy="905" rx="260" ry="46" fill="url(#coPool)"/>' +
      // the car drives right to left, so it is mirrored to face left; beam and car move together
      '<g class="co-drive"><g transform="translate(0 905) scale(-2.3 2.3)">' +
      '<path d="M206 -21 L420 -60 L420 22 Z" fill="url(#coBeam)"/>' + CAR + '</g></g></svg>' +
      '<div class="co-dark" style="opacity:.18"></div>',
    // Rosa at her desk in the sheriff's office with a single file
    desk: () => '<div class="co-zoom-desk">' + bgImg('sheriffs-office') +
      '<div class="co-folder"><span>CASE 75-031</span></div></div>' +
      '<div class="co-lampglow"></div>'
  };
  // load all four paintings as soon as the opening starts, so no panel opens on a black frame
  let coldLoaded = false;
  const preloadCold = () => {
    if (coldLoaded) return;
    coldLoaded = true;
    ['college-library', 'halden-valley-map-1975', 'parking-lot-at-night', 'sheriffs-office'].forEach((k) => { const im = new Image(); im.src = P + 'bg/' + k + '.webp'; });
  };
  const coldPanel = (key, caseId) => {
    if (caseId !== 'a' || !PANELS_A[key]) return null;
    preloadCold();
    return '<div class="co-panel co-' + key + '">' + PANELS_A[key]() + '</div>';
  };

  window.ASSETS = {
    portrait, icon, scene, backdrop, victims, coldPanel, ui,
    unknown: P + 'por/unknown-person.webp',
    map75: P + 'bg/halden-valley-map-1975.webp',
    filler: (i) => P + 'por/lineup-filler-0' + i + '.webp',
    soundKeys: Object.keys(SOUNDS),
    sound: (k) => (SOUNDS[k] ? P + 'snd/' + SOUNDS[k] + '.mp3' : null),
    loop: (k) => (LOOPS[k] ? P + 'snd/' + LOOPS[k] + '.mp3' : null),
    bg: (k) => P + 'bg/' + k + '.webp'
  };
})();
