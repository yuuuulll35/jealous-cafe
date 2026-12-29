const Play = (() => {
  const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), won = n => Math.round(n).toLocaleString('ko-KR'), any = a => a[Math.floor(Math.random() * a.length)];
  const LEN = 120, KINDS = ['office', 'idol', 'doctor', 'police', 'fire', 'athlete', 'pirate', 'witch', 'knight', 'prince', 'scholar', 'vamp'];
  const BODY = { office: 'bear', idol: 'fox', doctor: 'dog', police: 'tiger', fire: 'redpanda', athlete: 'otter', pirate: 'cat', witch: 'mouse', knight: 'hedgehog', prince: 'lion', scholar: 'deer', vamp: 'penguin' };
  const FOOD = { coffee: 4000, tea: 4500, juice: 5000, cake: 6500, ice: 5500, bento: 9000 };
  const SPOT = {
    flat: { t: [[9, 45], [91, 45], [25, 45], [75, 45]], home: [50, 34], kit: [50, 40], side: 8 },
    wide: { t: [[14, 34], [86, 34], [20, 55.500], [80, 55.500]], home: [50, 32], kit: [50, 38], side: 13 },
    roomy: { t: [[17, 31], [83, 31], [17, 53], [83, 53]], home: [50, 28], kit: [50, 36], side: 15 },
    short: { t: [[23, 27], [71, 27], [23, 44.500], [71, 44.500]], home: [47, 29], kit: [48, 42], side: 20 },
    tall: { t: [[23, 25.500], [75, 25.500], [23, 43], [75, 43]], home: [50, 27], kit: [50, 44], side: 20 }
  };
  const EI = {
    eye: ICON.eye, snack: ICON.cake, praise: `<path d="M0-15l4.500 9.500L15-4 7.500 3.500 9.500 14 0 9-9.500 14-7.500 3.500-15-4-4.500-5.500z" fill="#ffd53d" ${st(2.5)}/>`,
    pat: `<path d="M-10 14V-1q-6-3-4-6t7 1v-6q0-3 2.500-3T-2-12q0-3 2.500-3T3-12q0-2 2.500-2T8-10q0-2 2.200-1.500T12-8V5q0 9-9 9z" fill="#ffe1c4" ${st(2.5)}/><path d="M-2-11v8M3-11v8M8-9v6" ${st(1.8)}/>`,
    excuse: `<path d="M-14-13h28q3 0 3 3V4q0 3-3 3H1l-8 8V7h-7q-3 0-3-3v-14q0-3 3-3z" fill="#fff" ${st(2.5)}/><path d="M7-9q5 7 2 9-3 1-4-2 0-3 2-7z" fill="#6fd0f5" ${st(1.6)}/><path d="M-10-6H0M-10 0h7" ${st(2.5)}/>`, hug: ICON.heart
  };
  let G, S, V, raf = 0, last = 0, held = false, key = [];

  const fresh = () => ({ t: 0, ang: 12, life: 3, money: 0, shown: 0, food: 0, tip: 0, served: 0, eased: 0, miss: 0, why: '', talk: [], log: [12], pops: [], cd: {}, react: null, sulk: 0, over: 0, chat: -1, sec: 0, job: null, at: -1, next: [], pass: [null, null, null, null], carry: '', line: ['', ''], lineT: 0, band: 0, away: 0, sc: null, bag: {}, sold: {}, hot: [0, null], slots: [0, 1, 2, 3].map(i => ({ st: 'none', wait: [0, 0, 4, 8][i] })) });
  const band = a => a < 30 ? 0 : a < 60 ? 1 : a < 85 ? 2 : 3;
  const T = () => V;
  function draw1(k, list) { let b = G.bag[k]; if (!b?.length) { b = G.bag[k] = [...list].sort(() => Math.random() - .5); if (b.length > 1 && b.at(-1)[0] === G.line[0]) b.unshift(b.pop()) } return b.pop() }
  const mutter = b => { const l = draw1('l' + b, V.lines[b]); if (G.ang >= G.hot[0]) G.hot = [G.ang, l]; return l };

  function html(s) {
    S = s; const nm = s.via ? 'NPC' : '주방';
    return `<section class="play">
      <div class="top"><div class="lives" id="lives"></div><div class="clock"><b>TIME</b><div class="tb"><i id="tbar"></i></div><b id="clk"></b></div><button class="rnd" data-act="rest" aria-label="잠깐 멈춤"><svg viewBox="0 0 24 24" fill="#fff"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button></div>
      <div class="stage" id="stage"><div class="cam" id="cam">${wall()}<div id="slots">${[0, 1, 2, 3].map(i => `<button class="slot" data-slot="${i}"></button>`).join('')}</div><div class="srv" id="pc"><img src="${pic('pc_c1')}" alt="점원"><span id="hold"></span></div><div id="fx"></div></div></div>
      <div class="me" id="me"><div class="aura"></div><button class="hero" data-npc="1" aria-label="주방 톡톡 건드리기"><img id="face" src="${pic('nb_calm')}" alt=""></button><div class="fxn" id="fxn"></div>
        <div class="said"><b class="nm2">${nm}</b><p id="said" aria-live="polite"></p></div><div class="mind"><b class="nm2">속마음</b><p id="mind"></p></div>
        <div class="pass" id="pass" role="group" aria-label="배식대">${[0, 1, 2, 3].map(i => `<button data-dish="${i}"></button>`).join('')}</div></div>
      <div class="ease">${Object.entries(EASE).map(([i, e]) => `<button data-ease="${i}"><svg class="ic" viewBox="-20 -20 40 40" aria-hidden="true">${EI[i]}</svg><span>${e.s}</span><u></u></button>`).join('')}</div>
      <aside><div class="money"><span>번 돈</span><b id="won">0</b><em id="gain">코인</em></div>
        <div class="gauge" id="gauge" role="img" aria-label="분노"><div class="tube"><i id="fill"></i>${[85, 60, 30].map((v, i) => `<s style="bottom:${v}%"><em>${['위험', '노려봄', '힐끔'][i]}</em></s>`).join('')}<div class="flame" id="flame">${px(FIRE)}</div></div><span>분노</span></div></aside></section>`;
  }

  const lay = () => { const c = $('#game').classList, e = $('#stage'); return SPOT[c.contains('wide') && e.clientWidth > e.clientHeight * 1.8 ? 'flat' : c.contains('wide') ? 'wide' : c.contains('roomy') ? 'roomy' : e.clientHeight < 560 ? 'short' : 'tall'] };
  const put = (e, [x, y]) => { if (e) { e.style.left = x + '%'; e.style.top = y + '%'; e.style.zIndex = Math.round(y) } };
  function place() {
    if (!$('#slots') || !G) return; const L = lay();
    document.querySelectorAll('.slot').forEach((e, i) => put(e, L.t[i])); stand(); seat();
  }
  const body = e => e.offsetWidth / $('#cam').clientWidth * 100;
  function stand() {
    const L = lay(), e = $('#pc'); if (!e) return; const a = G.at;
    if (a === -1 && G.sc && G.sc.i < 2) { const d = G.sc.i % 2 ? -1 : 1, x = L.t[G.sc.i][0] + d * L.side, gap = body(e) * .66; return put(e, [d * (L.home[0] - x) < gap ? x + d * gap : L.home[0], L.home[1]]) }
    put(e, a === -1 ? L.home : a === 'kit' ? L.kit : [L.t[a][0] + (a % 2 ? -L.side : L.side), L.t[a][1] + 1.500]);
  }
  function walk(to, cb, t = .5) { if (G.at === to) { G.job = null; return cb() } G.at = to; G.job = { t, cb }; Sfx.play('walk'); look(); stand() }
  function look() {
    const e = $('#pc img'); if (!e) return; const a = G.at, m = G.job ? (G.carry ? 'pc_c' : 'pc_w') + (Math.floor(G.t * 7) % 2 + 1) : (G.sulk || G.sc) && a === -1 ? 'pc_wow' : G.chat >= 0 ? 'pc_talk' : a === 'kit' && !G.carry && G.react?.good ? 'pc_soothe' : G.carry ? 'pc_c1' : 'pc_idle';
    const h = $('#hold'); if (h.dataset.m !== G.carry) { h.dataset.m = G.carry; h.innerHTML = G.carry ? plate(G.carry) : '' }
    const u = pic(m); if (e.dataset.s !== u) { e.dataset.s = u; e.src = u } e.style.scale = (G.chat >= 0 && a % 2) || (m === 'pc_soothe') ? '-1 1' : '';
  }

  const plate = m => `<svg viewBox="-24 -24 48 48" aria-hidden="true"><ellipse cy="14" rx="21" ry="7" fill="#fff" ${st(2.5)}/>${icon(m, 0, 0, 1.05)}</svg>`;
  const CALL = .3, HEAT = 1.1, NEED = 2.6, WHY = ['그냥 불러 봤어요', '이름이 뭐예요?', '웃는 얼굴 보려고요', '몇 시에 끝나요?', '잠깐 앉았다 가요', '번호 물어봐도 돼요?', '아까부터 봤는데요', '매일 와도 돼요?', '목소리 듣고 싶어서요', '제 이상형이세요'];
  function hail(i) { const s = G.slots[i]; s.st = 'chat'; s.hp = 1; s.told = 0; float(i, '저기요!', 'hey'); Sfx.play('hey') }
  function guest(i) { const free = KINDS.filter(k => !G.slots.some(s => s.k === k) && BODY[k] !== S.pc.an && BODY[k] !== S.npc.an); Sfx.play('bell'); G.slots[i] = { k: any(free), st: 'order', m: any(Object.keys(FOOD)), hp: 1, cook: 0, wait: 0 } }
  const HOLD = () => 20 - 5 * G.t / LEN;
  const waits = s => s.st === 'order' || s.st === 'wait' || s.st === 'chat';
  const mood = s => !waits(s) ? (s.st === 'eat' || s.st === 'talk' ? '_joy' : '') : s.hp > .5 ? '' : s.hp > .25 ? '_sad' : '_mad';
  function tidy() {
    const e = $('#pc'), f = $('#fx'); if (!e || !f) return; f.insertAdjacentHTML('beforeend', `<div class="gone2" style="left:${e.style.left};top:${e.style.top}">${plate(G.carry)}<b>음식 치움</b></div>`); const n = f.lastChild; setTimeout(() => n.remove(), 1600);
  }
  function lose(i) {
    const s = G.slots[i]; if (s.st !== 'wait') return; const l = G.pass.map((d, n) => [d, n]).filter(([d]) => d?.m === s.m).sort((a, b) => a[0].ok - b[0].ok)[0];
    if (l) G.pass[l[1]] = null; else if (G.carry === s.m) { tidy(); G.carry = ''; look() }
  }
  function back() { if (!G.carry) return; const n = G.pass.indexOf(null); if (n >= 0) G.pass[n] = { m: G.carry, ok: true }; G.carry = '' }
  function empty(i, w) { const s = G.slots[i]; lose(i); s.st = 'none'; s.k = ''; s.wait = w }
  function bye(i) { const e = $('.slot[data-slot="' + i + '"]'), f = $('#fx'); if (!e || !f) return; f.insertAdjacentHTML('beforeend', `<img class="bye ${i % 2 ? 'r' : ''}" style="left:${e.style.left};top:${e.style.top}" src="img/s_${G.slots[i].k}_mad.webp" alt="">`); const n = f.lastChild; setTimeout(() => n.remove(), 1300) }
  function slotArt(s, i) {
    if (s.st === 'none') return `<svg viewBox="16 -4 170 184">${chair(92, 128)}${table(92, 128)}</svg>`;
    const chat = G.chat === i;
    const b = s.st === 'order' ? call(150, 36) : s.st === 'wait' ? bubble(s.m, 150, 36, G.carry === s.m ? { cls: 'hop' } : { ring: '#fff', cls: 'still' }) : chat ? bubble('chat', 150, 36, { ring: '#a6dc1c', cls: 'still' }) : { chat: bubble('chat', 150, 36, { ring: '#ffc22e' }), coin: bubble('coin', 150, 36, { ring: '#ffc22e' }) }[s.st] || '';
    return `<svg viewBox="16 -4 170 184">${chair(92, 128)}<g class="who${mood(s)}">${spr('s_' + s.k + mood(s), 92, 136, .4)}</g>${table(92, 128, ['eat', 'chat', 'talk'].includes(s.st) ? s.m : '')}</svg>${b && `<svg class="balloon" viewBox="16 -4 170 184">${b}</svg>`}${todo(s, chat)}`;
  }
  const call = (x, y) => `<g class="bob"><path d="${drop(x, y, 27, 45, 27)}" fill="#ff6fa8" ${st(2.5)}/><path d="M${x} ${y - 15}V${y + 3}M${x} ${y + 14}v.1" stroke="#fff" stroke-width="8" stroke-linecap="round"/></g>`;
  function verb(s, chat) { if (s.st === 'wait' && G.carry) return G.carry === s.m ? '가져다주기' : ''; return chat ? '붙잡힘' : { order: '주문 받기', chat: '받아주기', coin: '돈 받기' }[s.st] || '' }
  function todo(s, chat) { const a = verb(s, chat), b = a || { wait: '기다리는 중', eat: '먹는 중' }[s.st]; return b ? `<b class="todo${a ? '' : ' idle'}${chat && a ? ' end' : ''}">${b}${waits(s) ? '<u><i class="pv"></i></u>' : ''}</b>` : '' }
  function drawSlots() {
    document.querySelectorAll('.slot').forEach((e, i) => {
      const s = G.slots[i], c = G.chat === i, v = verb(s, c), k = [s.st, s.k, s.m, mood(s), c, v].join();
      if (key[i] !== k) { key[i] = k; e.innerHTML = slotArt(s, i); e.setAttribute('aria-label', `${i + 1}번 자리${s.st === 'wait' ? ' ' + MENU[s.m] + ' 기다리는 손님' : ''} ${v || { eat: '먹는 중', none: '빈자리', wait: '' }[s.st] || ''}`) }
      if (waits(s)) { const h = Math.ceil(s.hp * 100); if (e.hp !== h || !e.pv?.isConnected) { e.pv = e.querySelector('.pv'); e.hp = h; if (e.pv) { e.pv.style.transform = `scaleX(${h / 100})`; e.pv.style.background = h > 50 ? '#4fc94c' : h > 25 ? '#ffa02e' : '#f0214c' } } }
    });
    document.querySelectorAll('.pass button').forEach((e, i) => {
      const d = G.pass[i], ok = !!d?.ok, k = d ? d.m + ok : ''; if (e.dataset.k !== k) { e.dataset.k = k; e.className = d ? ok ? 'ok' : 'raw' : ''; e.disabled = !ok; e.innerHTML = d ? plate(d.m) + (ok ? '<b>집기</b>' : '<b>멈춤</b>') : ''; e.setAttribute('aria-label', d ? MENU[d.m] + (ok ? ' 집기' : ' 주방이 삐져서 멈춤') : '빈 칸') }
    });
  }
  function float(i, t, c = '') { const life = c === 'hey' ? 2000 : 1100; const e = $('.slot[data-slot="' + i + '"]'), f = $('#fx'); if (!e || !f) return; f.insertAdjacentHTML('beforeend', `<b class="fl ${c}" style="left:${e.style.left};top:${e.style.top}">${t}</b>`); const n = f.lastChild, h = n.offsetWidth / 2 + 8, x = n.offsetLeft; n.style.left = Math.max(h, Math.min(f.clientWidth - h, x)) + 'px'; setTimeout(() => n.remove(), life) }
  function earn(i, n, tip) { Sfx.play(tip && n < 3000 && G.chat === i ? 'tip' : 'coin'); G.money += n; G[tip ? 'tip' : 'food'] += n; float(i, '+' + won(n), tip ? 'tip' : ''); const m = $('.money'); if (m) { $('#gain').textContent = '+' + won(n); m.classList.remove('hit'); void m.offsetWidth; m.classList.add('hit') } }

  function leaveChat() { if (G.chat < 0) return; const s = G.slots[G.chat]; if (s.st === 'talk') { s.st = 'chat'; s.wait = 14 } G.chat = -1; G.away = 1.400; look() }
  const stuck = () => { if (G.chat < 0) return false; float(G.chat, '아직 안 놔줘요', 'out'); Sfx.play('dull'); return true };
  const busy = f => { if (!G.job && !stuck()) return false; if (G.next.length < 2) G.next.push(f); return true };
  const shutd = () => !G || G.over || G.sc || G.closed;
  function pick(n) {
    if (shutd()) return; if (!G.pass[n]?.ok && !G.job && G.chat < 0) return; Sfx.play('tap'); if (busy(() => pick(n))) return;
    walk('kit', () => { const d = G.pass[n]; if (d?.ok) { G.pass[n] = G.carry ? { m: G.carry, ok: true } : null; G.carry = d.m; Sfx.play('grab') } look(); paint() });
  }
  function tap(i) {
    if (shutd()) return; Sfx.play('tap'); if (G.chat === i) return void stuck(); if (busy(() => tap(i))) return;
    const s = G.slots[i]; if (s.st === 'none' || s.st === 'eat' || s.st === 'wait' && !G.carry) return;
    walk(i, () => {
      if (s !== G.slots[i]) return look();
      if (s.st === 'order') { const n = G.pass.indexOf(null); if (n >= 0) { s.st = 'wait'; meet('order'); Sfx.play('order'); s.hp = Math.min(1, s.hp + .2); G.pass[n] = { m: s.m, ok: false }; if (G.sulk) Play.tell('주방이 삐져서 요리가 멈췄어요') } }
      else if (s.st === 'coin') { earn(i, 1000, true); setTimeout(() => raf && Sfx.play('door'), 320); empty(i, 1.800); meet('coin') }
      else if (s.st === 'wait' && G.carry) { if (G.carry === s.m) serve(i); else { s.hp = Math.max(.05, s.hp - .12); float(i, '이거 안 시켰어요', 'out'); Sfx.play('no') } }
      else if (s.st === 'chat') { s.st = 'talk'; Sfx.play('flirt'); float(i, draw1('why', WHY.map(w => [w]))[0], 'hey'); G.chat = i; G.sec = 0; if (!G.sulk) { G.line = mutter(Math.max(1, band(G.ang))); G.lineT = 2.600; words() } }
      look();
    });
  }
  function serve(i) { const s = G.slots[i]; G.carry = ''; Sfx.play('plate'); setTimeout(() => raf && !held && Sfx.play('munch'), 700); s.st = 'eat'; s.wait = 3.500; G.served++; G.sold[s.m] = (G.sold[s.m] || 0) + 1; meet('serve'); earn(i, FOOD[s.m]) }

  function react(face, line, t = 2.200, good = true) { G.react = { face, t, good }; say(line, t); mark(good ? 'love' : 'anger') }
  function say(line, t = 2.600) { G.line = line; G.lineT = t; words() }
  function mark(k) { const e = $('#fxn'); if (!e) return; e.innerHTML = Array.from({ length: 6 }, (_, i) => `<i class="${k}" style="--x:${(i - 2.5) * 5}rem;--d:${i % 3 * .12}s">${k === 'love' ? px(HEART) : px(FIRE)}</i>`).join('') }
  function ease(id) {
    if (shutd()) return; if (G.cd[id] > 0) return Sfx.play('dull'); const e = EASE[id]; if (e.pay && G.money < e.pay) { Sfx.play('no'); return Play.tell('간식 살 돈이 모자라요') }
    if (stuck()) { if (G.next.length < 2) G.next.push(() => ease(id)); return } back(); G.next = [];
    walk('kit', () => {
      let v = e.v[band(G.ang)]; if (e.luck) v = Math.random() < e.luck ? v : -10; if (T().weak === id) v = Math.max(20, Math.abs(v) * 1.500);
      G.cd[id] = e.cd; if (e.pay) G.money -= e.pay;
      if (v > 0) { G.eased++; G.sulk = 0; react(e.face, draw1('e' + id, V.ease[id]), 2.600); Sfx.play(id) } else { react('mad', draw1('no', V.no), 2.200, false); Sfx.play('no') }
      G.ang = Math.max(0, G.ang - v); look(); if (G.ang >= 100) burst(); paint();
    }, .2);
  }
  function poke() { if (shutd() || G.react) return; Sfx.play('tap'); if (G.sulk) return say(draw1('sulk', V.sulk)); if (G.ang > 60) return react('mad', draw1('no', V.no), 1.600, false); react(any(['wow', 'wink', 'shy']), draw1('poke', V.poke), 1.800) }

  function add(n) { G.ang = Math.max(0, G.ang + n) }
  const MEET = { order: 2, serve: 4, coin: 1 };
  function meet(k) { if (!G.sulk && !(G.pop > 0)) add(MEET[k] * (1 + G.t / LEN * .5) * V.rate) }
  function burst() {
    const i = G.chat, out = i >= 0 && S.type !== 'sulk', s = G.slots[i]; G.life = Math.max(0, G.life - 1); G.pops.push(Math.min(1, G.t / LEN)); G.ang = 100; G.chat = -1; G.job = null; back(); G.react = null;
    if (i >= 0 && !out && s.st === 'talk') { s.st = 'coin'; s.wait = 14 }
    const k = out ? S.go[(G.pops.length - 1) % S.go.length] : 0; if (!out || k !== 2) G.at = -1; G.next = []; stand(); look(); say(draw1('burst', V.burst), 3); mark('anger'); Sfx.play('burst'); hearts3(true); banner(G.life || out ? '삐졌다!' : '파업!');
    if (out) { G.sc = { t: 0, i, k, n: 0 }; stand(); look() } else { G.pop = 1.800; if (!G.life) { G.over = 2.200; G.why = 'strike' } } paint();
  }
  function scene(dt) {
    const c = G.sc, L = lay(), stage = $('#cam'), i = c.i, e = $('#go'), R = i % 2; c.t += dt; if (!stage) return;
    const at = n => c.n < n && (c.n = n), pose = k => { const m = $('#go img'), u = pic('go_' + k); if (m && m.dataset.s !== u) { m.dataset.s = u; m.src = u } };
    if (c.t >= 1 && at(1)) {
      stage.insertAdjacentHTML('beforeend', `<div class="srv go" id="go" style="left:${L.kit[0]}%;top:${L.kit[1] + 6}%;z-index:90"><img src="${pic('go_w1')}" alt="출동한 주방"></div>`); $('#go').offsetWidth; $('#go').ontransitionend = seat;
      const hug = c.k === 2, [x, y] = L.t[i], n = $('#go'); n.style.left = x + (R ? -1 : 1) * (L.side + (hug ? body(n) * .46 : 0)) + '%'; n.style.top = y + 1.800 + '%';
      stage.style.transformOrigin = `${x + (R ? -L.side : L.side) * .5}% ${y - 6}%`; stage.classList.add('zoom');
    }
    if (c.n === 1 || c.home) { pose('w' + (Math.floor(c.t * 7) % 2 + 1)); const f = Math.floor(c.t * 3.5); if (f !== c.f) { c.f = f; Sfx.play('step') } }
    if (e) e.firstChild.style.scale = c.home ? (R ? '1 1' : '-1 1') : R ? '1 1' : '-1 1';
    if (c.t >= 1.700 && at(2)) { pose(c.k); $('#stage').insertAdjacentHTML('beforeend', '<div class="shout" id="out"><p></p><p><b>속마음</b><span></span></p></div>'); say(V.goSay(c.k), 9); if (c.k === 3) $('#go').classList.add('jab'); Sfx.play('go' + c.k) }
    if (c.t >= 4 && at(3)) { bye(i); float(i, '쫓겨남', 'out'); Sfx.play('door'); empty(i, 3); key[i] = '' }
    if (c.t >= 4.700 && at(4)) { c.home = 1; $('#out')?.remove(); stage.classList.remove('zoom'); if (e) { e.style.left = L.kit[0] + '%'; e.style.top = L.kit[1] + 6 + '%' } G.at = -1; stand(); look() }
    if (c.t >= 5.300) { e?.remove(); G.sc = null; stand(); look(); if (!G.life) { G.over = 2.200; G.why = 'strike'; banner('파업!') } else { Sfx.play('sulk'); G.ang = 40; G.sulk = 6; say(draw1('sulk', V.sulk), 4) } }
    paint();
  }
  function banner(t, c = '') { $('.ban')?.remove(); $('.play')?.insertAdjacentHTML('beforeend', `<div class="ban ${c}"><strong>${t}</strong></div>`); const e = $('.ban'); setTimeout(() => e?.remove(), 1700) }
    function miss(i) {
    G.miss++; G.life = Math.max(0, G.life - .5); bye(i); empty(i, 2); float(i, '그냥 갔다', 'out'); hearts3(true);
    if (!G.life) { G.over = 2.200; G.why = 'broke'; G.chat = -1; G.sulk = 0; G.react = null; say(V.broke, 4); banner('파산!', 'blue'); Sfx.play('close') }
    else { if (!G.sulk && !(G.pop > 0)) say(draw1('miss', V.miss), 2.600); Sfx.play('miss'); banner('손님 놓침!', 'blue thin') }
  }
  function hearts3(hit) { const e = $('#lives'); if (e) { e.innerHTML = [1, 2, 3].map(i => px(i <= G.life ? HEART : i - .5 <= G.life ? HALF : LOST, hit && i === Math.floor(G.life) + 1 ? 'brk' : '')).join(''); e.setAttribute('role', 'img'); e.setAttribute('aria-label', `하트 ${G.life}칸 남음`) } }

  function face() {
    if (G.sc || G.pop > 0) return 'burst'; if (G.over) return G.why === 'broke' ? 'cry' : 'turn'; if (G.react) return G.react.face; if (G.sulk) return G.sulk % 3 < .7 ? 'turn' : 'back'; if (G.away > 0) return band(G.ang) > 1 ? 'pout' : 'cook';
    const b = band(G.ang), f = T().faces[b], side = typeof G.at === 'number' && G.at >= 0 ? 'LR'[G.at % 2] : '';
    if (G.at === 'kit' && b < 2) return 'happy';
    if (b === 0 && G.chat < 0 && G.t % 7 < 2.500) return 'cook';
    return f + (side && ['calm', 'peek', 'mad', 'pout'].includes(f) ? side : '');
  }
  const WHEN = ['평온할 때', '질투할 때', '손님이 플러팅할 때', '달래 줬을 때', '폭발했을 때', '삐졌을 때', '문 닫을 때'];
  function hear() { const [a, b] = G.line, w = G.over ? 6 : G.sc || G.pop > 0 || G.ang >= 100 ? 4 : G.sulk ? 5 : G.react ? 3 : G.chat >= 0 ? 2 : band(G.ang) ? 1 : 0; if (a && !G.talk.some(x => x.a === a && x.b === b)) G.talk.push({ w, a, b, face: pic('nb_' + face()) }) }
  function seat() {
    const o = $('#out'), n = $('#go img'), st = $('#stage'); if (!o || !n || !G.sc) return; const s = st.getBoundingClientRect(), g = n.getBoundingClientRect(), w = o.offsetWidth, h = o.offsetHeight, i = G.sc.i, R = i % 2, side = $('#game').classList.contains('wide') && lay().t[i][1] > 50, gap = 20, near = $('#game').classList.contains('wide') ? .14 : .3;
    const end = Math.min(s.bottom, $('#pass').getBoundingClientRect().top, $('.ease').getBoundingClientRect().top) - s.top - 10, mid = g.left - s.left + g.width / 2, top = g.top - s.top, fit = (v, a, b) => Math.max(a, Math.min(v, b));
    const x = side ? (R ? g.left - s.left - w - gap : g.right - s.left + gap) : fit(mid - w * (R ? 1 - near : near), 10, s.width - w - 10), y = fit(side ? top + g.height * .55 - h / 2 : top + g.height + gap - 6, 8, end - h);
    o.className = 'shout ' + (side ? R ? 'r' : 'l' : 'u'); o.style.left = x + 'px'; o.style.top = y + 'px'; o.style.setProperty('--t', (side ? top + g.height * .55 - y : mid - x) + 'px');
  }
  function aloud() { const e = $('#out'); if (!e || e.dataset.l === G.line[0]) return; e.dataset.l = G.line[0]; e.firstChild.textContent = G.line[0]; e.lastChild.lastChild.textContent = G.line[1]; e.lastChild.hidden = !G.line[1]; seat() }
  function words() { aloud(); const a = $('#said'), b = $('#mind'); if (!a) return; if (a.textContent !== G.line[0]) { hear(); a.textContent = G.line[0]; b.textContent = G.line[1]; for (const e of [a, b]) { const p = e.parentNode; p.classList.remove('new'); void p.offsetWidth; p.classList.add('new') } } b.parentNode.hidden = !G.line[1] }

  const was = new WeakMap();
  function set(e, k, v) { let m = was.get(e); if (!m) was.set(e, m = {}); if (m[k] === v) return; m[k] = v; if (k === 'text') e.textContent = v; else if (k === 'class') e.className = v; else if (k.startsWith('aria')) e.setAttribute(k, v); else e.style.setProperty(k, v) }
  function paint() {
    const me = $('#me'); if (!me) return; const f = $('#face'), src = pic('nb_' + face()), b = G.sc || G.pop > 0 ? 3 : G.sulk || G.over ? 1 : band(G.ang);
    if (f.dataset.s !== src) { f.dataset.s = src; f.src = src; f.classList.remove('sw'); void f.offsetWidth; f.classList.add('sw') }
    set(me, 'class', 'me b' + (G.react?.good ? 0 : b) + (G.pop > 0 || G.sc?.t < 1 ? ' pop3' : '') + (G.sc && G.sc.t >= 1 ? ' gone' : '') + (G.sulk ? ' away' : '')); set(me.firstElementChild, '--a', (Math.round(G.ang / 4) / 25).toFixed(2));
    const v = Math.min(100, G.ang), q = Math.round(v * 2) / 2; set($('#fill'), 'height', q + '%'); set($('#flame'), 'bottom', Math.max(7, q) + '%');
    const g = $('#gauge'); set(g, 'class', 'gauge b' + band(G.ang) + (G.chat >= 0 ? ' up' : '')); set(g, 'aria-label', '분노 ' + ['평온', '힐끔', '노려봄', '위험'][band(G.ang)]);
    G.shown += (G.money - G.shown) * .2; if (Math.abs(G.money - G.shown) < 30) G.shown = G.money; set($('#won'), 'text', won(G.shown));
    
    const l = Math.max(0, Math.ceil(LEN - G.t)); set($('#clk'), 'text', Math.floor(l / 60) + ':' + String(l % 60).padStart(2, '0')); set($('#tbar'), 'transform', `scaleX(${Math.max(0, 1 - G.t / LEN).toFixed(3)})`);
    document.querySelectorAll('.ease button').forEach(e => { const c = G.cd[e.dataset.ease] || 0; set(e.lastChild, 'transform', `scaleY(${(c / EASE[e.dataset.ease].cd).toFixed(2)})`); if (e.cool !== c > 0) e.classList.toggle('cool', e.cool = c > 0) });
    drawSlots();
  }

  const tune = () => Sfx.mood(band(G.ang), G.over ? .12 : G.sc || G.pop > 0 ? .25 : G.sulk ? .5 : 1);
  const said = ([a, b]) => `“${esc(a)}”${b ? `</p><p class="inner"><i>속마음</i>${esc(b)}` : ''}`;
  function shutter(k, img, title, text, more = '') { $('.play')?.insertAdjacentHTML('beforeend', `<div class="shutdown ${k}" role="status">${k === 'broke' ? '<i>압류</i><i>압류</i><i>압류</i><i>압류</i>' : k ? Array.from({ length: 28 }, (_, i) => `<u style="--x:${(i * 37 + 4) % 100}%;--d:${(.5 + i * 7 % 10 * .09).toFixed(2)}s;--r:${i * 53 % 360}deg;--c:${['#ffd34d', '#fff', '#c21e6e', '#8be0c4'][i % 4]}"></u>`).join('') : ''}<div class="card"><img src="${pic(img)}" alt=""><h2>${title}</h2><p>${text}</p>${more}</div></div>`) }
  function step(dt) {
    if (G.end) { if ((G.end -= dt) <= 0) { G.end = 0; stop(); Play.done() } return }
    tune(); if (G.sc) return scene(dt); G.t += dt; if (LEN - G.t < 10 && !G.over && Math.ceil(LEN - G.t) !== Math.ceil(LEN - G.t + dt)) Sfx.play('tick'); if (G.pop > 0) { G.pop -= dt; if (G.pop <= 0 && !G.over) { Sfx.play('sulk'); G.ang = 40; G.sulk = S.type === 'sulk' ? 9 : 6; say(draw1('sulk', V.sulk), 4) } }
    if (G.over) { G.over -= dt; if (G.over <= 0) { G.over = 0; stop(); G.closed = true; Sfx.boil(0); Sfx.tune(''); if (G.why !== 'broke') Sfx.play('close'); const k = G.why === 'broke'; G.shut = performance.now(); shutter(k ? 'broke' : '', k ? 'nb_cry' : 'nb_back', k ? '파산!' : '파업!', k ? said(V.broke) : said(G.end1 = G.line[0] ? [...G.line] : V.sulk[0]), Play.btn('end', '결과 보기')) } return paint() }
    if (G.t >= LEN) { G.closed = true; G.shut = performance.now(); G.end = 4; Sfx.boil(0); Sfx.tune(''); Sfx.play('done'); const [a, b] = G.win = draw1('win', V.win); G.talk.push({ w: 6, a, b, face: pic('nb_shy') }); return shutter('fine', 'nb_shy', '영업 성공!', said([a, b]), `<strong><span>${won(G.money)}</span><small>코인 벌었어요</small></strong>`) }
    for (const k in G.cd) G.cd[k] = Math.max(0, G.cd[k] - dt);
    if (G.job) { G.job.t -= dt; look(); if (G.job.t <= 0) { const j = G.job; G.job = null; j.cb(); if (!G.job && G.next.length) G.next.shift()() } }
    if (G.react && (G.react.t -= dt) <= 0) { G.react = null; look() } if (G.away > 0) G.away -= dt;
    if (G.sulk > 0 && !(G.pop > 0) && (G.sulk = Math.max(0, G.sulk - dt)) === 0) { say(V.back); Sfx.play('calm') }
    if (!(G.pop > 0) && !G.sulk && G.pass.some(d => d && !d.ok)) { for (const d of G.pass) if (d) d.ok = true; Sfx.play('ready'); if (!G.react && G.chat < 0) say(draw1('ready', V.ready)) }
    G.slots.forEach((s, i) => {
      if (waits(s)) { const was = s.hp; if (!(i === G.at && G.job) && (s.hp -= dt / HOLD() * (s.st === 'wait' && G.carry === s.m ? .4 : 1)) <= 0) miss(i); else if (was > .25 && s.hp <= .25) Sfx.play('huff'); return }
      s.wait -= dt; if (s.wait > 0 || i === G.chat || i === G.at && G.job) return;
      if (s.st === 'none') guest(i); else if (s.st === 'eat') { if (Math.random() < CALL) hail(i); else { s.st = 'coin'; s.wait = 14 } } else if (s.st === 'coin') empty(i, 2);
    });
    if (G.over) return paint();
    if (G.chat >= 0) {
      const i = G.chat, s = G.slots[i]; G.sec += dt; s.told += dt; if (Math.floor(G.sec) > Math.floor(G.sec - dt)) earn(i, 300 * Math.floor(G.sec), true);
      if (s.told >= NEED) { leaveChat(); earn(i, 1000, true); empty(i, 1.800); meet('coin'); if (!G.sulk && !(G.pop > 0)) say(V.long); if (G.next.length) G.next.shift()() }
    }
    if (!(G.pop > 0) && !G.sulk) {
      if (G.chat >= 0) add(10 * HEAT * (1 + G.t / LEN * .5) * T().rate * (S.type === 'smile' && G.ang > 50 ? 1.300 : 1) * dt); else add(-1.500 * dt);
      const b = band(G.ang); G.lineT -= dt; if (!G.react && (b > G.band || G.lineT <= 0)) say(mutter(b), 3.400); if (b > G.band && b > 1) Sfx.play(b > 2 ? 'danger' : 'glare'); G.band = b;
      if (G.ang >= 100) burst();
    }
    if (G.t / 2 > G.log.length) G.log.push(Math.min(100, G.ang));
    Sfx.boil(G.over || G.sulk ? 0 : .02 + G.ang / 100 * .2); if (G.closed !== true) paint();
  }
  function loop(n) { const dt = Math.max(0, Math.min(.1, (n - last) / 1000)); last = n; if (!held) step(dt); if (raf) raf = requestAnimationFrame(loop) }
  function stop() { cancelAnimationFrame(raf); raf = 0; Sfx.boil(0) }
  function start(s) {
    S = s; V = Ooc.voice(s.type, s.mine); G = fresh(); key = []; held = false; G.line = V.lines[0][0]; G.lineT = 3; Sfx.tune('play'); guest(0); guest(1);
    hearts3(); place(); look(); words(); paint(); if (Play.auto) { last = performance.now(); raf = requestAnimationFrame(loop) }
  }
  function result() {
    if (!G) return null; const n = G.pops.length, broke = G.why === 'broke', diary = { a: V.log[G.why === 'strike' || n > 2 ? 2 : n ? 1 : 0], b: V.erase[n % V.erase.length], tag: '쓰다 지운 말', face: pic('nb_calm') };
    const last = broke ? V.broke : G.win || (G.why ? G.end1 : 0) || G.hot[1] || V.lines[0][0];
    return { ...G, talks: [...WHEN.map((n, w) => [n, G.talk.filter(x => x.w === w)]).filter(x => x[1].length), ['영업일지', [diary]]], count: G.talk.length + 1, over: !!G.why, word: last[0], inner: last[1], broke };
  }
  return { html, voice: () => V, start, stop, place, tap, pick, ease, poke, step, paint, words, result, auto: true, pause(v) { held = v; if (v) { Sfx.boil(0); Sfx.mood(0, .5) } }, get G() { return G } };
})();
