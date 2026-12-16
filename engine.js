/* Case Files — game engine.
   All story content lives in case-a.js / case-b.js (window.CASES). This file only knows the rules. */
(function () {
  'use strict';

  const CASES = window.CASES || {};
  const app = document.getElementById('app');
  const modalEl = document.getElementById('modal');
  const toastsEl = document.getElementById('toasts');
  const SAVE_KEY = 'casefiles-save-v1';
  const BEST_KEY = 'casefiles-best-v1';
  const VOTE_KEY = 'casefiles-votes-v1';
  const SETTINGS_KEY = 'casefiles-settings-v1';

  const REL = {
    H: { n: 'High', v: 25, cls: 'rel-h' },
    M: { n: 'Medium', v: 15, cls: 'rel-m' },
    L: { n: 'Low', v: 8, cls: 'rel-l' },
    C: { n: 'Context', v: 5, cls: 'rel-c' },
    R: { n: 'Red herring', v: 5, cls: 'rel-l' },
    X: { n: 'Illegal', v: 0, cls: 'rel-l' }
  };
  const DROP = { H: 'M', M: 'L', L: 'L', C: 'C', R: 'R', X: 'X' };
  const ROLES = {
    lead: { n: 'Lead Detective', icon: '🕵️', ui: 'badge', power: 'Visits places, makes the accusation' },
    forensic: { n: 'Forensic Scientist', icon: '🔬', ui: 'microscope', power: 'Runs every lab test' },
    records: { n: 'Records Analyst', icon: '🗂️', ui: 'record', power: 'Records and phone calls' },
    interviewer: { n: 'Interviewer', icon: '🗨️', ui: 'witness', power: 'Every interview and the lineup' },
    deputy: { n: 'Deputy', icon: '🚓', ui: 'car', power: 'Out-of-town places' }
  };
  const PIN_COLORS = ['#B23A3A', '#E3B341', '#4C8C5A', '#3B6EA8', '#8A4FB0', '#D9733B', '#2B9A9A', '#C2477E', '#6B8E23', '#7A5C3E'];
  const ICONS = {
    witness: '💬', file: '📁', diary: '📔', receipt: '🧾', record: '📋', cuff: '⛓️', key: '🔑', hair: '🔬',
    tooth: '🦷', disguise: '🥸', tools: '🧰', quote: '❝', dna: '🧬', freezer: '🧊', tree: '🌳', note: '📝',
    phone: '📞', car: '🚗', map: '🗺️', default: '📄'
  };

  let S = null; // game state (saved)
  let C = null; // current case data
  let UI = { sel: null, nbTab: 'timeline', court: null, mini: null, hold: false };

  /* ---------- helpers ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const q = (s) => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function seededShuffle(arr, seed) {
    const a = arr.slice();
    let h = 0;
    for (const ch of String(seed)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    for (let i = a.length - 1; i > 0; i--) {
      h = (h * 1103515245 + 12345) >>> 0;
      const j = h % (i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const store = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full or blocked */ } };

  function save() {
    if (!S) return;
    store(SAVE_KEY, S);
  }

  function toast(msg, kind) {
    const t = document.createElement('div');
    t.className = 'toast ' + (kind || '');
    t.innerHTML = msg;
    toastsEl.appendChild(t);
    setTimeout(() => t.classList.add('out'), 2600);
    setTimeout(() => t.remove(), 3100);
  }

  function modal(html, opts) {
    modalEl.innerHTML = '<div class="modal-box paper">' + html + '</div>';
    modalEl.classList.remove('hidden');
    if (!(opts && opts.sticky)) modalEl.onclick = (e) => { if (e.target === modalEl) closeModal(); };
    else modalEl.onclick = null;
  }
  function closeModal() { modalEl.classList.add('hidden'); modalEl.innerHTML = ''; }

  /* interface icon from the Drive icon kit (assets.js); falls back to the emoji when there is none */
  function ico(name, fallback) {
    const src = window.ASSETS && window.ASSETS.ui && !(C && C.id !== 'a') ? window.ASSETS.ui(name) : null;
    return src ? '<img class="ui-ico" src="' + src + '" alt="" aria-hidden="true">' : (fallback || '');
  }
  const roleIco = (r) => ico(ROLES[r].ui, ROLES[r].icon);

  /* ---------- sound (tiny WebAudio blips, no files needed) ---------- */
  let actx = null;
  /* ---------- sound: effects + ambience loops from assets/snd ----------
     Web Audio, not <audio>, because iPhones ignore the volume of <audio> elements. */
  const VOL_DEF = { vol: 80, fx: 100, amb: 70 };
  const soundOn = () => load(SETTINGS_KEY, {}).sound !== false;
  const volOf = (k) => { const v = Number(load(SETTINGS_KEY, {})[k]); return Number.isFinite(v) ? clamp(v, 0, 100) : VOL_DEF[k]; };
  const AUD = { ctx: null, buf: {}, live: {}, loop: null, loopKey: null };
  const FX_GAIN = { type: 0.8, flip: 0.85, phone: 0.9 };
  const FX_VARY = { flip: 0.07, pin: 0.05, thud: 0.04, enterLibrary: 0.03, enterRoom: 0.03, enterOutside: 0.03 }; // small pitch change, so repeats sound natural
  const LOOP_PAD = 0.5, LOOP_LEN = 24; // each loop file has 0.5 s of wrap-around audio on both ends
  function applyVolume() {
    if (!AUD.ctx) return;
    const curve = (k) => Math.pow(volOf(k) / 100, 1.6), t = AUD.ctx.currentTime; // ears hear loudness on a curve
    AUD.master.gain.setTargetAtTime(soundOn() ? curve('vol') * 1.4 : 0, t, 0.03);
    AUD.fx.gain.setTargetAtTime(curve('fx'), t, 0.03);
    AUD.amb.gain.setTargetAtTime(curve('amb') * 1.6, t, 0.03);
  }
  // browsers only allow sound after the player has touched the page
  function unlockAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!AUD.ctx) {
      const c = AUD.ctx = new AC();
      const lim = c.createDynamicsCompressor(); lim.threshold.value = -4; lim.ratio.value = 12; lim.attack.value = 0.002; lim.release.value = 0.12;
      AUD.master = c.createGain(); AUD.fx = c.createGain(); AUD.amb = c.createGain();
      AUD.master.gain.value = 0;
      AUD.fx.connect(AUD.master); AUD.amb.connect(AUD.master); AUD.master.connect(lim); lim.connect(c.destination);
      applyVolume();
      if (window.ASSETS) window.ASSETS.soundKeys.forEach((k) => loadBuf(window.ASSETS.sound(k)));
    }
    if (AUD.ctx.state !== 'running' && !document.hidden) AUD.ctx.resume().catch(() => {});
    if (S) ambience(ambienceFor());
  }
  ['pointerdown', 'pointerup', 'click', 'keydown'].forEach((e) => document.addEventListener(e, () => { if (!AUD.ctx || AUD.ctx.state !== 'running') unlockAudio(); }, { capture: true }));
  document.addEventListener('visibilitychange', () => { if (AUD.ctx) (document.hidden ? AUD.ctx.suspend() : AUD.ctx.resume()).catch(() => {}); });
  function loadBuf(src) {
    if (!AUD.buf[src]) {
      AUD.buf[src] = fetch(src).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((b) => AUD.ctx.decodeAudioData(b));
      AUD.buf[src].catch(() => { delete AUD.buf[src]; });
    }
    return AUD.buf[src];
  }
  function stopSfx(kind, fade) {
    const n = AUD.live[kind];
    if (!n) return;
    const t = AUD.ctx.currentTime, f = fade || 0.04;
    n.g.gain.setTargetAtTime(0, t, f / 3); try { n.s.stop(t + f * 2); } catch (e) { /* already ended */ }
    delete AUD.live[kind];
  }
  function sfx(kind) {
    const src = window.ASSETS && window.ASSETS.sound(kind);
    if (!src || !AUD.ctx || !soundOn()) return;
    const asked = Date.now();
    loadBuf(src).then((b) => {
      if (Date.now() - asked > 900) return; // too late to still belong to what is on screen
      stopSfx(kind);
      const s = AUD.ctx.createBufferSource(), g = AUD.ctx.createGain(), v = FX_VARY[kind] || 0;
      s.buffer = b; s.playbackRate.value = 1 + (Math.random() * 2 - 1) * v; g.gain.value = FX_GAIN[kind] || 1;
      s.connect(g); g.connect(AUD.fx); s.start();
      const n = AUD.live[kind] = { s, g };
      s.onended = () => { if (AUD.live[kind] === n) delete AUD.live[kind]; };
    }).catch(() => {});
  }
  function ambience(key) {
    const src = key && window.ASSETS ? window.ASSETS.loop(key) : null;
    if (!src || !AUD.ctx || !soundOn()) key = null;
    if (AUD.loopKey === key) return;
    if (AUD.loop) { const o = AUD.loop, t = AUD.ctx.currentTime; o.g.gain.setTargetAtTime(0, t, 0.25); o.s.stop(t + 1.5); }
    AUD.loop = null; AUD.loopKey = key;
    if (!key) return;
    loadBuf(src).then((b) => {
      if (AUD.loopKey !== key || AUD.loop) return;
      const s = AUD.ctx.createBufferSource(), g = AUD.ctx.createGain();
      s.buffer = b; s.loop = true; s.loopStart = LOOP_PAD; s.loopEnd = LOOP_PAD + LOOP_LEN;
      g.gain.value = 0; g.gain.setTargetAtTime(1, AUD.ctx.currentTime, 0.6);
      s.connect(g); g.connect(AUD.amb); s.start(0, LOOP_PAD);
      AUD.loop = { s, g };
    }).catch(() => { if (AUD.loopKey === key) AUD.loopKey = null; });
  }
  // what kind of place the player is standing in: library, room, outside or car
  const placeKind = () => { const p = C && C.places[S.sp.p]; return { library: 'library', archive: 'library', room: 'room', lot: 'outside', car: 'car' }[(p && p.scene) || 'room']; };
  function ambienceFor() {
    const s = S.screen;
    if (s === 'title') return 'rain';
    if (s === 'court' || s === 'plea' || s === 'verdict') return 'court';
    if (s === 'iv') return 'room';
    if (s === 'place') return placeKind();
    return null;
  }
  function soundPanel() {
    const on = soundOn();
    const row = (k, n) => '<label class="snd-row"><span>' + n + '</span><output>' + volOf(k) + '%</output><input type="range" min="0" max="100" step="5" value="' + volOf(k) + '"' + (on ? '' : ' disabled') + ' oninput="G.setVol(' + q(k) + ', this)" onchange="G.testVol(' + q(k) + ')"></label>';
    return '<div class="snd-panel"><button class="btn block" onclick="G.toggleSound()">Sound: ' + (on ? 'on' : 'off') + '</button>' + row('vol', 'Volume') + row('fx', 'Sound effects') + row('amb', 'Background sound') + '</div>';
  }

  /* ---------- state queries ---------- */
  const has = (id) => S.cards.includes(id);
  const proven = (id) => S.deds.includes(id);
  const flag = (k) => !!S.flags[k];
  const card = (id) => C.cards[id] || { t: id, x: '', r: 'C' };
  const relOf = (id) => S.relOver[id] || card(id).r;
  const apMax = () => (S.mode === 'team' ? Math.max(4, S.players.length + 1) : C.ap);

  function meets(cond) {
    if (!cond) return true;
    if (Array.isArray(cond)) return cond.every(meets);
    if (typeof cond === 'object' && cond.any) return cond.any.some(meets);
    if (typeof cond === 'function') return cond(api());
    if (cond.startsWith('f:')) return flag(cond.slice(2));
    if (cond.startsWith('!f:')) return !flag(cond.slice(3));
    if (/^D\d+$/.test(cond)) return proven(cond);
    return has(cond);
  }

  function roleOf(a) {
    if (a.role) return a.role;
    return { place: 'lead', interview: 'interviewer', record: 'records', lab: 'forensic', mini: 'forensic', custom: 'lead' }[a.type] || 'lead';
  }
  function playerFor(role) {
    if (S.mode !== 'team') return -1;
    let idx = S.players.findIndex((p) => p.roles.includes(role));
    if (idx < 0 && role === 'deputy') idx = S.players.findIndex((p) => p.roles.includes('lead'));
    return idx < 0 ? 0 : idx;
  }
  function actionRole(a) {
    let r = roleOf(a);
    if (S.mode === 'team' && a.out && S.players.some((p) => p.roles.includes('deputy'))) r = 'deputy';
    return r;
  }

  /* ---------- api passed to case hooks ---------- */
  function api() {
    return {
      S, C, has, proven, flag, relOf,
      setFlag: (k, v) => { S.flags[k] = v === undefined ? true : v; },
      addCard, prove, toast, modal, closeModal, go, sfx,
      spendAP: (n) => { S.ap = Math.max(0, S.ap - n); },
      integrity: (d) => { S.intAdj += d; },
      endWith: (e, extra) => finishCase(Object.assign({ ending: e }, extra || {})),
      finish: (res) => finishCase(res)
    };
  }

  /* ---------- cards & deductions ---------- */
  function addCard(id, quiet) {
    if (!C.cards[id]) { console.warn('Unknown card', id); return false; }
    if (has(id)) return false;
    S.cards.push(id);
    S.todayCards.push(id);
    S.newCards.push(id);
    if (S.mode === 'team' && S.actor >= 0) {
      S.cardBy[id] = S.actor;
      S.facedown[id] = S.actor;
      S.pendingReveal.push(id);
    }
    if (!quiet) toast('<b>New evidence:</b> ' + esc(card(id).t), 'ev');
    sfx('flip');
    checkAuto();
    return true;
  }

  function prove(did, quiet) {
    if (proven(did)) return false;
    const d = C.deds.find((x) => x.id === did);
    if (!d) return false;
    S.deds.push(did);
    S.todayDeds.push(did);
    S.pins[did] = PIN_COLORS[(S.deds.length + S.cleared.length - 1) % PIN_COLORS.length];
    if (!quiet) {
      toast('<b>Deduction ' + esc(did) + ':</b> ' + esc(d.name) + (d.forWhat ? '<br><small>' + esc(d.forWhat) + '</small>' : ''), 'ded');
      sfx('pin');
    }
    if (d.onProve) d.onProve(api());
    checkAuto();
    return true;
  }

  function clearSuspect(sid, quiet) {
    if (S.cleared.includes(sid)) return false;
    S.cleared.push(sid);
    S.pins['clear:' + sid] = PIN_COLORS[(S.deds.length + S.cleared.length - 1) % PIN_COLORS.length];
    const s = C.suspects.find((x) => x.id === sid);
    if (!quiet) { toast('<b>Cleared:</b> ' + esc(s.clearMsg || s.name + ' is cleared.'), 'ded'); sfx('pin'); }
    checkAuto();
    return true;
  }

  function checkAuto() {
    let changed = true, guard = 0;
    while (changed && guard++ < 10) {
      changed = false;
      for (const d of C.deds) {
        if (!proven(d.id) && d.auto && d.auto(api())) { prove(d.id); changed = true; }
      }
    }
  }

  function pinsFor(id) {
    const out = [];
    for (const did of S.deds) {
      const link = S.links.find((l) => l.ded === did);
      if (link && (link.a === id || link.b === id)) out.push(S.pins[did]);
    }
    for (const sid of S.cleared) {
      const s = C.suspects.find((x) => x.id === sid);
      if (s && (s.sus === id || s.alibi === id)) out.push(S.pins['clear:' + sid]);
    }
    return out;
  }

  function readyPairs() {
    const out = [];
    for (const d of C.deds) {
      if (proven(d.id) || !d.pairs) continue;
      for (const [a, b] of d.pairs) if (has(a) && has(b) && !S.facedown[a] && !S.facedown[b]) { out.push({ a, b, ded: d.id }); break; }
    }
    for (const s of C.suspects) {
      if (s.culprit || S.cleared.includes(s.id) || !s.sus || !s.alibi) continue;
      if (has(s.sus) && has(s.alibi) && !S.facedown[s.sus] && !S.facedown[s.alibi]) out.push({ a: s.sus, b: s.alibi, clear: s.id });
    }
    return out;
  }

  function tryConnect(a, b) {
    for (const d of C.deds) {
      if (!d.pairs) continue;
      if (d.pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) {
        if (proven(d.id)) { toast('Already proven: ' + esc(d.name)); return; }
        S.links.push({ a, b, ded: d.id });
        UI.link = { a, b, ok: true, color: null };
        prove(d.id);
        UI.link.color = S.pins[d.id];
        save(); render();
        return;
      }
    }
    for (const s of C.suspects) {
      if (!s.sus || !s.alibi) continue;
      const pairs = Array.isArray(s.sus) ? s.sus.map((x) => [x, s.alibi]) : [[s.sus, s.alibi]];
      if (pairs.some(([x, y]) => (x === a && y === b) || (x === b && y === a))) {
        if (S.cleared.includes(s.id)) { toast(esc(s.name) + ' is already cleared.'); return; }
        UI.link = { a, b, ok: true };
        clearSuspect(s.id);
        UI.link.color = S.pins['clear:' + s.id];
        UI.justCleared = s.id;
        save(); render();
        return;
      }
    }
    S.wrongLinks++;
    UI.link = { a, b, ok: false };
    sfx('thud');
    toast('No clear connection between these two.', 'warn');
    save(); render();
  }

  function suspectStatus(s) {
    if (S.cleared.includes(s.id)) return { k: 'cleared', n: 'Cleared' };
    const sus = Array.isArray(s.sus) ? s.sus : [s.sus];
    if (s.alibi && has(s.alibi)) return { k: 'alibi', n: 'Alibi found' };
    if (sus.some((x) => x && has(x))) return { k: 'sus', n: 'Under suspicion' };
    return { k: 'none', n: 'No evidence' };
  }

  /* ---------- navigation ---------- */
  function go(screen, params) {
    S.screen = screen;
    S.sp = params || {};
    UI.sel = null;
    save();
    render();
    window.scrollTo(0, 0);
  }

  function newGame(mode) {
    S = {
      v: 1, mode, players: [], caseId: null, day: 0, ap: 0,
      cards: [], newCards: [], todayCards: [], deds: [], todayDeds: [], cleared: [], links: [], pins: {},
      done: {}, visited: {}, spots: {}, asked: {}, moods: {}, flags: {}, relOver: {},
      wrongLinks: 0, hints: 0, miniFails: 0, intAdj: 0, facedown: {}, cardBy: {}, pendingReveal: [], actor: -1,
      snaps: {}, screen: 'title', sp: {}, result: null
    };
  }

  function startCase(id) {
    if (!CASES[id] || CASES[id].comingSoon) { toast('This case is still being written. Coming soon.'); return; }
    const keepMode = S.mode, keepPlayers = S.players;
    newGame(keepMode);
    S.players = keepPlayers;
    S.caseId = id;
    C = CASES[id];
    go('intro', { panel: 0 });
  }

  function snapshot() {
    const copy = JSON.parse(JSON.stringify(S));
    delete copy.snaps;
    S.snaps[S.day] = JSON.stringify(copy);
  }

  function startDay(n) {
    S.day = n;
    S.ap = apMax();
    S.todayCards = [];
    S.todayDeds = [];
    S.done = Object.fromEntries(Object.entries(S.done).filter(([k]) => !k.startsWith('pressure')));
    snapshot();
    const info = C.dayInfo[n] || {};
    (info.auto || []).forEach((id) => addCard(id, true));
    S.forcedEnding = null;
    UI.dayCard = n;
    UI.typed = null;
    if (C.onDayStart) {
      const r = C.onDayStart(api(), n);
      if (r && r.ending) S.forcedEnding = r.ending;
    }
    go('brief');
  }

  function retryFrom(day) {
    const days = Object.keys(S.snaps).map(Number).filter((d) => d <= day).sort((a, b) => b - a);
    const d = days[0] || Math.min(...Object.keys(S.snaps).map(Number));
    const snaps = S.snaps;
    const restored = JSON.parse(snaps[d]);
    restored.snaps = {};
    restored.desk = S.desk; // keep the player's own board layout when a day is replayed
    Object.keys(snaps).forEach((k) => { if (Number(k) < d) restored.snaps[k] = snaps[k]; });
    S = restored;
    C = CASES[S.caseId];
    toast('Back to the morning of Day ' + d + '.');
    startDay(d);
  }

  /* ---------- actions ---------- */
  function actionState(a) {
    if (a.day > S.day) return { hidden: true };
    if (a.onlyDays && !a.onlyDays.includes(S.day)) {
      if (S.done[a.k]) return { done: true, gone: true };
      return { hidden: true };
    }
    if (a.hideIf && meets(a.hideIf)) return { hidden: true };
    const done = !!S.done[a.k];
    const revisit = done && (a.type === 'place' || a.type === 'interview');
    if (done && !revisit && !a.repeat) return { done: true };
    if (!meets(a.needs)) return { locked: true, why: a.why || 'Not available yet.' };
    const cost = revisit ? 0 : a.cost;
    if (cost > S.ap) return { noAP: true, cost };
    return { ok: true, cost, revisit, isNew: a.day === S.day && !done };
  }

  function doAction(k) {
    const a = C.actions.find((x) => x.k === k);
    const st = actionState(a);
    if (st.locked) { toast(ico('lock', '🔒') + ' ' + esc(st.why), 'warn'); return; }
    if (st.noAP) { toast('Not enough action points today.', 'warn'); return; }
    if (st.done && !st.ok) return;
    if (S.mode === 'team' && !st.revisit) {
      const pi = playerFor(actionRole(a));
      const p = S.players[pi];
      modal('<div class="handoff">' +
        '<div class="handoff-stamp">For ' + esc(p.name) + ' only</div>' +
        '<p class="handoff-role">' + roleIco(actionRole(a)) + ' ' + esc(ROLES[actionRole(a)].n) + '</p>' +
        '<p class="handoff-say">Pass the phone to <b>' + esc(p.name) + '</b>. Only they play this scene.</p>' +
        '<p class="handoff-act">' + esc(a.label) + (st.cost ? ' · ' + st.cost + ' AP' : '') + '</p>' +
        '<div class="row"><button class="btn" onclick="G.closeModal()">Cancel</button><button class="btn primary" onclick="G.runAction(' + q(k) + ',' + pi + ')">I\'m ' + esc(p.name) + '</button></div></div>', { sticky: true });
      return;
    }
    runAction(k, -1);
  }

  function runAction(k, pi) {
    closeModal();
    const a = C.actions.find((x) => x.k === k);
    const st = actionState(a);
    if (!st.ok) return;
    S.actor = S.mode === 'team' ? (pi >= 0 ? pi : playerFor(actionRole(a))) : -1;
    if (st.cost) S.ap -= st.cost;
    if (!st.revisit) S.done[k] = true;
    const ap = api();
    if (a.icon === '📞' || a.icon === 'phone') sfx('phone');
    if (a.before) a.before.forEach((id) => addCard(id));
    if (a.type === 'place') { S.visited[a.place] = true; go('place', { p: a.place, a: k }); }
    else if (a.type === 'interview') { go('iv', { iv: a.iv, a: k }); }
    else if (a.type === 'record') {
      const got = (a.gives || []).filter((id) => addCard(id));
      if (a.run) a.run(ap);
      if (a.mini) { go('mini', { m: a.mini, a: k }); return; }
      showResult(a, got);
    } else if (a.type === 'lab' || a.type === 'mini') {
      go('mini', { m: a.mini, a: k });
    } else if (a.type === 'custom') {
      a.run(ap);
      if (S.screen === 'map') { save(); render(); }
    }
  }

  function showResult(a, got) {
    const body = got.length
      ? got.map((id) => cardHTML(id, { open: true })).join('')
      : '<p class="muted">' + esc(a.empty || 'Nothing new here.') + '</p>';
    if (S.mode === 'team') { leaveAction(); return; }
    modal('<h3>' + esc(a.label) + '</h3>' + (a.resultText ? '<p>' + esc(a.resultText) + '</p>' : '') + body +
      '<button class="btn primary block" onclick="G.closeModal()">Add to the Board</button>');
    save(); render();
  }

  function leaveAction() {
    if (S.mode === 'team' && S.pendingReveal.length) { go('eyes', { p: S.actor }); return; }
    S.actor = -1;
    if (S.ap <= 0 && S.screen !== 'dayend') { go('map'); toast('No action points left. End the day when ready.'); return; }
    go('map');
  }

  /* ---------- rendering: shared parts ---------- */
  function relTag(r, show) {
    if (!show) return '<span class="rel rel-hidden">?</span>';
    const R = REL[r] || REL.C;
    return '<span class="rel ' + R.cls + '">' + R.n + '</span>';
  }
  function iconFor(id) {
    const src = window.ASSETS && window.ASSETS.icon(card(id).icon, C ? C.id : null);
    if (src) return '<img class="ico-img" src="' + src + '" alt="" aria-hidden="true">';
    return ICONS[card(id).icon] || ICONS.default;
  }

  function cardHTML(id, o) {
    o = o || {};
    const c = card(id);
    const pins = pinsFor(id).map((col) => '<i class="pin" style="background:' + col + '"></i>').join('');
    const fd = S.facedown[id] != null && S.facedown[id] !== false;
    if (fd && !o.reveal) {
      const p = S.players[S.facedown[id]];
      return '<div class="ecard back"><div class="ecard-ico">🂠</div><div class="ecard-t">Face down</div><div class="ecard-x">Waiting for ' + esc(p ? p.name : 'a teammate') + ' to brief the team</div></div>';
    }
    const cls = ['ecard', o.sel ? 'sel' : '', o.hint ? 'hint' : '', o.open ? 'open' : '', o.click ? 'tap' : '', c.r === 'R' ? 'herring' : ''].join(' ');
    return '<div class="' + cls + '" data-card="' + esc(id) + '"' + (o.click ? ' onclick="' + o.click + '"' : '') + '>' +
      '<div class="ecard-top"><span class="ecard-ico">' + iconFor(id) + '</span><span class="ecard-id">' + esc(id) + '</span>' + relTag(o.relShow || relOf(id), !!o.showRel) + '</div>' +
      '<div class="ecard-t">' + esc(c.t) + '</div>' +
      (o.open ? '<div class="ecard-x">' + esc(c.x) + '</div>' : '') +
      (pins ? '<div class="pins">' + pins + '</div>' : '') + '</div>';
  }

  function topBar() {
    const prev = UI.lastAp == null ? S.ap : UI.lastAp;
    const dots = Array.from({ length: apMax() }, (_, i) => '<i class="dot ' + (i < S.ap ? 'on' : '') + (i >= S.ap && i < prev ? ' spend' : '') + (S.ap === 1 && i === 0 ? ' last' : '') + '"></i>').join('');
    const nb = S.newCards.length;
    return '<header class="topbar">' +
      '<div class="tb-row"><button class="icon-btn" onclick="G.go(\'map\')" aria-label="Back to map">‹</button>' +
      '<div class="tb-day">Day ' + S.day + ' / ' + C.days + '</div>' +
      '<div class="tb-ap" aria-label="' + S.ap + ' action points left">' + dots + '<span>' + S.ap + ' AP</span></div>' +
      '<button class="icon-btn" onclick="G.menu()" aria-label="Menu">≡</button></div>' +
      '<nav class="tb-tabs">' +
      '<button class="' + (S.screen === 'evidence' ? 'act' : '') + '" onclick="G.go(\'evidence\')">Evidence</button>' +
      '<button class="' + (S.screen === 'board' ? 'act' : '') + '" onclick="G.go(\'board\')">Board' + (nb ? '<b class="badge">' + nb + '</b>' : '') + (readyPairs().length ? '<b class="badge yel">!</b>' : '') + '</button>' +
      '<button class="' + (S.screen === 'notebook' ? 'act' : '') + '" onclick="G.go(\'notebook\')">Notebook</button>' +
      '<button class="' + (S.screen === 'map' ? 'act' : '') + '" onclick="G.go(\'map\')">Map</button>' +
      '</nav></header>';
  }

  function portrait(name, o) {
    o = o || {};
    const initials = name.split(/\s+/).filter((w) => /^[A-Z]/.test(w) && !/^(Dr\.|Det\.|DA|Sheriff|Trooper|Mr\.|Mrs\.)$/.test(w)).map((w) => w[0]).slice(0, 2).join('') || '?';
    let h = 0; for (const ch of name) h = (h * 17 + ch.charCodeAt(0)) % 360;
    const img = window.ASSETS && window.ASSETS.portrait(name, o.mood || 'Calm', C ? C.id : null);
    if (img) return '<div class="portrait imgp ' + (o.big ? 'big' : '') + '" title="' + esc(name) + '"><img src="' + img + '" alt="' + esc(name) + '" loading="lazy" decoding="async"></div>';
    if (window.ART) return '<div class="portrait svgp ' + (o.big ? 'big' : '') + '" style="--hue:' + h + '" title="' + esc(name) + '">' + window.ART.face(name, o.mood || 'Calm', C ? C.id : 'a') + '</div>';
    return '<div class="portrait ' + (o.big ? 'big' : '') + '" style="--hue:' + h + '"><span>' + esc(initials) + '</span></div>';
  }

  function speech(who, text) {
    return '<div class="speech"><div class="speech-name">' + esc(who) + '</div><div class="speech-text">' + esc(text) + '</div></div>';
  }

  /* ---------- screens ---------- */
  const screens = {};

  screens.title = () => {
    const sv = load(SAVE_KEY, null);
    const hasSave = !!sv && sv.caseId && sv.screen !== 'title' && CASES[sv.caseId] && !CASES[sv.caseId].comingSoon;
    return '<main class="title-screen">' +
      '<div class="shelves"></div><div class="rainfx" aria-hidden="true"></div><div class="lampfx" aria-hidden="true"></div>' +
      '<div class="title-inner">' +
      '<div class="kicker">Halden Valley<br>Investigations Archive</div>' +
      '<h1 class="logo stamp-in">CASE FILES</h1>' +
      '<div class="stack">' +
      '<button class="btn primary big" onclick="G.go(\'mode\')">Open Archive</button>' +
      (hasSave ? '<button class="btn big" onclick="G.continueGame()">Continue</button>' : '') +
      '<button class="btn big" onclick="G.settings()">Settings</button>' +
      '</div>' +
      '<p class="content-note">Content note: no graphic content. Two cases inspired by real investigations. All names, places and characters are fictional. <a href="credits.html">Credits</a></p>' +
      '</div></main>';
  };

  // painted portraits of our own characters stand in for emoji on the menu cards
  const castArt = (names, cls) => {
    const imgs = window.ASSETS ? names.map((n) => window.ASSETS.portrait(n, 'Calm', 'a')).filter(Boolean) : [];
    return imgs.length ? '<div class="cast ' + (cls || '') + '">' + imgs.map((src, i) => '<img src="' + src + '" alt="" style="--i:' + i + '">').join('') + '</div>' : '';
  };

  screens.mode = () => '<main class="page menu-page">' +
    '<h2 class="h-type">Choose how to play</h2>' +
    '<div class="mode-cards">' +
    '<button class="mode-card paper" onclick="G.pickMode(\'solo\')">' + (castArt(['Rosa Lin'], 'solo') || '<div class="mode-ico">🕵️</div>') + '<h3>Solo Investigation</h3><p>You are the lead detective. 4 action points a day, then court.</p><span class="btn primary">Start</span></button>' +
    '<button class="mode-card paper" onclick="G.pickMode(\'team\')">' + (castArt(['Det. Walt Ostrow', 'Rosa Lin', 'Dr. Victor Sandoval', 'Trooper Hank Ostrow'], 'team') || '<div class="mode-ico">👥</div>') + '<h3>Detective Team</h3><p>2 to 5 players, one phone. Each player is a specialist. Share what you find out loud.</p><span class="btn primary">Start</span></button>' +
    '</div><button class="btn ghost" onclick="G.go(\'title\')">‹ Back</button></main>';

  screens.team = () => {
    const n = S.players.length;
    const rows = S.players.map((p, i) => '<div class="player-row"><span class="pnum">' + (i + 1) + '</span>' +
      '<input value="' + esc(p.name) + '" maxlength="14" aria-label="Player ' + (i + 1) + ' name" oninput="G.setName(' + i + ', this.value)">' +
      '<span class="proles">' + p.roles.map((r) => roleIco(r) + ' ' + ROLES[r].n).join(' + ') + '</span></div>').join('');
    return '<main class="page"><h2 class="h-type">Build your task force</h2>' +
      '<div class="paper pad">' +
      '<div class="stepper"><span>Players</span><button class="btn small" onclick="G.setPlayers(' + (n - 1) + ')">−</button><b>' + n + '</b><button class="btn small" onclick="G.setPlayers(' + (n + 1) + ')">+</button></div>' +
      rows +
      '<p class="muted small">With 2 or 3 players, some players hold two roles. The team shares ' + Math.max(4, n + 1) + ' action points a day.</p>' +
      '<details><summary>What each role does</summary><ul class="plain">' + Object.keys(ROLES).map((k) => '<li>' + roleIco(k) + ' <b>' + ROLES[k].n + '</b>: ' + ROLES[k].power + '</li>').join('') + '</ul></details>' +
      '</div><div class="row"><button class="btn ghost" onclick="G.go(\'mode\')">‹ Back</button><button class="btn primary" onclick="G.go(\'cases\')">Start investigation</button></div></main>';
  };

  screens.cases = () => {
    const best = load(BEST_KEY, {});
    const boxes = Object.values(CASES).map((c) => c.comingSoon
      ? '<button class="case-box locked" onclick="G.toast(\'This case is still being written. Coming soon.\')" aria-label="' + esc(c.title) + ', to be continued">' +
        '<div class="box-year">BOX ' + esc(c.year) + '</div><div class="box-title">' + esc(c.title) + '</div>' +
        (window.ASSETS ? '<img class="box-por" src="' + window.ASSETS.unknown + '" alt="">' : '') +
        '<div class="tbc-stamp">TO BE<br>CONTINUED</div>' +
        '<div class="box-meta">Still in development</div></button>'
      : '<button class="case-box" onclick="G.startCase(' + q(c.id) + ')">' +
      (c.recommended ? '<span class="ribbon">Recommended first</span>' : '') +
      (window.ASSETS && window.ASSETS.portrait(c.player.name, 'Calm', c.id) ? '<img class="box-por" src="' + window.ASSETS.portrait(c.player.name, 'Calm', c.id) + '" alt="">' : '') +
      '<div class="box-year">BOX ' + esc(c.year) + '</div><div class="box-title">' + esc(c.title) + '</div>' +
      '<div class="box-meta">' + c.days + ' days · ~' + c.minutes + ' min</div>' +
      '<div class="box-meta">Rank: ' + esc(best[c.id] || '--') + '</div>' +
      '<div class="tag">Inspired by real events</div></button>').join('');
    return '<main class="page menu-page"><h2 class="h-type">Archive shelf</h2><div class="case-boxes">' + boxes + '</div>' +
      '<button class="btn ghost" onclick="G.go(\'mode\')">‹ Back</button></main>';
  };

  screens.intro = () => {
    const i = S.sp.panel || 0;
    const panels = C.coldOpen;
    if (i < panels.length) {
      const p = panels[i];
      return '<main class="coldopen" onclick="G.introNext()">' +
        '<div class="panel-art" key="' + i + '">' + ((p.art && window.ASSETS && window.ASSETS.coldPanel && window.ASSETS.coldPanel(p.art, C.id)) || (p.art && window.ART ? window.ART.panel(p.art) : '<div class="panel-ico">' + p.icon + '</div>')) + '</div>' +
        '<p class="panel-cap">' + esc(p.cap) + '</p>' +
        '<p class="muted small center">Tap to continue · ' + (i + 1) + ' / ' + panels.length + '</p>' +
        '<button class="btn ghost skip" onclick="event.stopPropagation();G.introSkip()">Skip ›</button></main>';
    }
    return '<main class="page"><div class="folder paper">' +
      '<div class="stamp">CASE ' + esc(C.number) + '</div>' +
      '<div class="folder-head">' + portrait(C.player.name, { big: true }) + '<div><div class="muted small">Assigned detective</div><b>' + esc(C.player.name) + '</b><div class="small">' + esc(C.player.role) + '</div></div></div>' +
      '<h2 class="h-type">' + esc(C.title) + '</h2><p>' + esc(C.file.summary) + '</p>' +
      (window.ASSETS && C.id === 'a' ? '<div class="victim-folders">' + Object.entries(window.ASSETS.victims).map(([n, src], i) => '<img src="' + src + '" alt="Case folder: ' + esc(n) + '" style="--i:' + i + '">').join('') + '</div>' : '') +
      '<h4>Known facts</h4><ul class="plain">' + C.file.facts.map((f) => '<li>' + esc(f) + '</li>').join('') + '</ul>' +
      (S.mode === 'team' ? '<p class="muted small">Team mode: ' + S.players.map((p) => esc(p.name) + ' (' + p.roles.map((r) => ROLES[r].n).join(', ') + ')').join(' · ') + '</p>' : '') +
      '<button class="btn primary block" onclick="G.beginCase()">Begin Day 1</button>' +
      '<button class="btn ghost block" onclick="G.guide()">How to play</button>' +
      '</div></main>';
  };

  screens.brief = () => {
    const info = C.dayInfo[S.day] || {};
    const pre = typeof info.pre === 'function' ? info.pre(api()) : info.pre;
    const newActs = C.actions.filter((a) => a.day === S.day && !(a.hideIf && meets(a.hideIf)));
    let pressure = '';
    if (S.mode === 'team' && C.pressure && C.pressure[S.day] && !S.flags['pressure' + S.day]) {
      const pe = C.pressure[S.day];
      pressure = '<div class="paper pad pressure"><div class="stamp small red">PRESSURE</div><p>' + esc(pe.txt) + '</p>' +
        '<button class="btn block" onclick="G.pressure(\'a\')">' + esc(pe.a.t) + '</button>' +
        '<button class="btn block" onclick="G.pressure(\'b\')">' + esc(pe.b.t) + '</button></div>';
    }
    const teamPlan = S.mode === 'team' ? '<div class="paper pad"><h4>Morning meeting</h4><p class="small muted">Shared pool: ' + apMax() + ' AP. Agree on a plan, then the Lead Detective assigns actions.</p>' +
      S.players.map((p, i) => {
        const acts = C.actions.filter((a) => { const st = actionState(a); return (st.ok || st.locked) && !st.revisit && playerFor(actionRole(a)) === i; });
        return '<div class="lane"><b>' + esc(p.name) + '</b> <span class="small muted">' + p.roles.map((r) => roleIco(r)).join('') + '</span><div class="small">' + (acts.length ? acts.map((a) => esc(a.label)).join(' · ') : 'Nothing new today') + '</div></div>';
      }).join('') + '</div>' : '';
    const forced = S.forcedEnding ? '<button class="btn primary block" onclick="G.finishForced()">See what happens</button>' : '';
    const dayCard = UI.dayCard === S.day ? '<div class="daycard" onclick="G.skipDayCard()"><div class="daycard-page"><div class="dc-top">' + esc(C.year === '1975' ? 'HALDEN COUNTY · 1975' : 'COLD CASE UNIT · 2024') + '</div><div class="dc-day">DAY ' + S.day + '</div><div class="dc-date">' + esc(info.date || '') + '</div><div class="dc-left">' + (C.days - S.day) + ' day' + (C.days - S.day === 1 ? '' : 's') + ' left after today</div></div></div>' : '';
    return dayCard + '<main class="page wide"><div class="split">' +
      '<section class="split-l">' +
      '<div class="day-head"><span class="stamp small">DAY ' + S.day + '</span><span>' + esc(info.date || '') + '</span></div>' +
      (pre ? '<div class="paper pad cutscene"><h4>' + esc(pre.title) + '</h4>' + pre.lines.map((l) => '<p>' + esc(l) + '</p>').join('') + '</div>' : '') +
      '<div class="brief typewrite">' + portrait(info.by || C.boss, { big: true }) + speech(info.by || C.boss, info.brief || '') + '</div>' +
      '</section><section class="split-r">' +
      (newActs.length && !S.forcedEnding ? '<div class="paper pad"><h4>New today</h4><ul class="plain">' + newActs.map((a) => '<li>• ' + esc(a.label) + '</li>').join('') + '</ul></div>' : '') +
      pressure + teamPlan +
      (forced || (pressure ? '' : '<button class="btn primary block" onclick="G.go(\'map\')">' + (S.mode === 'team' ? 'Lock in the plan' : 'Start the day') + ' (' + S.ap + ' AP)</button>')) +
      '</section></div></main>';
  };

  screens.map = () => {
    const groups = { Places: [], People: [], Office: [] };
    for (const a of C.actions) {
      const st = actionState(a);
      if (st.hidden) continue;
      const g = a.type === 'place' ? 'Places' : a.type === 'interview' ? 'People' : 'Office';
      groups[g].push({ a, st });
    }
    const row = ({ a, st }) => {
      let status = '', cls = 'arow';
      if (st.locked) { cls += ' locked'; status = ico('lock', '🔒'); }
      else if (st.gone) { cls += ' done'; status = '✓'; }
      else if (st.done) { cls += ' done'; status = '✓'; }
      else if (st.noAP) { cls += ' noap'; status = a.cost + ' AP'; }
      else if (st.revisit) { status = 'revisit free'; }
      else status = st.cost ? st.cost + ' AP' : 'free';
      const who = S.mode === 'team' && !st.revisit && !st.done ? '<span class="who">' + roleIco(actionRole(a)) + ' ' + esc(S.players[playerFor(actionRole(a))].name) + '</span>' : '';
      const isNew = st.ok && st.isNew ? '<b class="new">NEW</b>' : '';
      const click = st.gone || (st.done && !st.ok) ? '' : ' onclick="G.doAction(' + q(a.k) + ')"';
      return '<button class="' + cls + '"' + click + '><span class="a-ico">' + actionIco(a) + '</span><span class="a-label">' + esc(a.label) + isNew + who + (st.locked ? '<span class="why">' + esc(st.why) + '</span>' : '') + '</span><span class="a-cost">' + status + '</span></button>';
    };
    const courtOpen = S.day >= C.courtFrom;
    const info = C.dayInfo[S.day] || {};
    function actionIco(a) {
      const name = a.icon && /^[a-z]+$/.test(a.icon) ? a.icon : !a.icon ? { place: 'pin', interview: 'witness', record: 'record', lab: 'microscope', mini: 'record', custom: 'scales' }[a.type] : null;
      return name ? ico(name, { place: '📍', interview: '🗨️', record: '🗂️', lab: '🔬', mini: '🧩', custom: '⚖️' }[a.type]) : a.icon;
    }
    return topBar() + '<main class="page wide"><div class="split map-split">' +
      '<section class="split-l">' +
      mapHTML() +
      '<div class="map-info desk-only"><div class="day-head"><span class="stamp small">DAY ' + S.day + ' / ' + C.days + '</span><span>' + esc(info.date || '') + '</span></div>' +
      '<p class="small muted">' + S.cards.length + ' cards · ' + S.deds.length + ' / ' + C.deds.length + ' deductions · ' + S.ap + ' AP left today</p></div>' +
      '</section><section class="split-r">' +
      Object.entries(groups).filter(([, v]) => v.length).map(([k, v]) => '<h4 class="grp">' + k + '</h4><div class="arows">' + v.map(row).join('') + '</div>').join('') +
      '<div class="row sticky-bottom"><button class="btn" onclick="G.endDay()">End Day</button>' +
      '<button class="btn ' + (courtOpen ? 'primary' : 'locked') + '" onclick="G.toCourt()">' + (courtOpen ? '' : ico('lock', '🔒') + ' ') + esc(C.courtLabel || 'Go to Court') + '</button></div>' +
      '</section></div></main>';
  };

  function mapHTML() {
    if (!window.ART) return '';
    const ctx = {
      state: (k) => { const a = C.actions.find((x) => x.k === k); return a ? actionState(a) : null; },
      has, proven,
      flags: C.mapPins.map((p) => ({ n: p.n, kind: p.kind, on: meets(p.needs) }))
    };
    return '<div class="map-wrap mw-' + C.id + '">' + window.ART.map(C.id, ctx) + '</div>' +
      '<p class="small muted map-hint">Tap a pin to go there. Pulsing pins are open today.</p>';
  }

  screens.place = () => {
    const p = C.places[S.sp.p];
    const found = S.spots[S.sp.p] || {};
    const visible = p.spots.filter((s) => meets(s.needs));
    const spots = p.spots.map((s, i) => {
      const vis = meets(s.needs);
      return '<button class="hotspot ' + (found[i] ? 'seen' : '') + (vis ? '' : ' faint') + '" style="left:' + s.x + '%;top:' + s.y + '%" onclick="G.spot(' + i + ')" aria-label="' + esc(vis ? s.n : 'Something you cannot place yet') + '"><span>' + (vis ? (found[i] ? '✓' : '✦') : '?') + '</span><em>' + esc(vis ? s.n : '?') + '</em></button>';
    }).join('');
    const count = visible.filter((s) => found[p.spots.indexOf(s)]).length;
    const sceneImg = window.ASSETS && window.ASSETS.scene(p.scene || 'room', C.id);
    return topBar() + '<main class="page wide"><div class="split scene-split">' +
      '<section class="split-l"><div class="scene scene-' + (p.scene || 'room') + (sceneImg ? ' has-img' : '') + '">' + (sceneImg ? '<img class="scene-img" src="' + sceneImg + '" alt="' + esc(p.name) + '"><div class="scene-light" aria-hidden="true"></div>' : window.ART ? window.ART.scene(S.sp.p, p.scene) : '') + spots + '</div></section>' +
      '<section class="split-r"><h2 class="h-type">' + esc(p.name) + '</h2>' +
      '<p class="small muted">' + esc(p.desc || 'Tap a glowing spot to inspect it. Inspecting is free.') + ' Found: ' + count + ' / ' + visible.length + '</p>' +
      '<button class="btn primary block" onclick="G.leave()">' + (p.mustAll && count < visible.length ? 'Inspect everything first' : 'Back to the map') + '</button></section></div></main>';
  };

  screens.iv = () => {
    const iv = C.ivs[S.sp.iv];
    const mood = S.moods[S.sp.iv] || iv.mood;
    const asked = S.asked[S.sp.iv] || {};
    const last = S.sp.last;
    const qs = iv.qs.map((x, i) => {
      if (x.hideIf && meets(x.hideIf)) return '';
      if (x.showIf && !meets(x.showIf)) return '';
      const ok = meets(x.needs);
      if (asked[i] && !x.repeat) return '<button class="qbtn asked" onclick="G.ask(' + i + ')">✓ ' + esc(x.q) + '</button>';
      if (!ok) return '<button class="qbtn locked" onclick="G.toast(' + q(x.why || 'You need a related clue first.') + ')">' + ico('lock', '🔒') + ' ' + esc(x.q) + '</button>';
      return '<button class="qbtn" onclick="G.ask(' + i + ')">' + esc(x.q) + '</button>';
    }).join('');
    return topBar() + '<main class="page wide iv"><div class="split">' +
      '<section class="split-l"><div class="iv-room">' +
      '<div class="iv-head">' + portrait(iv.name, { big: true, mood }) + '<div><b>' + esc(iv.name) + '</b><div class="small">' + esc(iv.role) + '</div><div class="mood mood-' + esc(mood.toLowerCase()) + '">Mood: ' + esc(mood) + '</div></div></div>' +
      speech(last ? last.who : iv.name, last ? last.text : iv.open) + '</div></section>' +
      '<section class="split-r">' +
      (S.sp.ended ? '<p class="muted">The interview is over.</p>' : '<h4>Ask</h4><div class="qs">' + qs + '</div>' +
        '<button class="btn block" onclick="G.presentPick()">Present evidence</button>') +
      '<button class="btn primary block" onclick="G.leave()">Leave</button></section></div></main>';
  };

  screens.board = () => {
    S.newCards = [];
    const ready = readyPairs();
    const hint = UI.hint || null;
    const goal = C.deds.map((d) => {
      const st = proven(d.id) ? '<i class="pin" style="background:' + S.pins[d.id] + '"></i>' : ready.some((r) => r.ded === d.id) ? '<b class="excl">!</b>' : '<b class="qm">?</b>';
      return '<li>' + st + ' <b>' + esc(d.id) + (proven(d.id) ? ' ' + esc(d.name) : '') + '</b><div class="small">' + esc(proven(d.id) ? (d.forWhat || '') : d.hint) + (!proven(d.id) && d.forWhat ? ' <span class="muted">· For: ' + esc(d.forWhat) + '</span>' : '') + '</div></li>';
    }).join('');
    const suspects = C.suspects.map((s) => {
      const st = suspectStatus(s);
      const pin = S.cleared.includes(s.id) ? '<i class="pin" style="background:' + S.pins['clear:' + s.id] + '"></i>' : '';
      return '<div class="scard st-' + st.k + (UI.justCleared === s.id ? ' just' : '') + '">' + (st.k === 'cleared' ? '<span class="clear-stamp">CLEARED</span>' : '') + portrait(s.name) + '<b>' + esc(s.name) + '</b><span class="small">' + esc(s.desc) + '</span><span class="sstat">' + st.n + '</span>' + pin + '</div>';
    }).join('');
    const sel = UI.sel;
    const cards = S.cards.map((id) => cardHTML(id, { sel: sel === id, hint: hint && (hint.a === id || hint.b === id), click: 'G.pickCard(' + q(id) + ')' })).join('');
    const selCard = sel ? '<div class="paper pad selbox">' + cardHTML(sel, { open: true }) + '<p class="small muted">Now tap the card it fits with, or tap it again to deselect.</p></div>' : '';
    return topBar() + '<main class="page wide"><div class="split board-split">' +
      '<section class="split-l">' +
      '<details class="paper fold" ' + (S.flags.goalOpen ? 'open' : '') + ' ontoggle="G.foldGoal(this.open)"><summary>Your goal · deductions ' + S.deds.length + ' / ' + C.deds.length + '</summary><ul class="goal">' + goal + '</ul></details>' +
      '<h4 class="grp">Suspects</h4><div class="suspects">' + suspects + '</div>' +
      selCard +
      '</section><section class="split-r">' +
      '<div class="board-head"><h4 class="grp">Evidence (' + S.cards.length + ')</h4>' +
      '<button class="btn small" onclick="G.hint()">Stuck? Highlight one connection</button></div>' +
      '<div class="cork">' + (cards || '<p class="muted">No evidence yet. Visit places and talk to people.</p>') + '</div>' +
      '<p class="small muted">Tap a card to read it, then tap a second card to connect them. Correct pairs get the same coloured pin. Wrong connections cost nothing but count for your score.</p>' +
      '</section></div></main>';
  };

  /* ---------- Evidence tab: a free cork board ----------
     Left bar: every card found and every person met. The player drags them onto the board and puts
     them anywhere. Positions are saved in S.desk as { key: [x, y, z] } in board units, so a layout
     looks the same on every screen size. Keys: 'e:<card id>' or 'p:<person name>'. */
  const DESK = { W: 1600, H: 1100, IW: 170, zooms: [0.5, 0.65, 0.8, 1, 1.2] };
  const deskState = () => (S.desk = S.desk || {});
  const deskZoom = () => DESK.zooms[UI.deskZ == null ? (UI.deskZ = window.innerWidth < 700 || window.innerHeight < 520 ? 1 : 3) : UI.deskZ];
  // The left bar can be hidden. On phones it starts hidden and slides over the board.
  const deskPhone = () => window.innerWidth <= 700;
  const deskOpenBar = () => (UI.deskBar == null ? !deskPhone() : UI.deskBar);
  function deskKeys() {
    const down = (id) => S.facedown[id] != null && S.facedown[id] !== false;
    return {
      ev: S.cards.filter((id) => !down(id)).map((id) => 'e:' + id),
      pe: C.people.filter((p) => meets(p.needs)).map((p) => 'p:' + p.n)
    };
  }
  const deskPerson = (key) => C.people.find((p) => 'p:' + p.n === key);
  const deskName = (key) => (key[0] === 'e' ? card(key.slice(2)).t : key.slice(2));
  function deskBody(key) {
    if (key[0] === 'e') return cardHTML(key.slice(2), { open: true });
    const p = deskPerson(key);
    return '<div class="dk-photo"><i class="dk-pin"></i>' + portrait(p.n, { big: true }) + '<b>' + esc(p.n) + '</b><span>' + esc(p.role) + '</span></div>';
  }
  screens.evidence = () => {
    S.newCards = [];
    const d = deskState(), k = deskKeys(), z = deskZoom(), tab = UI.deskTab || 'ev';
    const known = new Set(k.ev.concat(k.pe));
    const attrs = (key) => ' data-dk="' + esc(key) + '" role="button" tabindex="0" onclick="G.deskOpen(' + q(key) + ')" aria-label="' + esc(deskName(key)) + '"';
    const chip = (key) => '<div class="dk-chip' + (d[key] ? ' used' : '') + (key[0] === 'p' ? ' person' : '') + '"' + attrs(key) + '>' +
      (key[0] === 'e' ? '<span class="ecard-ico">' + iconFor(key.slice(2)) + '</span>' : portrait(key.slice(2))) +
      '<span class="dk-n">' + esc(deskName(key)) + '</span></div>';
    const items = Object.keys(d).filter((key) => known.has(key)).map((key) =>
      '<div class="dk-item"' + attrs(key) + ' style="left:' + d[key][0] + 'px;top:' + d[key][1] + 'px;z-index:' + d[key][2] + '">' + deskBody(key) + '</div>').join('');
    return topBar() + '<main class="desk' + (deskOpenBar() ? ' bar-open' : '') + '">' +
      '<aside class="dk-tray" aria-label="Evidence and people">' +
      '<div class="dk-seg">' + [['ev', 'Evidence'], ['pe', 'People']].map(([t, n]) => '<button class="' + (tab === t ? 'on' : '') + '" aria-pressed="' + (tab === t) + '" onclick="G.deskTab(' + q(t) + ')">' + n + ' <i>' + k[t].length + '</i></button>').join('') + '<button class="dk-hide" onclick="G.deskBar(false)" aria-label="Hide the list">‹</button></div>' +
      '<div class="dk-list ' + tab + '">' + (k[tab].map(chip).join('') || '<p class="small muted">None yet.</p>') + '</div></aside>' +
      '<section class="dk-wrap"><div class="dk-view"><div class="dk-size" style="width:' + DESK.W * z + 'px;height:' + DESK.H * z + 'px">' +
      '<div class="dk-board" style="width:' + DESK.W + 'px;height:' + DESK.H + 'px;transform:scale(' + z + ')">' + items + '</div></div></div>' +
      (items ? '' : '<p class="dk-empty"><span class="when-open">Drag evidence and photos from the left onto the board. Put them anywhere you like.</span><span class="when-shut">Open the list, then drag evidence and photos onto the board.</span></p>') +
      '<div class="dk-shade" onclick="G.deskBar(false)"></div>' +
      '<button class="dk-show" onclick="G.deskBar(true)"><span class="lbl">› Evidence list</span><span class="rem">Drop here to remove</span></button>' +
      '<div class="dk-tools"><button onclick="G.deskZoom(-1)" aria-label="Zoom out"' + (UI.deskZ === 0 ? ' disabled' : '') + '>−</button>' +
      '<button onclick="G.deskZoom(1)" aria-label="Zoom in"' + (UI.deskZ === DESK.zooms.length - 1 ? ' disabled' : '') + '>+</button>' +
      '<button onclick="G.deskClear()"' + (items ? '' : ' disabled') + '>Clear</button></div></section></main>';
  };
  function deskAfter() {
    const v = app.querySelector('.dk-view'), t = app.querySelector('.dk-tray');
    if (!v) return;
    if (UI.deskPos) { v.scrollLeft = UI.deskPos[0]; v.scrollTop = UI.deskPos[1]; t.scrollTop = UI.deskPos[2]; }
    const keep = () => { UI.deskPos = [v.scrollLeft, v.scrollTop, t.scrollTop]; };
    v.addEventListener('scroll', keep, { passive: true });
    t.addEventListener('scroll', keep, { passive: true });
  }
  function deskPut(key, x, y) {
    const d = deskState();
    const top = Object.values(d).reduce((m, i) => Math.max(m, i[2]), 0) + 1;
    d[key] = [Math.round(clamp(x, 0, DESK.W - DESK.IW)), Math.round(clamp(y, 0, DESK.H - 120)), top];
  }
  // Drag with mouse, pen or finger. In the left bar an up/down swipe still scrolls the list.
  (function () {
    let g = null;
    const over = (el, e) => { const r = el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
    function begin(e) {
      const z = deskZoom(), onBoard = g.el.classList.contains('dk-item');
      const r = g.el.getBoundingClientRect();
      g.z = z; g.onBoard = onBoard;
      g.ox = onBoard ? g.x - r.left : DESK.IW * z / 2; g.oy = onBoard ? g.y - r.top : 24 * z;
      g.ghost = document.createElement('div');
      g.ghost.className = 'dk-item dk-ghost';
      g.ghost.style.setProperty('--z', z);
      g.ghost.innerHTML = deskBody(g.key);
      document.body.appendChild(g.ghost);
      g.el.classList.add('lifting');
      document.body.classList.add('dk-dragging');
      if (onBoard) document.body.classList.add('dk-from-board');
      try { g.el.setPointerCapture(e.pointerId); } catch (x) { /* pointer already gone */ }
      sfx('flip');
      const edge = () => { // scroll the board when the card is held near its edge
        if (!g || !g.ghost) return;
        const v = app.querySelector('.dk-view');
        if (v && g.last && over(v, g.last)) {
          const r2 = v.getBoundingClientRect(), m = 34, s = 9;
          v.scrollLeft += g.last.clientX > r2.right - m ? s : g.onBoard && g.last.clientX < r2.left + m ? -s : 0;
          v.scrollTop += g.last.clientY > r2.bottom - m ? s : g.last.clientY < r2.top + m ? -s : 0;
        }
        requestAnimationFrame(edge);
      };
      requestAnimationFrame(edge);
    }
    function finish(e, drop) {
      if (!g) return;
      const was = g; g = null;
      if (was.pan) { document.body.classList.remove('dk-dragging'); return; }
      if (!was.ghost) return;
      was.ghost.remove(); was.el.classList.remove('lifting'); document.body.classList.remove('dk-dragging', 'dk-from-board');
      UI.dragEnd = Date.now();
      const v = app.querySelector('.dk-view'), t = app.querySelector('.dk-tray'), b = app.querySelector('.dk-board');
      if (!drop || !v || S.screen !== 'evidence') return;
      const bin = app.querySelector('.dk-show'); // stands in for the bar while it is hidden
      const back = was.onBoard && (deskOpenBar() ? over(t, e) : over(bin, e));
      if (!was.onBoard && deskPhone()) UI.deskBar = false; // show where the card landed
      if (back) { delete deskState()[was.key]; sfx('flip'); } else if (over(v, e)) {
        const r = b.getBoundingClientRect();
        deskPut(was.key, (e.clientX - was.ox - r.left) / was.z, (e.clientY - was.oy - r.top) / was.z);
        sfx('pin');
      } else { render(); return; }
      save(); render();
    }
    document.addEventListener('pointerdown', (e) => {
      if (!S || S.screen !== 'evidence' || g || e.button > 0 || !e.target.closest) return;
      const el = e.target.closest('[data-dk]');
      if (el && app.contains(el)) { g = { el, key: el.dataset.dk, id: e.pointerId, x: e.clientX, y: e.clientY }; return; }
      const v = e.target.closest('.dk-view');
      if (v && e.pointerType === 'mouse') { // drag the empty board to look around
        const r = v.getBoundingClientRect();
        if (e.clientX - r.left > v.clientWidth || e.clientY - r.top > v.clientHeight) return; // scrollbar
        g = { pan: v, id: e.pointerId, x: e.clientX, y: e.clientY, sl: v.scrollLeft, st: v.scrollTop };
        document.body.classList.add('dk-dragging'); e.preventDefault();
      }
    });
    document.addEventListener('pointermove', (e) => {
      if (!g || e.pointerId !== g.id) return;
      if (g.pan) { g.pan.scrollLeft = g.sl - (e.clientX - g.x); g.pan.scrollTop = g.st - (e.clientY - g.y); return; }
      if (!g.ghost) { if (Math.hypot(e.clientX - g.x, e.clientY - g.y) < 6) return; begin(e); }
      g.last = { clientX: e.clientX, clientY: e.clientY };
      g.ghost.style.left = (e.clientX - g.ox) + 'px'; g.ghost.style.top = (e.clientY - g.oy) + 'px';
    });
    document.addEventListener('pointerup', (e) => { if (g && e.pointerId === g.id) finish(e, true); });
    document.addEventListener('pointercancel', (e) => { if (g && e.pointerId === g.id) finish(e, false); });
    document.addEventListener('dragstart', (e) => { if (e.target.closest && e.target.closest('.desk')) e.preventDefault(); });
  })();

  screens.notebook = () => {
    const tab = UI.nbTab;
    let body = '';
    if (tab === 'timeline') {
      const rows = C.timeline.filter((e) => meets(e.needs)).map((e) => '<li><span class="tl-d">' + esc(e.d) + '</span><span>' + esc(e.t) + '</span></li>');
      body = '<ul class="timeline">' + (rows.join('') || '<li class="muted">Nothing dated yet.</li>') + '</ul>';
    } else if (tab === 'people') {
      const met = C.people.filter((p) => meets(p.needs)).length;
      body = '<p class="small muted">Met ' + met + ' of ' + C.people.length + '</p><div class="people">' + C.people.map((p) => meets(p.needs)
        ? '<div class="ptile">' + portrait(p.n) + '<b>' + esc(p.n) + '</b><span class="small">' + esc(p.role) + '</span></div>'
        : '<div class="ptile unmet">' + (window.ASSETS && C.id === 'a' ? '<div class="portrait imgp ghost-img"><img src="' + window.ASSETS.unknown + '" alt="" loading="lazy"></div>' : '<div class="portrait ghost"><span>?</span></div>') + '<b>Not met</b><span class="small">' + esc(p.group || '') + '</span></div>').join('') + '</div>';
    } else if (tab === 'places') {
      body = '<ul class="plain places">' + Object.entries(C.places).map(([k, p]) => {
        const vis = p.spots.filter((s) => meets(s.needs));
        const f = Object.keys(S.spots[k] || {}).length;
        const blocks = vis.map((_, i) => '<i class="blk ' + (i < f ? 'on' : '') + '"></i>').join('');
        return '<li><b>' + esc(S.visited[k] ? p.name : '???') + '</b> ' + blocks + '</li>';
      }).join('') + '</ul>';
    } else if (tab === 'team') {
      body = S.players.map((p, i) => {
        const found = Object.values(S.cardBy).filter((x) => x === i).length;
        const can = C.actions.filter((a) => actionState(a).ok && !actionState(a).revisit && playerFor(actionRole(a)) === i).length;
        return '<div class="lane"><b>' + esc(p.name) + '</b> · ' + p.roles.map((r) => ROLES[r].n).join(', ') + '<div class="small">Cards found: ' + found + ' · Can still do today: ' + can + '</div></div>';
      }).join('');
    }
    const tabs = ['timeline', 'people', 'places'].concat(S.mode === 'team' ? ['team'] : []);
    return topBar() + '<main class="page"><div class="notebook paper">' +
      '<h2 class="hand nb-title">' + ico('diary', '📒') + ' ' + esc(C.player.name.split(' ')[0]) + '\'s notebook</h2>' +
      '<div class="nb-tabs">' + tabs.map((t) => '<button class="' + (t === tab ? 'act' : '') + '" onclick="G.nbTab(' + q(t) + ')">' + t[0].toUpperCase() + t.slice(1) + '</button>').join('') + '</div>' +
      body + '</div></main>';
  };

  screens.eyes = () => {
    const p = S.players[S.sp.p] || S.players[0];
    const cards = S.pendingReveal.map((id) => cardHTML(id, { open: true, reveal: true })).join('');
    return '<main class="page eyes">' +
      '<div class="stamp red">' + ico('lock', '🔒') + ' EYES ONLY</div>' +
      '<h2 class="center">For ' + esc(p.name) + ' only</h2>' +
      '<p class="center muted">' + p.roles.map((r) => ROLES[r].n).join(' + ') + '</p>' +
      '<div class="holdbox ' + (UI.hold ? 'show' : '') + '" onpointerdown="G.hold(true)" onpointerup="G.hold(false)" onpointerleave="G.hold(false)" oncontextmenu="return false">' +
      (UI.hold ? cards : '<div class="hold-hint">Hold to reveal</div>') + '</div>' +
      '<p class="center small">Now tell your team what you found. Do not show the screen.</p>' +
      '<button class="btn primary block" onclick="G.briefed()">' + esc(p.name) + ' has briefed the team</button></main>';
  };

  screens.mini = () => {
    const m = C.minis[S.sp.m];
    const st = UI.mini && UI.mini.id === S.sp.m ? UI.mini : (UI.mini = { id: S.sp.m, sel: {}, sort: m.prefill ? m.prefill(api()) : {}, choice2: null, tries: 0, msg: '' });
    let body = '';
    if (m.type === 'choice') {
      body = '<div class="opts">' + m.options.map((o, i) => '<button class="btn block opt" onclick="G.miniChoice(' + i + ')">' + (o.ico ? ico(o.ico) + ' ' : '') + esc(o.t) + '</button>').join('') + '</div>';
    } else if (m.type === 'multi') {
      const photo = (o) => (o.img != null && window.ASSETS ? '<img src="' + window.ASSETS.filler(o.img) + '" alt="" loading="lazy">' : '');
      body = '<div class="chips' + (m.items.some((o) => o.img != null) ? ' photo-chips' : '') + '">' + m.items.map((o, i) => '<button class="chip ' + (st.sel[i] ? 'on' : '') + '" aria-pressed="' + !!st.sel[i] + '" onclick="G.miniToggle(' + i + ')">' + photo(o) + '<span>' + esc(o.t) + '</span></button>').join('') + '</div>' +
        (m.pick ? '<p class="small muted">Photos chosen: ' + m.items.filter((_, i) => st.sel[i]).length + ' / ' + m.pick + '</p>' : '') +
        (m.choice2 ? '<h4>' + esc(m.choice2.q) + '</h4><div class="opts">' + m.choice2.options.map((o, i) => '<button class="btn block opt ' + (st.choice2 === i ? 'on' : '') + '" onclick="G.miniChoice2(' + i + ')">' + esc(o.t) + '</button>').join('') + '</div>' : '') +
        '<button class="btn primary block" onclick="G.miniSubmit()">' + esc(m.submit || 'Submit') + '</button>';
    } else if (m.type === 'sort') {
      body = '<div class="sort">' + m.items.map((o, i) => '<div class="sort-row"><div class="sort-t">' + o.t + '</div><div class="seg">' +
        m.buckets.map((b, j) => '<button class="' + (st.sort[i] === j ? 'on' : '') + '" onclick="G.miniSort(' + i + ',' + j + ')">' + esc(b) + '</button>').join('') + '</div></div>').join('') + '</div>' +
        '<button class="btn primary block" onclick="G.miniSubmit()">' + esc(m.submit || 'Check') + '</button>';
    }
    return topBar() + '<main class="page wide mini"><div class="split">' +
      '<section class="split-l">' +
      '<div class="stamp small">' + esc(m.kind || 'LAB') + '</div>' +
      '<h2 class="h-type">' + esc(m.title) + '</h2>' +
      '<p>' + esc(m.prompt) + '</p>' + (m.info ? '<div class="paper pad info">' + m.info + '</div>' : '') +
      (st.msg ? '<div class="paper pad msg">' + st.msg + '</div>' : '') +
      '</section><section class="split-r">' +
      body +
      (m.hint ? '<button class="btn ghost block" onclick="G.miniHint()">Hint (lowers your score slightly)</button>' : '') +
      '</section></div></main>';
  };

  screens.dayend = () => {
    const info = C.dayInfo[S.day] || {};
    const last = S.day >= C.days || S.flags.courtNow;
    return '<main class="page"><div class="paper pad dayend">' +
      '<div class="stamp small">END OF DAY ' + S.day + '</div>' +
      '<p>Today you found <b>' + S.todayCards.length + '</b> clue' + (S.todayCards.length === 1 ? '' : 's') + ' and made <b>' + S.todayDeds.length + '</b> deduction' + (S.todayDeds.length === 1 ? '' : 's') + '.</p>' +
      (S.todayCards.length ? '<div class="mini-cards">' + S.todayCards.map((id) => cardHTML(id, { reveal: true })).join('') + '</div>' : '') +
      (info.teaser ? '<p class="teaser">' + esc(info.teaser) + '</p>' : '') +
      (last ? '<p><b>' + esc(C.courtForcedText || 'Court is in session.') + '</b></p><button class="btn primary block" onclick="G.startCourt()">' + esc(C.courtLabel || 'Go to Court') + '</button>'
        : '<button class="btn primary block" onclick="G.nextDay()">Next day ›</button>') +
      '<p class="small muted center">Progress saves every morning.</p></div></main>';
  };

  /* ---------- court (trial) ---------- */
  screens.court = () => {
    const ct = UI.court;
    const T = C.trial;
    if (!ct) return '<main class="page"><div class="paper pad"><p>The court session was interrupted.</p><button class="btn primary block" onclick="G.startCourt()">Start court again</button></div></main>';
    let body = '';
    if (ct.step === 'accused') {
      body = '<h4>Step 1 of 4 · Choose the accused</h4><div class="suspects pick">' + C.suspects.map((s) => '<button class="scard tap ' + (ct.accused === s.id ? 'sel' : '') + '" onclick="G.cAccuse(' + q(s.id) + ')">' + portrait(s.name) + '<b>' + esc(s.name) + '</b><span class="small">' + esc(s.desc) + '</span></button>').join('') + '</div>' +
        '<button class="btn primary block" ' + (ct.accused ? '' : 'disabled') + ' onclick="G.cStep(\'build\')">Confirm the accused</button>';
    } else if (ct.step === 'build') {
      const slots = [0, 1, 2, 3].map((i) => '<div class="slot">' + (ct.cards[i] ? cardHTML(ct.cards[i], { click: 'G.cPeek(' + q(ct.cards[i]) + ')' }) : '<span>' + (i + 1) + '</span>') + '</div>').join('');
      const drawer = S.cards.filter((id) => !ct.cards.includes(id) && S.facedown[id] == null).map((id) => cardHTML(id, { click: 'G.cPeek(' + q(id) + ')' })).join('');
      body = '<div class="split"><section class="split-l"><h4>Step 2 of 4 · Build the case</h4><p class="small">Accused: <b>' + esc(C.suspects.find((s) => s.id === ct.accused).name) + '</b>. ' + esc(T.chargesText) + '</p>' +
        '<p class="small muted">Tap a card to read it, then add it to the case.</p>' +
        '<div class="slots">' + slots + '</div>' +
        '<button class="btn primary block" ' + (ct.cards.length ? '' : 'disabled') + ' onclick="G.cRest()">Rest the case</button></section>' +
        '<section class="split-r"><h4 class="grp">Drawer</h4><div class="cork">' + drawer + '</div></section></div>';
    } else if (ct.step === 'obj') {
      const o = ct.objQueue[ct.objIdx];
      const ob = T.objections[o.key];
      const replies = seededShuffle(ob.replies.map((r, i) => ({ r, i })), o.key);
      body = '<h4>Step 3 of 4 · Objection!</h4>' + cardHTML(o.id, { open: true }) +
        '<div class="brief">' + portrait(T.defense) + speech(T.defense, ob.say) + '</div>' +
        (ct.objMsg ? '<div class="paper pad msg">' + ct.objMsg + '</div><button class="btn primary block" onclick="G.cObjNext()">Continue</button>'
          : '<h4>Your reply</h4>' + replies.map(({ r, i }) => '<button class="btn block opt" onclick="G.cReply(' + i + ')">' + esc(r) + '</button>').join(''));
    } else if (ct.step === 'test') {
      const p = S.players[ct.testIdx];
      const role = p.roles[0];
      const tq = T.testimony && T.testimony[role];
      body = '<h4>Testimony · ' + esc(p.name) + ' (' + ROLES[role].n + ')</h4>' +
        (ct.testMsg ? '<div class="paper pad msg">' + ct.testMsg + '</div><button class="btn primary block" onclick="G.cTestNext()">Continue</button>'
          : '<p>Pass the phone to <b>' + esc(p.name) + '</b>. Answer alone.</p><div class="paper pad"><b>' + esc(tq.q) + '</b></div>' +
          seededShuffle(tq.opts.map((t, i) => ({ t, i })), role).map(({ t, i }) => '<button class="btn block opt" onclick="G.cTest(' + i + ')">' + esc(t) + '</button>').join(''));
    } else if (ct.step === 'expert') {
      const ex = T.expert;
      body = '<h4>Step 4 of 4 · The expert</h4><div class="brief">' + portrait(ex.name) + speech(ex.name, ex.say) + '</div>' +
        '<p class="small">' + esc(ex.note) + '</p>' +
        '<div class="row"><button class="btn" onclick="G.cExpert(false)">Decline</button><button class="btn primary" onclick="G.cExpert(true)">Accept the testimony</button></div>';
    }
    return '<main class="page court"><div class="court-head"><div class="stamp small">' + esc(T.courtName) + '</div><div class="bench">' + ico('scales', '⚖️') + ' Judge · ' + ico('people', '👥') + ' Jury · ' + esc(T.defense) + '</div></div>' + body + '</main>';
  };

  function courtObjections(ct) {
    const T = C.trial;
    const list = ct.cards.map((id) => {
      let key = id;
      if (T.objKey) key = T.objKey(api(), id) || id;
      return { id, key, v: (REL[ct.rel[id]] || REL.C).v };
    }).filter((o) => T.objections[o.key]);
    list.sort((a, b) => a.v - b.v);
    return list.slice(0, 2);
  }

  /* ---------- plea (case B) ---------- */
  screens.plea = () => {
    const P = C.plea;
    const ct = UI.court;
    let body = '';
    if (!ct) return '<main class="page"><button class="btn primary" onclick="G.go(\'map\')">Back to the map</button></main>';
    if (ct.step === 'accuse') {
      body = '<h4>' + esc(P.accuseText) + '</h4><div class="suspects pick">' + C.suspects.map((s) => '<button class="scard tap ' + (ct.accused === s.id ? 'sel' : '') + '" onclick="G.cAccuse(' + q(s.id) + ')">' + portrait(s.name) + '<b>' + esc(s.name) + '</b><span class="small">' + esc(s.desc) + '</span></button>').join('') + '</div>' +
        '<button class="btn primary block" ' + (ct.accused ? '' : 'disabled') + ' onclick="G.pAccuse()">Confirm</button><button class="btn ghost block" onclick="G.go(\'map\')">‹ Not yet</button>';
    } else if (ct.step === 'offer') {
      body = '<div class="brief">' + portrait(P.da) + speech(P.da, P.offer) + '</div><div class="paper pad"><h4>The facts</h4><ul class="plain">' + P.facts.map((f) => '<li>• ' + esc(f) + '</li>').join('') + '</ul></div>' +
        '<div class="row"><button class="btn" onclick="G.pChoice(\'trial\')">Push for a full trial</button><button class="btn primary" onclick="G.pChoice(\'plea\')">Recommend the plea</button></div>';
    } else if (ct.step === 'build') {
      const slots = [0, 1, 2, 3].map((i) => '<div class="slot">' + (ct.cards[i] ? cardHTML(ct.cards[i], { click: 'G.cPeek(' + q(ct.cards[i]) + ')' }) : '<span>' + (i + 1) + '</span>') + '</div>').join('');
      const drawer = S.cards.filter((id) => !ct.cards.includes(id) && S.facedown[id] == null).map((id) => cardHTML(id, { click: 'G.cPeek(' + q(id) + ')' })).join('');
      body = '<div class="split"><section class="split-l"><h4>Evidence for the plea statement</h4><p class="small">' + esc(P.buildText) + '</p><div class="slots">' + slots + '</div>' +
        '<button class="btn primary block" ' + (ct.cards.length ? '' : 'disabled') + ' onclick="G.pBuilt()">Send to the DA</button></section>' +
        '<section class="split-r"><h4 class="grp">Drawer</h4><div class="cork">' + drawer + '</div></section></div>';
    } else if (ct.step === 'statements') {
      const lines = P.statements(api());
      body = '<div class="courtroom-quiet">🏛️</div><h4>Victim statements</h4>' + lines.slice(0, ct.stIdx + 1).map((l) => '<div class="paper pad statement"><b>' + esc(l.who) + '</b><p>' + esc(l.text) + '</p></div>').join('') +
        (ct.stIdx < lines.length - 1 ? '<button class="btn block" onclick="G.pNextSt()">Next statement</button>' : '<button class="btn primary block" onclick="G.pStep(\'vote\')">Continue</button>');
    } else if (ct.step === 'vote') {
      const V = P.vote;
      const tally = load(VOTE_KEY, {});
      body = '<h4>' + esc(V.title) + '</h4><p>' + esc(V.q) + '</p>' +
        (ct.voted == null ? V.options.map((o, i) => '<button class="btn block opt" onclick="G.pVote(' + i + ')">' + esc(o) + '</button>').join('')
          : '<div class="paper pad">' + V.options.map((o, i) => { const n = tally[C.id + i] || 0; const tot = V.options.reduce((s, _, j) => s + (tally[C.id + j] || 0), 0) || 1; return '<div class="vote-row ' + (ct.voted === i ? 'mine' : '') + '"><span>' + esc(o) + '</span><i style="width:' + Math.round(n / tot * 100) + '%"></i><b>' + n + '</b></div>'; }).join('') +
          '<p class="small muted">Votes on this device.</p>' + V.sides.map((s) => '<p class="small">' + esc(s) + '</p>').join('') + '</div><button class="btn primary block" onclick="G.pFinish()">Hear the outcome</button>');
    }
    return '<main class="page court"><div class="court-head"><div class="stamp small">' + esc(P.title) + '</div></div>' + body + '</main>';
  };

  /* ---------- verdict / epilogue ---------- */
  function rankFor(strength, integrity) {
    const avg = (strength + integrity) / 2;
    if (avg >= 90 && S.deds.length >= C.deds.length) return 'Legend';
    if (avg >= 75) return 'Inspector';
    if (avg >= 60) return 'Detective';
    return 'Rookie';
  }

  function finishCase(res) {
    const E = C.endings[res.ending];
    res.endingObj = E;
    if (E.win && res.strength != null) {
      res.rank = rankFor(res.strength, res.integrity);
      const best = load(BEST_KEY, {});
      const order = ['Rookie', 'Detective', 'Inspector', 'Legend'];
      if (!best[C.id] || order.indexOf(res.rank) > order.indexOf(best[C.id])) { best[C.id] = res.rank; store(BEST_KEY, best); }
    }
    if (S.mode === 'team' && E.win) {
      const used = new Set();
      (res.cards || []).forEach((id) => { if (S.cardBy[id] != null) used.add(S.cardBy[id]); });
      (res.testified || []).forEach((i) => used.add(i));
      res.teamwork = Math.round(used.size / S.players.length * 100);
      res.contrib = S.players.map((p, i) => ({ p: p.name, n: (res.cards || []).filter((id) => S.cardBy[id] === i).length, t: (res.testified || []).includes(i) }));
    }
    S.result = res;
    UI.flip = 0;
    sfx('gavel');
    setTimeout(() => sfx('stamp'), 900);
    go('verdict');

  }

  screens.verdict = () => {
    const r = S.result;
    const E = r.endingObj || C.endings[r.ending];
    const cards = (r.cards || []).map((id, i) => {
      const rr = r.rel ? r.rel[id] : relOf(id);
      return '<div class="vrow" style="--i:' + i + '"><span>' + esc(card(id).t) + '</span><span class="vflip">' + relTag(rr, false) + relTag(rr, true) + '</span><span class="vmark">' + ({ H: '✓', M: '✓', L: '⚠', C: '·', R: '⚠', X: '✗' }[rr] || '') + '</span></div>';
    }).join('');
    const scores = r.strength != null ? '<div class="scores">' +
      bar('Case strength', r.strength) + bar('Scientific integrity', r.integrity) + (r.teamwork != null ? bar('Teamwork', r.teamwork) : '') +
      '<div class="srow"><span>Deductions</span><b>' + S.deds.length + ' / ' + C.deds.length + '</b></div>' +
      (r.apLeft != null ? '<div class="srow"><span>Efficiency</span><b>' + r.apLeft + ' AP left</b></div>' : '') +
      '<div class="srow"><span>Wrong connections</span><b>' + S.wrongLinks + '</b></div></div>' : '';
    const missed = Object.keys(C.cards).filter((id) => !has(id) && C.cards[id].r !== 'R' && C.cards[id].r !== 'X' && !C.cards[id].optional);
    return '<main class="page wide verdict"><div class="split">' +
      '<section class="split-l">' +
      (r.verdictLine ? '<p class="center muted">' + esc(r.verdictLine) + '</p>' : '') +
      '<div class="big-stamp ' + (E.win ? 'green' : 'red') + '">' + esc(r.stamp || E.stamp || E.name) + '</div>' +
      '<h2 class="h-type center">' + esc(E.name) + '</h2>' +
      '<div class="paper pad ending">' + E.txt.split('\n').map((l) => '<p>' + esc(l) + '</p>').join('') + '</div>' +
      '</section><section class="split-r">' +
      (cards ? '<div class="paper pad"><h4>Evidence used</h4>' + cards + (r.notes || []).map((n) => '<p class="small note">' + esc(n) + '</p>').join('') + '</div>' : '') +
      scores +
      (r.rank ? '<div class="rank">RANK: ' + esc(r.rank.toUpperCase()) + '</div>' : '') +
      (r.contrib ? '<div class="paper pad"><h4>Team contributions</h4>' + r.contrib.map((c) => '<div class="srow"><span>' + esc(c.p) + '</span><b>' + c.n + ' card' + (c.n === 1 ? '' : 's') + (c.t ? ' + testimony' : '') + '</b></div>').join('') + '</div>' : '') +
      '<div class="stack">' +
      (missed.length ? '<button class="btn block" onclick="G.missed()">Missed clues (' + missed.length + ')</button>' : '') +
      (E.retry ? '<button class="btn block" onclick="G.retryFrom(' + E.retry + ')">Retry from Day ' + E.retry + '</button>' : '') +
      '<button class="btn primary block" onclick="G.go(\'real\')">Real case ›</button></div></section></div></main>';
  };
  function bar(n, v) { return '<div class="srow"><span>' + n + '</span><span class="sbar"><i style="width:' + clamp(v, 0, 100) + '%"></i></span><b>' + v + '</b></div>'; }

  screens.real = () => '<main class="page"><div class="paper pad real">' +
    '<div class="stamp small">INSPIRED BY REAL EVENTS</div>' +
    '<h2 class="h-type">' + esc(C.real.title) + '</h2>' +
    '<ul class="plain">' + C.real.facts.map((f) => '<li>• ' + esc(f) + '</li>').join('') + '</ul>' +
    '<p><b>The forensic lesson:</b> ' + esc(C.real.lesson) + '</p>' +
    '<p class="small muted">' + esc(C.real.note) + '</p>' +
    '<h4>Sources</h4><ul class="plain small">' + C.real.sources.map((s) => '<li><a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.n) + '</a></li>').join('') + '</ul>' +
    '</div><button class="btn primary block" onclick="G.toArchive()">Return to Archive</button></main>';

  /* ---------- render ---------- */
  function render() {
    const fn = screens[S.screen] || screens.title;
    if (S.caseId) C = CASES[S.caseId];
    try {
      app.innerHTML = fn();
    } catch (e) {
      console.error(e);
      app.innerHTML = '<main class="page"><div class="paper pad"><h3>Something went wrong</h3><p class="small">' + esc(e.message) + '</p><button class="btn primary" onclick="G.go(\'map\')">Back to the map</button> <button class="btn" onclick="G.toArchive()">Archive</button></div></main>';
    }
    document.body.dataset.screen = S.screen;
    setBackdrop();
    afterRender();
  }

  // painted full-screen backdrop behind the page (fades in once the image has loaded)
  function setBackdrop() {
    const el = document.getElementById('backdrop');
    if (!el || !window.ASSETS) return;
    const m = S.screen === 'mini' && C && C.minis[S.sp.m];
    const key = window.ASSETS.backdrop(S.screen, S.caseId || null, m ? (m.kind || 'LAB') : null) || '';
    document.body.classList.toggle('has-bg', !!key);
    if (el.dataset.key === key) return;
    el.dataset.key = key;
    el.classList.remove('show');
    if (!key) return;
    const src = window.ASSETS.bg(key);
    const img = new Image();
    img.onload = () => { if (el.dataset.key !== key) return; el.style.backgroundImage = 'url("' + src + '")'; void el.offsetWidth; el.classList.add('show'); };
    img.src = src;
  }

  function screenSound(prev, cur) {
    if (cur === 'place') sfx({ library: 'enterLibrary', room: 'enterRoom', outside: 'enterOutside', car: 'enterCar' }[placeKind()]);
    else if (cur === 'eyes') sfx('stamp');
    else if (cur === 'court' && prev !== 'court') sfx('gavel');
  }

  const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function afterRender() {
    // screen enter animation only when the screen changes
    ambience(ambienceFor());
    deskAfter();
    if (S.screen === 'intro' && C && (S.sp.panel || 0) >= C.coldOpen.length && UI.stamped !== C.id) { UI.stamped = C.id; setTimeout(() => sfx('stamp'), 250); }
    if (UI.lastScreen !== S.screen) {
      screenSound(UI.lastScreen, S.screen);
      app.classList.remove('enter'); void app.offsetWidth; app.classList.add('enter');
      clearTimeout(UI.enterT); UI.enterT = setTimeout(() => app.classList.remove('enter'), 900);
      UI.lastScreen = S.screen;
    }
    app.querySelectorAll('.cork .ecard, .mini-cards .ecard, .holdbox .ecard').forEach((el, i) => el.style.setProperty('--i', Math.min(i, 14)));
    app.querySelectorAll('.arows .arow, .qs .qbtn, .suspects .scard, .people .ptile, .timeline li').forEach((el, i) => el.style.setProperty('--i', Math.min(i, 14)));
    app.querySelectorAll('.map-svg .mk').forEach((el, i) => el.style.setProperty('--i', i));
    const mw = app.querySelector('.map-wrap');
    if (mw && mw.scrollWidth > mw.clientWidth + 4) mw.scrollLeft = UI.mapScroll != null ? UI.mapScroll : (mw.scrollWidth - mw.clientWidth) * 0.25;
    if (mw) mw.addEventListener('scroll', () => { UI.mapScroll = mw.scrollLeft; }, { passive: true });
    UI.lastAp = S.ap;
    UI.justCleared = null;
    // red string between two connected cards
    if (UI.link && S.screen === 'board') {
      const L = UI.link; UI.link = null;
      const cork = app.querySelector('.cork');
      const ea = cork && cork.querySelector('[data-card="' + L.a + '"]'), eb = cork && cork.querySelector('[data-card="' + L.b + '"]');
      if (ea && eb) {
        const r0 = cork.getBoundingClientRect(), ra = ea.getBoundingClientRect(), rb = eb.getBoundingClientRect();
        const x1 = ra.left - r0.left + ra.width / 2, y1 = ra.top - r0.top + 8, x2 = rb.left - r0.left + rb.width / 2, y2 = rb.top - r0.top + 8;
        const len = Math.hypot(x2 - x1, y2 - y1);
        const svg = '<svg class="string-fx ' + (L.ok ? 'ok' : 'bad') + '" width="' + cork.scrollWidth + '" height="' + cork.scrollHeight + '"><path d="M' + x1 + ' ' + y1 + ' Q' + ((x1 + x2) / 2) + ' ' + (Math.max(y1, y2) + 40) + ' ' + x2 + ' ' + y2 + '" style="--len:' + Math.ceil(len + 80) + ';stroke:' + (L.ok ? (L.color || '#B23A3A') : '#8a8f99') + '"/></svg>';
        cork.insertAdjacentHTML('beforeend', svg);
        if (!L.ok) { ea.classList.add('shake'); eb.classList.add('shake'); }
        else { ea.classList.add('pinned'); eb.classList.add('pinned'); }
      }
    }
    // typewriter for the morning briefing
    if (S.screen === 'brief' && UI.typed !== S.day) {
      UI.typed = S.day;
      const pre0 = (C.dayInfo[S.day] || {}).pre;
      if (pre0 && typeof pre0 === 'object' && /phone/i.test(pre0.title || '')) sfx('phone');
      const el = app.querySelector('.typewrite .speech-text');
      if (el && !reduced()) {
        const full = el.textContent; let i = 0;
        el.textContent = ''; el.classList.add('typing');
        const start = UI.dayCard === S.day ? 1500 : 150;
        const stop = () => { clearInterval(UI.typeT); stopSfx('type'); el.textContent = full; el.classList.remove('typing'); };
        el.closest('.brief').addEventListener('click', stop, { once: true });
        setTimeout(() => { if (el.classList.contains('typing')) sfx('type'); UI.typeT = setInterval(() => { i += 2; el.textContent = full.slice(0, i); if (i >= full.length) stop(); }, 18); }, start);
      }
    }
    if (UI.dayCard === S.day && S.screen === 'brief') {
      clearTimeout(UI.dayT);
      UI.dayT = setTimeout(() => G.skipDayCard(), reduced() ? 600 : 1700);
    }
  }

  /* ---------- public handlers ---------- */
  const G = window.G = {
    go, toast, closeModal, doAction, runAction, retryFrom, api,
    continueGame() { const s = load(SAVE_KEY, null); if (!s) return; S = s; C = CASES[S.caseId]; render(); },
    pickMode(m) {
      S.mode = m;
      if (m === 'team') { if (!S.players.length) G.setPlayers(4); go('team'); } else { S.players = []; go('cases'); }
    },
    setPlayers(n) {
      n = clamp(n, 2, 5);
      const names = ['Nadia', 'Kevin', 'Putri', 'Jason', 'Ayu'];
      const old = S.players;
      const roleSets = {
        2: [['lead', 'records'], ['forensic', 'interviewer']],
        3: [['lead', 'records'], ['forensic'], ['interviewer']],
        4: [['lead'], ['forensic'], ['records'], ['interviewer']],
        5: [['lead'], ['forensic'], ['records'], ['interviewer'], ['deputy']]
      }[n];
      S.players = roleSets.map((roles, i) => ({ name: (old[i] && old[i].name) || names[i], roles }));
      if (S.screen === 'team') render();
    },
    setName(i, v) { S.players[i].name = v.trim() || 'Player ' + (i + 1); save(); },
    startCase,
    introNext() { S.sp.panel = (S.sp.panel || 0) + 1; render(); },
    introSkip() { S.sp.panel = C.coldOpen.length; render(); },
    beginCase() { startDay(1); },
    guide() {
      modal('<h3>How to play</h3><ol class="guide">' + C.guide.map((g) => '<li>' + esc(g) + '</li>').join('') + '</ol><button class="btn primary block" onclick="G.closeModal()">Got it</button>');
    },
    menu() {
      const st = load(SETTINGS_KEY, {});
      modal('<h3>Menu</h3><div class="stack">' +
        '<button class="btn block" onclick="G.guide()">How to play</button>' +
        soundPanel() +
        '<button class="btn block" onclick="G.toggleText()">Text size: ' + (st.big ? 'large' : 'normal') + '</button>' +
        '<button class="btn block" onclick="G.closeModal();G.retryFrom(' + S.day + ')">Restart this day</button>' +
        '<button class="btn block" onclick="G.closeModal();G.toArchive()">Save and quit to archive</button>' +
        '<button class="btn primary block" onclick="G.closeModal()">Close</button></div>');
    },
    settings() {
      const st = load(SETTINGS_KEY, {});
      modal('<h3>Settings</h3><div class="stack">' + soundPanel() +
        '<button class="btn block" onclick="G.toggleText()">Text size: ' + (st.big ? 'large' : 'normal') + '</button>' +
        '<button class="btn block" onclick="G.resetAll()">Erase saved progress</button>' +
        '<button class="btn primary block" onclick="G.closeModal()">Close</button></div>');
    },
    toggleSound() {
      const st = load(SETTINGS_KEY, {}); st.sound = st.sound === false; store(SETTINGS_KEY, st);
      applyVolume(); ambience(ambienceFor()); if (st.sound) sfx('pin');
      const p = modalEl.querySelector('.snd-panel'); if (p) p.outerHTML = soundPanel();
    },
    setVol(k, el) { const st = load(SETTINGS_KEY, {}); st[k] = Number(el.value); store(SETTINGS_KEY, st); el.parentNode.querySelector('output').textContent = st[k] + '%'; applyVolume(); },
    testVol(k) { if (k !== 'amb') sfx('pin'); },
    toggleText() { const st = load(SETTINGS_KEY, {}); st.big = !st.big; store(SETTINGS_KEY, st); applySettings(); closeModal(); },
    resetAll() {
      modal('<h3>Erase saved progress?</h3><p>This removes your save and best ranks on this device. It cannot be undone.</p><div class="row"><button class="btn" onclick="G.closeModal()">Cancel</button><button class="btn primary" onclick="G.doReset()">Erase</button></div>');
    },
    doReset() { localStorage.removeItem(SAVE_KEY); localStorage.removeItem(BEST_KEY); closeModal(); newGame('solo'); go('title'); toast('Progress erased.'); },
    toArchive() { const m = S.mode, p = S.players; newGame(m); S.players = p; go('cases'); },
    pressure(k) {
      const pe = C.pressure[S.day][k];
      pe.fx(api());
      S.flags['pressure' + S.day] = k;
      toast(esc(pe.res || 'Decision made.'));
      save(); render();
    },
    finishForced() { finishCase({ ending: S.forcedEnding }); },
    spot(i) {
      const p = C.places[S.sp.p];
      const s = p.spots[i];
      if (!meets(s.needs)) { toast('Something is here, but you do not know what to look for yet.', 'warn'); return; }
      S.spots[S.sp.p] = S.spots[S.sp.p] || {};
      S.spots[S.sp.p][i] = true;
      const got = s.card ? addCard(s.card, true) : false;
      if (s.flag) S.flags[s.flag] = true;
      const body = '<h3>' + esc(s.n) + '</h3><p>' + esc(s.txt) + '</p>' + (s.card ? cardHTML(s.card, { open: true, reveal: true }) + (got ? '<p class="small ok">Added to the Board.</p>' : '<p class="small muted">Already on the Board.</p>') : '');
      modal(body + '<button class="btn primary block" onclick="G.closeModal()">OK</button>');
      save(); render();
    },
    leave() {
      if (S.screen === 'place') {
        const p = C.places[S.sp.p];
        if (p.mustAll) {
          const vis = p.spots.filter((s) => meets(s.needs));
          const f = S.spots[S.sp.p] || {};
          if (vis.some((s) => !f[p.spots.indexOf(s)])) { toast('Inspect every spot first.', 'warn'); return; }
        }
      }
      leaveAction();
    },
    ask(i) {
      const iv = C.ivs[S.sp.iv];
      const x = iv.qs[i];
      S.asked[S.sp.iv] = S.asked[S.sp.iv] || {};
      const first = !S.asked[S.sp.iv][i];
      S.asked[S.sp.iv][i] = true;
      if (first) {
        (x.gives || []).forEach((id) => addCard(id));
        if (x.flag) S.flags[x.flag] = true;
        if (x.mood) S.moods[S.sp.iv] = x.mood;
        if (x.run) x.run(api());
      }
      S.sp.last = { who: x.who || iv.name, text: typeof x.a === 'function' ? x.a(api()) : x.a };
      if (x.end) S.sp.ended = true;
      save(); render();
    },
    presentPick() {
      const avail = S.cards.filter((id) => S.facedown[id] == null);
      modal('<h3>Present evidence</h3><p class="small muted">Show a card to ' + esc(C.ivs[S.sp.iv].name) + '.</p><div class="cork">' +
        avail.map((id) => cardHTML(id, { click: 'G.present(' + q(id) + ')' })).join('') + '</div><button class="btn block" onclick="G.closeModal()">Cancel</button>');
    },
    present(id) {
      closeModal();
      const iv = C.ivs[S.sp.iv];
      const r = iv.present && iv.present[id];
      const key = 'p:' + id;
      S.asked[S.sp.iv] = S.asked[S.sp.iv] || {};
      if (r && (!r.needs || meets(r.needs))) {
        if (!S.asked[S.sp.iv][key]) {
          (r.gives || []).forEach((c) => addCard(c));
          if (r.mood) S.moods[S.sp.iv] = r.mood;
          if (r.flag) S.flags[r.flag] = true;
          if (r.run) r.run(api());
        }
        S.asked[S.sp.iv][key] = true;
        S.sp.last = { who: r.who || iv.name, text: r.a };
        if (r.end) S.sp.ended = true;
      } else {
        const cur = S.moods[S.sp.iv] || iv.mood;
        const worse = { Calm: 'Guarded', Relieved: 'Guarded', Guarded: 'Nervous', Composed: 'Guarded', Excited: 'Calm', Nervous: 'Hostile', Hostile: 'Hostile', Flat: 'Flat' };
        if (!S.asked[S.sp.iv][key]) S.moods[S.sp.iv] = worse[cur] || cur;
        S.asked[S.sp.iv][key] = true;
        S.sp.last = { who: iv.name, text: iv.noReact || 'I don\'t know what you want me to say about that.' };
      }
      save(); render();
    },
    pickCard(id) {
      if (S.facedown[id] != null) return;
      if (!UI.sel) { UI.sel = id; render(); return; }
      if (UI.sel === id) { UI.sel = null; render(); return; }
      const a = UI.sel; UI.sel = null; UI.hint = null;
      tryConnect(a, id);
    },
    hint() {
      const r = readyPairs();
      if (!r.length) { toast('No connection is ready yet. Find more evidence.'); return; }
      UI.hint = r[0]; S.hints++;
      toast('Two highlighted cards fit together.');
      save(); render();
    },
    foldGoal(open) { S.flags.goalOpen = open; save(); },
    nbTab(t) { UI.nbTab = t; render(); },
    hold(v) { UI.hold = v; render(); },
    briefed() {
      S.pendingReveal.forEach((id) => { delete S.facedown[id]; });
      S.pendingReveal = [];
      S.actor = -1;
      UI.hold = false;
      sfx('flip');
      go('map');
    },
    /* mini-games */
    miniChoice(i) {
      const m = C.minis[S.sp.m];
      const o = m.options[i];
      if (o.ok || m.anyOk) { miniWin(m, { choice: i }); return; }
      miniFail(m, o.fb);
    },
    miniToggle(i) { UI.mini.sel[i] = !UI.mini.sel[i]; render(); },
    miniChoice2(i) { UI.mini.choice2 = i; render(); },
    miniSort(i, j) { UI.mini.sort[i] = j; render(); },
    miniSubmit() {
      const m = C.minis[S.sp.m];
      const st = UI.mini;
      if (m.type === 'multi') {
        const sel = m.items.map((_, i) => !!st.sel[i]);
        const picked = sel.filter(Boolean).length;
        if (m.pick && picked !== m.pick) { toast('Choose exactly ' + m.pick + ' photos. You have ' + picked + '.', 'warn'); return; }
        if (m.choice2 && st.choice2 == null) { toast('Choose an instruction too.', 'warn'); return; }
        if (m.check) { const r = m.check(sel, st.choice2, api()); if (r.ok) miniWin(m, r); else miniFail(m, r.fb); return; }
        const wrong = m.items.filter((o, i) => !!o.ok !== sel[i]);
        if (!wrong.length) miniWin(m, {});
        else miniFail(m, (m.fbFn ? m.fbFn(sel) : null) || (wrong.length + ' choice' + (wrong.length === 1 ? ' is' : 's are') + ' wrong.'));
      } else if (m.type === 'sort') {
        if (m.items.some((_, i) => st.sort[i] == null)) { toast('Sort every item first.', 'warn'); return; }
        const right = m.items.filter((o, i) => st.sort[i] === o.b).length;
        if (right === m.items.length) miniWin(m, {});
        else miniFail(m, right + ' of ' + m.items.length + ' are right.');
      }
    },
    miniHint() {
      const m = C.minis[S.sp.m];
      S.hints++;
      if (m.hintFill && m.type === 'sort') {
        const st = UI.mini;
        const missing = m.items.map((o, i) => i).filter((i) => st.sort[i] !== m.items[i].b);
        missing.slice(0, 1).forEach((i) => { st.sort[i] = m.items[i].b; });
      }
      UI.mini.msg = esc(m.hint);
      save(); render();
    },
    /* court */
    toCourt() {
      if (S.day < C.courtFrom) { toast(ico('lock', '🔒') + ' ' + esc(C.courtLockedWhy || 'Court opens on Day ' + C.courtFrom + '.'), 'warn'); return; }
      modal('<h3>' + esc(C.courtLabel || 'Go to Court') + '?</h3><p>' + esc(C.courtConfirm || 'The investigation ends here. You cannot come back to collect more evidence.') + '</p><div class="row"><button class="btn" onclick="G.closeModal()">Not yet</button><button class="btn primary" onclick="G.closeModal();G.startCourt()">Go</button></div>');
    },
    startCourt() {
      S.apLeftAtCourt = S.ap;
      if (C.courtType === 'plea') {
        UI.court = { step: 'accuse', accused: null, cards: [], stIdx: 0, voted: null };
        go('plea');
        return;
      }
      UI.court = { step: 'accused', accused: null, cards: [], rel: {}, objIdx: 0, objGood: 0, objMsg: '', testIdx: 0, testGood: 0, testified: [] };
      go('court');
    },
    cAccuse(id) { UI.court.accused = id; render(); },
    cStep(s) {
      const ct = UI.court;
      if (s === 'build' && C.trial.wrongSuspect) {
        const sus = C.suspects.find((x) => x.id === ct.accused);
        if (!sus.culprit) { finishCase({ ending: C.trial.wrongSuspect, stamp: 'NOT GUILTY', verdictLine: C.trial.wrongLine(sus) }); return; }
      }
      ct.step = s; render(); window.scrollTo(0, 0);
    },
    cToggle(id) {
      const ct = UI.court;
      const i = ct.cards.indexOf(id);
      if (i >= 0) ct.cards.splice(i, 1);
      else if (ct.cards.length < 4) ct.cards.push(id);
      else toast('Up to 4 cards.', 'warn');
      render();
    },
    // Evidence tab: tap a card or photo to read it, or place it without dragging
    deskOpen(key) {
      if (Date.now() - (UI.dragEnd || 0) < 250) return; // the click that ends a drag
      const p = key[0] === 'p' ? deskPerson(key) : null, id = key.slice(2);
      const on = !!deskState()[key], where = !p && card(id).where;
      modal((p ? '<div class="dk-who">' + portrait(p.n, { big: true }) + '<div><h3>' + esc(p.n) + '</h3><p>' + esc(p.role) + '</p></div></div>' : cardHTML(id, { open: true })) +
        (where ? '<p class="small muted card-where">Found: ' + esc(where) + '</p>' : '') +
        '<div class="row"><button class="btn" onclick="G.closeModal()">Close</button><button class="btn primary" onclick="G.closeModal();G.deskToggle(' + q(key) + ')">' + (on ? 'Take off the board' : 'Put on the board') + '</button></div>');
      sfx('flip');
    },
    deskBar(open) { UI.deskBar = open; const d = app.querySelector('.desk'); if (d) d.classList.toggle('bar-open', open); },
    deskTab(t) { UI.deskTab = t; if (UI.deskPos) UI.deskPos[2] = 0; render(); },
    deskToggle(key) {
      const d = deskState();
      if (d[key]) delete d[key];
      else {
        const v = app.querySelector('.dk-view'), z = deskZoom(), n = Object.keys(d).length % 6;
        deskPut(key, (v ? v.scrollLeft : 0) / z + 24 + n * 22, (v ? v.scrollTop : 0) / z + 24 + n * 26);
        if (deskPhone()) UI.deskBar = false;
      }
      save(); render();
    },
    deskZoom(step) {
      const v = app.querySelector('.dk-view'), a = deskZoom();
      UI.deskZ = clamp(UI.deskZ + step, 0, DESK.zooms.length - 1);
      const r = deskZoom() / a; // keep the middle of the view in place
      UI.deskPos = [(v.scrollLeft + v.clientWidth / 2) * r - v.clientWidth / 2, (v.scrollTop + v.clientHeight / 2) * r - v.clientHeight / 2, app.querySelector('.dk-tray').scrollTop];
      render();
    },
    deskClear() {
      modal('<h3>Clear the board?</h3><p>Everything goes back to the bar on the left. You do not lose any evidence.</p><div class="row"><button class="btn" onclick="G.closeModal()">Cancel</button><button class="btn primary" onclick="G.closeModal();G.deskClearYes()">Clear</button></div>');
    },
    deskClearYes() { S.desk = {}; save(); render(); },
    // read a card in full before adding it to (or taking it out of) the case
    cPeek(id) {
      const ct = UI.court;
      if (!ct) return;
      const inCase = ct.cards.includes(id);
      const full = !inCase && ct.cards.length >= 4;
      const where = C.cards[id] && C.cards[id].where;
      modal(cardHTML(id, { open: true }) +
        (where ? '<p class="small muted card-where">Found: ' + esc(where) + '</p>' : '') +
        (full ? '<p class="small">All 4 slots are full. Remove a card from the case first.</p>' : '') +
        '<div class="row"><button class="btn" onclick="G.closeModal()">Close</button>' +
        (inCase
          ? '<button class="btn primary" onclick="G.closeModal();G.cToggle(' + q(id) + ')">Remove from the case</button>'
          : '<button class="btn primary" ' + (full ? 'disabled' : '') + ' onclick="G.closeModal();G.cToggle(' + q(id) + ')">Add to the case</button>') +
        '</div>');
      sfx('flip');
    },
    cRest() {
      const ct = UI.court;
      ct.cards.forEach((id) => { ct.rel[id] = relOf(id); });
      ct.objQueue = courtObjections(ct);
      ct.objIdx = 0;
      if (ct.objQueue.length) ct.step = 'obj'; else G.cAfterObj();
      render(); window.scrollTo(0, 0);
    },
    cReply(i) {
      const ct = UI.court;
      const o = ct.objQueue[ct.objIdx];
      const ob = C.trial.objections[o.key];
      if (i === ob.best) {
        ct.objGood++;
        if (ob.fixedRel) ct.rel[o.id] = ob.fixedRel;
        ct.objMsg = '✓ ' + esc(ob.goodMsg || 'The jury nods. The card holds.');
        sfx('ok');
      } else {
        ct.rel[o.id] = ob.fixedRel || DROP[ct.rel[o.id]];
        ct.objMsg = '✗ ' + esc(ob.badMsg || 'The defense scores a point. The card is weaker now.');
        sfx('thud');
      }
      render();
    },
    cObjNext() {
      const ct = UI.court;
      ct.objMsg = '';
      ct.objIdx++;
      if (ct.objIdx >= ct.objQueue.length) G.cAfterObj();
      render(); window.scrollTo(0, 0);
    },
    cAfterObj() {
      const ct = UI.court;
      if (S.mode === 'team' && C.trial.testimony) { ct.step = 'test'; ct.testIdx = 0; return; }
      G.cAfterTest();
    },
    cTest(i) {
      const ct = UI.court;
      const p = S.players[ct.testIdx];
      const tq = C.trial.testimony[p.roles[0]];
      if (i === tq.ok) { ct.testGood++; ct.testified.push(ct.testIdx); ct.testMsg = '✓ Correct. That evidence is protected.'; sfx('ok'); }
      else { ct.testMsg = '✗ Not quite. The right answer: ' + esc(tq.opts[tq.ok]); sfx('thud'); }
      render();
    },
    cTestNext() {
      const ct = UI.court;
      ct.testMsg = '';
      ct.testIdx++;
      if (ct.testIdx >= S.players.length) G.cAfterTest();
      render();
    },
    cAfterTest() {
      const ct = UI.court;
      if (C.trial.expert && meets(C.trial.expert.needs)) { ct.step = 'expert'; return; }
      ct.expert = false;
      G.cVerdict();
    },
    cExpert(acc) { UI.court.expert = acc; G.cVerdict(); },
    cVerdict() {
      const ct = UI.court;
      const res = C.trial.evaluate(api(), ct);
      res.apLeft = S.apLeftAtCourt;
      res.testified = ct.testified;
      finishCase(res);
    },
    /* plea */
    pAccuse() { C.pleaAccuse(api(), UI.court); if (S.screen === 'plea') render(); },
    pChoice(c) { UI.court.choice = c; UI.court.step = 'build'; render(); window.scrollTo(0, 0); },
    pBuilt() { C.pleaBuilt(api(), UI.court); render(); window.scrollTo(0, 0); },
    pStep(s) { UI.court.step = s; render(); window.scrollTo(0, 0); },
    pNextSt() { UI.court.stIdx++; render(); },
    pVote(i) {
      const t = load(VOTE_KEY, {});
      t[C.id + i] = (t[C.id + i] || 0) + 1;
      store(VOTE_KEY, t);
      UI.court.voted = i; S.flags.vote = i; render();
    },
    pFinish() { C.pleaFinish(api(), UI.court); },
    missed() {
      const missed = Object.keys(C.cards).filter((id) => !has(id) && C.cards[id].r !== 'R' && C.cards[id].r !== 'X' && !C.cards[id].optional);
      modal('<h3>Missed clues</h3><ul class="plain">' + missed.map((id) => '<li><b>' + esc(card(id).t) + '</b><div class="small muted">' + esc(C.cards[id].where || '') + '</div></li>').join('') + '</ul><button class="btn primary block" onclick="G.closeModal()">Close</button>');
    },
    endDay() {
      if (S.ap > 0) {
        modal('<h3>End the day?</h3><p>You still have ' + S.ap + ' AP. Action points do not carry over.</p><div class="row"><button class="btn" onclick="G.closeModal()">Keep working</button><button class="btn primary" onclick="G.closeModal();G.go(\'dayend\')">End Day</button></div>');
        return;
      }
      go('dayend');
    },
    nextDay() { startDay(S.day + 1); },
    skipDayCard() {
      UI.dayCard = null;
      clearTimeout(UI.dayT);
      const d = document.querySelector('.daycard');
      if (d) { d.classList.add('out'); setTimeout(() => d.remove(), 450); }
    }
  };

  function miniWin(m, r) {
    const a = C.actions.find((x) => x.k === S.sp.a);
    const ap = api();
    if (m.onWin) m.onWin(ap, r);
    (m.gives || []).forEach((id) => addCard(id, true));
    if (m.ded) prove(m.ded);
    sfx(S.sp.m === 'keyfit' ? 'key' : 'ok');
    const got = (m.gives || []).concat(m.extraCards || []);
    UI.mini = null;
    const msg = (typeof m.winText === 'function' ? m.winText(ap, r) : m.winText) || 'Done.';
    modal('<h3>' + esc(m.title) + '</h3><p>' + esc(msg) + '</p>' + got.filter((id) => has(id)).map((id) => cardHTML(id, { open: true, reveal: true })).join('') +
      '<button class="btn primary block" onclick="G.closeModal();G.leave()">Continue</button>', { sticky: true });
    save();
    void a;
  }

  function miniFail(m, fb) {
    const st = UI.mini;
    st.tries++;
    S.miniFails++;
    sfx('thud');
    if (m.tries && st.tries >= m.tries) {
      S.hints += 2;
      const ap = api();
      if (m.onWin) m.onWin(ap, { penalty: true });
      (m.gives || []).forEach((id) => addCard(id, true));
      if (m.ded) prove(m.ded);
      UI.mini = null;
      modal('<h3>' + esc(m.title) + '</h3><p>' + esc(m.giveUpText || 'After three tries, a colleague walks you through it. You get the result, with a small score penalty.') + '</p>' +
        (m.reveal ? '<div class="paper pad info">' + m.reveal + '</div>' : '') +
        '<button class="btn primary block" onclick="G.closeModal();G.leave()">Continue</button>', { sticky: true });
      save();
      return;
    }
    if (m.wrongCost) {
      if (S.ap < m.wrongCost) {
        UI.mini = null;
        modal('<h3>' + esc(m.title) + '</h3><p>' + esc(fb || 'Wrong.') + '</p><p>You have no AP left to try again today. You can retry this test on another day.</p><button class="btn primary block" onclick="G.closeModal();G.leave()">Back to the map</button>', { sticky: true });
        const a = C.actions.find((x) => x.k === S.sp.a);
        if (a) delete S.done[a.k];
        save();
        return;
      }
      S.ap -= m.wrongCost;
      st.msg = '✗ ' + esc(fb || 'Wrong.') + ' <span class="small">Retrying cost ' + m.wrongCost + ' AP.</span>';
    } else {
      st.msg = '✗ ' + esc(fb || 'Not right. Try again.') + (m.tries ? ' <span class="small">Try ' + st.tries + ' of ' + m.tries + '.</span>' : '');
    }
    save(); render();
  }

  function applySettings() {
    const st = load(SETTINGS_KEY, {});
    document.documentElement.classList.toggle('bigtext', !!st.big);
  }

  document.addEventListener('keydown', (e) => {
    const t = e.target;
    if ((e.key === 'Enter' || e.key === ' ') && t && t.getAttribute && t.getAttribute('role') === 'button' && t.tagName !== 'BUTTON') { e.preventDefault(); t.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
  });

  /* ---------- boot ---------- */
  applySettings();
  newGame('solo');
  const saved = load(SAVE_KEY, null);
  if (saved && saved.v === 1 && saved.caseId && CASES[saved.caseId]) {
    // keep the save available for "Continue", but always start at the title screen
    S.mode = saved.mode; S.players = saved.players || [];
  }
  S.screen = 'title';
  render();
  // Re-render title so "Continue" shows correctly without overwriting the save
  window.addEventListener('beforeunload', () => { if (S && S.caseId) save(); });
})();
