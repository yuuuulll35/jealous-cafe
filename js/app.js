{
  const $ = (s, e = document) => e.querySelector(s), won = n => n.toLocaleString('ko-KR');
  const TYPES = {
    stare: { n: '눈으로 죽임', d: '말없이 쳐다봐요. 눈빛에 약해요.' }, hide: { n: '속으로 삭임', d: '화가 천천히 올라요. 간식에 약해요.' }, loud: { n: '대놓고 티냄', d: '빨리 화내요. 포옹에 약해요.' },
    smile: { n: '웃으며 처리', d: '반을 넘기면 두 배로 화나요. 칭찬에 약해요.' }, sulk: { n: '삐짐', d: '손님을 쫓지 않고 등을 돌려요. 쓰담에 약해요.' }
  };
  const AN = Ooc.AN, EYES = Ooc.EYES, GO = Ooc.GO;
  const FUR = [['기본', ''], ['흰색', '#ffffff'], ['크림', '#fbe9c4'], ['베이지', '#e2c49c'], ['갈색', '#9a6440'], ['회색', '#9a9ea8'], ['검정', '#4a424a'], ['금색', '#f2bd3e'], ['주황', '#f58a3c'], ['분홍', '#ffa0c2'], ['하늘', '#8fd3f7'], ['보라', '#b795ec']];
  const APR = [['파랑', '#3c63f0'], ['주황', '#ff8a2e'], ['분홍', '#ff6fa8'], ['초록', '#66b84a'], ['검정', '#4a424a']];
  const GOD = [() => '손님 옆에 서서 빤히 노려봐요.', () => '아직 안 끝난 손님에게 계산서를 내밀어요.', who => `손님 앞에서 ${who} 끌어안아요.`, () => '손님에게 냥펀치를 날려요.', () => '상냥하게 인사하면서 돌려보내요.', () => '이 테이블만 영업이 끝났다고 알려요.', () => '손님 자리에 같이 앉아 버려요.'];
  const CATS = [['an', '동물'], ['fur', '털색'], ['eye', '눈'], ['ap', '앞치마'], ['type', '질투'], ['go', '출동']];
  const BASE = { type: 'stare', go: [1, 0, 5], pc: { an: 'rabbit', fur: 2, eye: 0, ap: 1 }, npc: { an: 'wolf', fur: 5, eye: 2, ap: 0 } };
  const S = { scr: 'title', cat: 'an', who: 'pc', ooc: 'ask', err: '', copied: '', parts: ['', ''], half: 0, raw: '', mine: null, via: false, snd: true, seen: false, best: 0, ...structuredClone(BASE) };
  const KEY = 'jealous-cafe';
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ snd: S.snd, seen: S.seen, best: S.best })) } catch { } };
  function recall() { let v; try { v = JSON.parse(localStorage.getItem(KEY)) } catch { } if (v && typeof v === 'object') { S.snd = v.snd !== false; S.seen = !!v.seen; S.best = +v.best || 0 } keep() }
  function fresh() {
    Object.assign(S, structuredClone(BASE), { raw: '', mine: null, err: '', copied: '', parts: ['', ''], half: 0, via: false, ooc: 'ask', who: 'pc', cat: 'an' });
    clearTimeout(warmT); run++; for (const k in LOOK) delete LOOK[k]; Object.assign(LOOK, FIRST); for (const k in PICS) delete PICS[k];
  }
  function adopt(raw) {
    const r = Ooc.parse(raw); if (r.error) return r.error; const m = r.data; S.raw = raw; S.mine = m; S.via = true; S.ooc = 'ok'; S.err = ''; S.edit = false; S.half = 0;
    if (m.pc) S.pc = { ...S.pc, ...m.pc }; if (m.npc) S.npc = { ...S.npc, ...m.npc }; if (m.type) S.type = m.type;
    S.go = [...new Set([...m.go.map(g => g[0]).filter(g => g !== null), ...BASE.go, 2, 3])].slice(0, 3); return '';
  }
  const said = () => Ooc.voice(S.type, S.via ? S.mine : null);
  const game = $('#game'); 

  const P = '#8a1f55', k = (w = 2.4) => `stroke="${P}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const face = i => `<circle r="17" fill="#ffe9cf" ${k()}/>` + ['<circle cx="-7" cy="-1" r="4" fill="#4a2036"/><circle cx="7" cy="-1" r="4" fill="#4a2036"/><circle cx="-5.600" cy="-2.500" r="1.300" fill="#fff"/><circle cx="8.400" cy="-2.500" r="1.300" fill="#fff"/>', '<circle cx="-7" cy="0" r="2" fill="#4a2036"/><circle cx="7" cy="0" r="2" fill="#4a2036"/>', '<path d="M-12-3h9M3-3h9" stroke="#4a2036" stroke-width="3" stroke-linecap="round"/><path d="M-10.500-2h6a3 3.500 0 0 1-6 0zM4.500-2h6a3 3.500 0 0 1-6 0z" fill="#4a2036"/>', '<path d="M-11 1q4-6 8 0M3 1q4-6 8 0" fill="none" stroke="#4a2036" stroke-width="2.800" stroke-linecap="round"/>', '<path d="M-11-2l8 2M11-2l-8 2" stroke="#4a2036" stroke-width="2.800" stroke-linecap="round"/>'][i] + '<path d="M-3 7q3 3 6 0" fill="none" stroke="#4a2036" stroke-width="2" stroke-linecap="round"/><g fill="#ff9cb8"><circle cx="-11" cy="6" r="2.500"/><circle cx="11" cy="6" r="2.500"/></g>';
  const apron = c => `<path d="M-7-16h14l1 10q9 2 9 6v14q0 3-3 3h-28q-3 0-3-3V0q0-4 9-6z" fill="${c}" ${k()}/><path d="M-7-15q0-4 7-4t7 4" fill="none" ${k()}/><path d="M-7 4H7v7q0 2-2 2H-5q-2 0-2-2z" fill="#fff" fill-opacity=".45" ${k(1.800)}/>`;
  const blob = c => `<defs><linearGradient id="rb"><stop stop-color="#ff9cc4"/><stop offset=".5" stop-color="#ffe27a"/><stop offset="1" stop-color="#8fd8ff"/></linearGradient></defs><path d="M0-17q5 0 7 4 6-1 8 4t-2 8q3 5-1 9t-8 2q-4 6-9 3-5 1-7-3-6 0-7-6 0-4 3-6-2-5 2-9t8-3q2-3 6-3z" fill="${c || 'url(#rb)'}" ${k()}/><path d="M-8-7q2-4 6-4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
  const GI = [
    `<path d="M-17 0Q0-16 17 0 0 16-17 0z" fill="#fff" ${k()}/><circle r="6.500" fill="#4a2036"/><path d="M-16-11L16-5" ${k(4)}/>`,
    `<path d="M-11-17h22v33l-4-3-3.500 3-3.500-3-3.500 3-3.500-3-4 3z" fill="#fff" ${k()}/><path d="M-6-10H6M-6-4H6" stroke="#ff9cc4" stroke-width="3" stroke-linecap="round"/><circle cx="4" cy="4" r="4" fill="#ffd53d" ${k(1.800)}/>`,
    `<path d="M0 15C-25-2-16-16-7-16q5 0 7 6 2-6 7-6C16-16 25-2 0 15z" fill="#ff6fa8" ${k()}/><path d="M-9-9q2-3 5-2" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    `<g fill="#ffc27a" ${k()}><ellipse cy="6" rx="11" ry="9"/><circle cx="-12" cy="-4" r="4.500"/><circle cx="-4.500" cy="-11" r="4.500"/><circle cx="4.500" cy="-11" r="4.500"/><circle cx="12" cy="-4" r="4.500"/></g>`,
    `<circle r="16" fill="#ffe27a" ${k()}/><path d="M-9-3q3-5 6 0M3-3q3-5 6 0" fill="none" ${k(2.600)}/><path d="M-8 4h16q-2 8-8 8t-8-8z" fill="#fff" ${k()}/>`,
    `<path d="M-16-5h7L9-14v26L-9 5h-7z" fill="#ff7a8f" ${k()}/><path d="M-11 5l3 11h5L-6 6" fill="#fff" ${k()}/><path d="M14-7q5 6 0 12" fill="none" ${k(3)}/>`,
    `<path d="M-11-17h22v18h-22z" fill="#ffd97a" ${k()}/><path d="M-14 0h28v7h-28z" fill="#ffb84a" ${k()}/><path d="M-11 7v10M11 7v10" ${k(3.400)}/>`];
  const CI = { an: `<path d="M-14-3L-13-16-4-11H4L13-16 14-3q3 17-14 17T-14-3z" fill="#ffc27a" ${k()}/><circle cx="-6" cy="0" r="2.200" fill="#4a2036"/><circle cx="6" cy="0" r="2.200" fill="#4a2036"/><path d="M-3 5q3 3 6 0" fill="none" ${k(2)}/>`, fur: blob(''), eye: face(0), ap: apron('#ff8a2e'), type: `<path d="M-13-4h26v9q0 10-10 10h-6q-10 0-10-10z" fill="#ff7fb0" ${k()}/><path d="M-15-4q2-8 15-8t15 8z" fill="#c9f03a" ${k()}/><circle cy="-14" r="3" fill="#ffd53d" ${k(2)}/>`, go: GI[5] };
  const vi = (g, c = 'ic') => `<svg class="${c}" viewBox="-20 -20 40 40" aria-hidden="true">${g}</svg>`;
  const MI = { chat: ICON.chat, dress: apron('#ffb03a'), play: `<path d="M-11-15L15 0-11 15z" fill="#fff" ${k(5)}/>`, copy: `<path d="M-13-15H6v22h-19z" fill="#fff" ${k()}/><path d="M-7-9h19v24H-7z" fill="#ffe27a" ${k()}/><path d="M-2-2h9M-2 4h9M-2 10h5" ${k(2)}/>`, heart: GI[2] };

  const pop = (t, c = '') => `<span class="pop ${c}">${t}</span>`;
  const rain = t => `<span class="rain" aria-label="${t}">${[...t].map((c, i) => `<i aria-hidden="true" class="r${i % 5}">${c}</i>`).join('')}</span>`;
  const btn = (go, t, c = '', i = '') => `<button class="jelly ${c}" data-go="${go}">${i ? vi(MI[i]) : ''}<span>${t}</span></button>`;
  const act = (a, t, c = '', i = '') => `<button class="jelly ${c}" data-act="${a}">${i ? vi(MI[i]) : ''}<span>${t}</span></button>`;
  const snd = () => `<button class="rnd" data-act="snd" aria-pressed="${S.snd}" aria-label="소리 ${S.snd ? '끄기' : '켜기'}"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="#fff"/>${S.snd ? '<path d="M16.500 9q2 3 0 6M19 6.500q4 5.500 0 11"/>' : '<path d="M17 9.500l5 5M22 9.500l-5 5"/>'}</svg></button>`;
  const how = () => `<button class="rnd" data-act="how" aria-label="하는 법"><b>?</b></button>`;
  const head = (t, up) => `<header class="awn"><button class="rnd" data-go="${up || 'title'}" aria-label="${up ? '뒤로' : '처음으로'}"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5l-7 7 7 7"/></svg></button><h2 class="rib"><span>${t}</span></h2>${snd()}</header>`;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  function okPage() {
    const m = S.mine, look = w => `${AN[w.an]}, ${FUR[w.fur][0]}`, L = m.lines, best = L[2][0] || L[1][0] || L[3][0] || L[0][0], n = L.flat().length + m.go.length + Object.values(m.ease).flat().length + m.sulk.length + m.ready.length + m.no.length + m.poke.length + m.miss.length + m.broke.length + m.win.length;
    const row = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
    const old = k => LOOK[k + 'ok'] === JSON.stringify([wear(k), '']) || !LOOK[k + 'ok'] && same(S[k], BASE[k]) ? '' : 'class="old"';
    return `<section class="page ooc">${head('답변이 왔어요')}<div class="body"><article class="card id"><div class="pair"><figure class="p"><img ${old('pc')} src="${LOOK.pc}" alt=""><figcaption>${pop('PC')}${look(S.pc)}</figcaption></figure>${vi(GI[2], 'ht')}<figure class="n"><img ${old('npc')} src="${LOOK.npc}" alt=""><figcaption>${pop('NPC')}${look(S.npc)}</figcaption></figure></div>
        <dl>${row('질투', TYPES[S.type].n)}${S.type === 'sulk' ? '' : row('출동', S.go.map(i => GO[i]).join(', '))}${best ? row('한 말', esc(best[0])) + (best[1] ? row('속마음', esc(best[1])) : '') : ''}</dl>
        <p class="note">${m.lost.length ? `답에 없는 ${m.lost.join(', ')} 항목은 기본값으로 채웠어요.` : `대사 ${n}개를 모두 받았어요.`}</p></article>
        <div class="foot">${btn('dress', '꾸미러 가기', 'xl')}<div class="links"><button data-act="ooc0">다시 받기</button><button data-act="write">내용 고치기</button></div></div></div></section>`;
  }
  Play.btn = btn;
  const tall = v => Math.max(4, Math.round(v * .6 / 4) * 4), heat = v => v < 30 ? '#ffd34d' : v < 60 ? '#ffa02e' : v < 85 ? '#ff6338' : '#f0214c';
  const V = {
    title: () => {
      const slip = (go, t, i, c = '') => `<button class="slip ${c}" data-go="${go}">${px(i)}<span>${t}</span></button>`;
      return `<section class="title"><div class="tools">${how()}${snd()}</div>
      <div class="hatch"><div class="note1 a"><b>오늘의 메뉴</b>아메리카노<br>홍차<br>딸기 케이크</div><div class="note1 z"><b>주방 알림</b>점원과 잡담 금지<br>3초 넘으면 유료</div><h1><img src="img/logo.png" alt="JEALOUS CAFE"></h1><div class="win"><div class="hang">${px(PLADLE)}${px(PPAN)}<i></i>${px(PPAN)}${px(PLADLE)}</div><img id="peep" src="img/x_nb_calm.png" alt="배식구 너머로 노려보는 늑대"></div><p class="bub" id="bub">손님, 거기까지만 하시죠</p>
      <img class="p" data-look="p" src="img/x_pc_big.png" alt="케이크를 든 토끼 점원"><img class="g" data-look="g" src="img/x_prince_big.png" alt="점원에게 작업 거는 사자 왕자"><div class="wink">${px(HEART)}${px(HEART)}${px(HEART)}</div></div>
      <div class="desk"><div class="slips">${slip('dress', '직접<br>만들기', PAPRON)}${slip('ooc', 'OOC로<br>만들기', PCHAT, 'main')}</div></div><small class="by">@gimgane051407</small></section>` },

    ooc: () => S.ooc === 'ok' ? okPage() : S.ooc === 'write' ? `<section class="page ooc write">${head('답변 넣기')}<div class="body"><div class="card paper"><label for="ans">${S.half ? `${3 - S.half}번 답을` : '채팅에서 받은 답을'} 여기에 붙여 넣어 주세요</label><textarea id="ans" spellcheck="false" autocomplete="off" maxlength="20000" placeholder="캐릭터 PC: 토끼 / 크림 / 단추눈&#10;캐릭터 NPC: 늑대 / 회색 / ㅍㅍ눈&#10;질투 유형: 속으로 삭임&#10;...">${esc(S.raw)}</textarea><p class="err" id="err" role="alert">${esc(S.err)}</p></div><div class="foot">${act('take', '이 답변으로 하기', 'xl')}<div class="links"><button data-act="ooc0">돌아가기</button><button data-act="wipe">모두 지우기</button></div></div></div></section>`
      : `<section class="page ooc">${head('OOC로 만들기')}<div class="body"><ol class="steps card"><li><b>1</b><p>질문지 복사하기<small>${S.copied ? `${S.copied.slice(-1)}번을 복사했어요` : '둘로 나눠서 보내요'}</small></p><span class="duo">${act('copy1', '1번', S.copied.includes(1) ? 'pale' : 'yel')}${act('copy2', '2번', S.copied.includes(2) ? 'pale' : 'yel')}</span></li><li><b>2</b><p>채팅에 보내기<small>캐릭터가 답을 써 줘요</small></p><span class="chat" aria-hidden="true"><i>질문지</i><i>답변</i></span></li><li><b>3</b><p>받은 답 넣기<small>${S.half ? `이제 ${3 - S.half}번 답을 넣어요` : '답이 올 때마다 넣어요'}</small></p>${act('paste', '붙여넣기')}</li></ol><div class="foot"><div class="links"><button data-act="write">직접 입력하기</button><button data-act="peek">질문지 보기</button></div></div></div></section>`,

    dress: () => {
      const c = S.cat, w = S[S.who], npc = S.who === 'npc', T = TYPES[S.type], L = said(), nm = S.via ? { pc: 'PC', npc: 'NPC' } : { pc: '점원', npc: '주방' };
      const cell = (a, on, n) => `<button class="cell" ${a} aria-pressed="${on}"><span>${n}</span></button>`, list = (k, a) => a.map((n, i) => cell(`data-w="${k}:${i}"`, w[k] == i, n));
      const G = {
        an: () => Object.entries(AN).map(([i, n]) => cell(`data-w="an:${i}"`, w.an === i, n)),
        fur: () => list('fur', FUR.map(f => f[0])), eye: () => list('eye', EYES), ap: () => list('ap', APR.map(a => a[0])),
        type: () => Object.entries(TYPES).map(([i, t]) => cell(`data-set="type:${i}"`, S.type === i, t.n)),
        go: () => GO.map((n, i) => cell(`data-pick="${i}"`, S.go.includes(i), n))
      }[c]();
      const cats = CATS.filter(([i]) => npc ? i !== 'go' || S.type !== 'sulk' : i !== 'go' && i !== 'type');
      const tip = { type: '질투할 때의 성격', go: '질투가 폭발하면 손님을 이렇게 내보내요' }[c], n = S.go.length, last = S.go.at(-1);
      const about = c === 'type' ? [T.n, T.d] : c !== 'go' ? null : S.warn === 'many' ? ['세 가지를 다 골랐어요', '고른 것을 한 번 더 누르면 뺄 수 있어요.'] : S.warn || !n ? [`${3 - n}가지를 더 골라 주세요`, '세 가지를 골라야 영업을 시작할 수 있어요.'] : [GO[last], GOD[last](S.via ? 'PC를' : '점원을')];
      const say = esc(!npc ? '오늘도 잘 부탁해!' : c === 'go' ? S.go.length ? L.goSay(S.go.at(-1))[0] : '...' : c === 'type' ? L.lines[1][0][0] : L.lines[0][0][0]);
      const doll = (k, x) => `<button class="doll ${x}" data-set="who:${k}" aria-pressed="${S.who === k}"><img src="${LOOK[k + (S.who === k ? '' : 'back')]}" alt="" decoding="sync"><span>${nm[k]}</span>${S.who === k ? `<q class="say">${say}</q>` : ''}</button>`;
      return `<section class="page dress">${head('꾸미기', S.via && 'ooc')}<div class="stagebox ${S.who}">${doll('pc', 'p')}${doll('npc', 'n')}</div>
      <div class="closet"><div class="whos" role="group" aria-label="누구를 꾸밀지 고르기">${['pc', 'npc'].map(k => `<button data-set="who:${k}" aria-pressed="${S.who === k}">${nm[k]}<i> 꾸미기</i></button>`).join('')}</div>
      <div class="cats">${cats.map(([i, n]) => `<button data-set="cat:${i}" aria-pressed="${c === i}">${vi(CI[i])}<span>${n}</span></button>`).join('')}</div><div class="rack">${tip ? `<h2 class="ask">${tip}${c === 'go' ? `<b aria-label="세 가지 중 ${n}가지 고름">${n}/3</b>` : ''}</h2>` : ''}<div class="grid n${G.length}">${G.join('')}</div>${about ? `<p class="about${S.warn ? ' warn' : ''}" role="status"><b>${about[0]}</b>${about[1]}</p>` : ''}</div>${btn('play', '영업 시작', 'xl', 'play')}</div></section>` },

    play: () => Play.html(S),

    load: () => '',

    end: () => {
      const g = Play.G; if (g.fresh === undefined) { g.prev = S.best; g.fresh = g.prev > 0 && g.money > g.prev; if (g.money > S.best) { S.best = g.money; keep() } }
      const r = Play.result(), sulk = S.type === 'sulk', n = r.pops.length, L = r.log.map(v => Math.max(0, Math.min(100, v))); if (L.length < 2) L.push(L[0]);
      r.marks = r.pops.map(p => { const i = Math.max(1, Math.min(L.length - 1, Math.round(p * 60))); L[i] = 100; return i / (L.length - 1) * 100 }); r.flow = L; r.peak = Math.round(Math.max(...L));
      r.gap = r.fresh ? `<s>지난 </s>최고보다 +${won(r.money - r.prev)}` : r.prev > r.money ? `최고 기록까지 ${won(r.prev - r.money)}코인` : '';
      r.stats = [[r.served, '서빙', vi(ICON.coffee)], [r.eased, '달램', vi(MI.heart)], [r.miss, '놓침', px(LOST, 'ic')]];
      r.title = !r.over ? '영업 마감' : r.broke ? '가게 파산' : '주방 파업'; r.npc = pic('nb_' + (!r.over ? 'shy' : r.broke ? 'cry' : 'turn')); r.tint = !r.over ? '#ffd15c' : r.broke ? '#a5c8f5' : '#c3a5f0'; r.shut = r.over ? '폐점' : '마감'; r.sum = won(r.money);
      r.boom = n ? `질투로 ${n}번 ${sulk ? '파업' : '폭발'}` : '한 번도 폭발 안 함'; S.paper = r;
      const at = L.map((v, i) => `${(i / (L.length - 1) * 100).toFixed(1)} ${(100 - v).toFixed(1)}`).join('L');
      return `<section class="page end">${head(r.title)}<div class="body"><div class="boss" style="background:${r.tint}"><div class="quote"><b>오늘의 한마디</b><strong>${esc(r.word)}</strong>${r.inner ? `<span class="inner"><i>속마음</i>${esc(r.inner)}</span>` : ''}<button class="more" data-act="talks">대사 ${r.count}개 보기<svg viewBox="0 0 9 15" aria-hidden="true"><path d="M2 2l5.500 5.500L2 13"/></svg></button></div><img src="${r.npc}" alt=""></div>
      <div class="sum"><p><i>오늘 매출</i> ${r.fresh ? '<em>최고 기록</em>' : ''}${r.gap ? `<span>${r.gap}</span>` : ''}</p><b><span>${r.sum}</span><small>코인</small></b></div>
      <div class="rage"><h3><b>${r.boom}</b><span>최고 분노 ${r.peak}%</span></h3><div class="plot" role="img" aria-label="영업 동안의 분노. 최고 ${r.peak}%, ${n}번 폭발"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="hot" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100"><stop stop-color="#f0214c"/><stop offset=".5" stop-color="#ff8a3a"/><stop offset="1" stop-color="#ffd98a"/></linearGradient></defs><path d="M0 0H100M0 50H100" stroke="#f3c6d8" vector-effect="non-scaling-stroke"/><path d="M0 100L${at}L100 100z" fill="url(#hot)"/><path d="M${at}" fill="none" stroke="#5b1d42" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>${r.marks.map(x => `<i style="left:${x.toFixed(1)}%">${px(FIRE)}</i>`).join('')}</div><p><span>오픈</span><span>${r.shut}</span></p></div>
      <ul class="cnt">${r.stats.map(([v, l, g], i) => `<li${i > 1 && v ? ' class="bad"' : ''}>${g}<b>${v}</b><span>${l}</span></li>`).join('')}</ul>
      <div class="acts">${btn('play', '다시 하기', 'xl', 'play')}${act('save', '이미지 저장', 'yel')}</div></div></section>` }
  };

  function draw() {
    Play.stop(); $('.tell')?.remove(); game.innerHTML = V[S.scr](); game.append(cover); if (S.scr !== 'dress' && S.scr !== 'ooc') hush(); size(); if (S.scr === 'play') Play.start(S);
    if (S.scr === 'dress' || S.scr === 'ooc' && S.ooc === 'ok') dolls();
    clearTimeout(peep.t); idle(); if (S.scr === 'ooc' && S.ooc === 'write' && matchMedia('(pointer:fine)').matches) $('#ans').focus();
  }
  const PEEP = { p: ['shy', '...왜 봐. 일해.'], g: ['madR', '손님, 거기까지만 하시죠'], l: ['calmL', '앞치마 잘 어울리네.'], r: ['madR', '손님, 거기까지만 하시죠'], c: ['calm', '...길다.'], ooc: ['happy', '내 얘기 하러 가?'], dress: ['shy', '예쁘게 입혀 줘.'], play: ['fury', '저 손님 또 왔네.'] };
  let peepT;
  function peep(k) { if (!PEEP[k]) return; const e = $('#peep'); if (!e || e.dataset.k === k) return; e.dataset.k = k; e.src = `img/x_nb_${PEEP[k][0]}.png`; $('#bub').textContent = PEEP[k][1]; e.classList.remove('sw'); void e.offsetWidth; e.classList.add('sw') }
  function idle() { clearInterval(peepT); if (S.scr !== 'title') return; let i = 0; peep('r'); peepT = setInterval(() => peep(['l', 'r', 'c', 'p', 'g'][i++ % 5]), 2600) }
  game.addEventListener('pointermove', e => { if (S.scr !== 'title') return; clearInterval(peepT); const b = e.target.closest('[data-look],.slip'), r = game.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; peep(b ? b.dataset.look || b.dataset.go : x < .4 ? 'l' : x > .6 ? 'r' : 'c'); clearTimeout(peep.t); peep.t = setTimeout(idle, 4000) });
  const FIRST = { pc: `img/d_pc.webp`, npc: `img/d_npc.webp`, pcback: `img/d_pc_back.webp`, npcback: `img/d_npc_back.webp` }, LOOK = { ...FIRST };
  let kit, warmT, prep = 0;
  const tools = () => kit ??= new Promise((ok, no) => document.head.append(Object.assign(document.createElement('script'), { src: 'doll/doll.js', onload: () => ok(), onerror() { kit = null; this.remove(); no(new Error('doll')) } })));
  const wear = k => ({ an: S[k].an, fur: FUR[S[k].fur][1], eye: +S[k].eye, ap: APR[S[k].ap][1] }), same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function still(k, v, mood) {
    const w = S[k], b = BASE[k]; if (same(w, b)) return mood === v ? FIRST[k + v] : '';
    return !mood && !w.fur && +w.eye === b.eye && +w.ap === b.ap ? `doll/look/${k}_${w.an}.webp` : '';
  }
  const cover = Object.assign(document.createElement('div'), { className: 'cover', hidden: true, innerHTML: '<div class="chip"><span role="status">로딩 중</span><div class="bar run"><i></i></div></div>' });
  let coverT, since = 0;
  const hush = () => { clearTimeout(coverT); cover.hidden = true; cover.querySelector('.bar').classList.add('run'); cover.querySelector('i').style.width = '' };
  function wait(ms) { clearTimeout(coverT); if (cover.hidden) coverT = setTimeout(() => { cover.hidden = false; since = performance.now() }, ms) }
  function ready() { clearTimeout(coverT); if (!cover.hidden) coverT = setTimeout(hush, Math.max(0, 250 - (performance.now() - since))) }
  let run = 0;
  const spot = (k, v) => S.scr === 'dress' ? (S.who === k) === !v && $('.dress .' + k[0] + ' img') : !v && $('.pair .' + k[0] + ' img');
  async function dolls() {
    const me = ++run, on = S.scr === 'dress', o = S.who === 'pc' ? 'npc' : 'pc'; clearTimeout(warmT); prep++;
    const list = (on ? [[S.who, ''], [o, 'back'], [o, ''], [S.who, 'back']] : [['pc', ''], ['npc', '']]).map(([k, v]) => {
      const w = wear(k); if (v) w.eye = 0;
      const mood = v || (!on || k !== 'npc' ? '' : S.cat === 'type' ? S.type : S.cat === 'go' && S.go.length ? 'g' + S.go.at(-1) : '');
      return { k, v, w, mood, n: k + v, id: JSON.stringify([w, mood]) };
    });
    const need = list.slice(0, 2).filter(j => LOOK[j.n + 'ok'] !== j.id), last = need.at(-1);
    if (last) wait(on ? 350 : 0); else ready();
    for (const j of list) {
      if (LOOK[j.n + 'ok'] === j.id) continue;
      const load = async u => { const m = new Image(); m.src = u; await m.decode(); return u }, s = still(j.k, j.v, j.mood);
      try {
        const u = await (s ? load(s) : Promise.reject()).catch(async () => { await tools(); if (me === run) return load(await Doll(j.k, j.w, j.mood)) });
        if (me !== run) return; LOOK[j.n] = u; LOOK[j.n + 'ok'] = j.id; const e = spot(j.k, j.v); if (e) { e.src = u; e.classList.remove('old') }
      } catch { if (me !== run) return; $('.pair .' + j.k[0] + ' img')?.classList.remove('old'); if (on && !j.v && S.who === j.k) tell('인형을 불러오지 못했어요. 잠시 뒤 다시 골라 주세요') }
      if (j === last) ready();
    }
    warmT = setTimeout(async () => { try { if (on) { await tools(); if (me !== run) return; await Doll(S.who, wear(S.who), ''); if (me !== run) return } await sprites(); if (on && !navigator.connection?.saveData) for (const a in AN) { if (me !== run || S.scr !== 'dress') return; await tools(); await Doll.load(a) } } catch { } }, 1500);
  }
  const todo = () => ['pc', 'npc'].filter(k => !same(S[k], BASE[k]));
  const kept = new Map();
  async function sprites(tick) {
    const me = ++prep, who = todo(), got = {}, side = n => n.startsWith('pc_') ? 'pc' : 'npc'; if (who.length) await tools(); const list = who.length ? Doll.names.filter(n => who.includes(side(n)) && !(/^go_\d/.test(n) && !S.go.includes(+n.slice(3)))) : [], all = list.length;
    const make = async n => { const u = await Doll.sprite(n, wear(side(n))), m = new Image(); m.src = u; await m.decode().catch(() => { }); kept.set(n, m); return u };
    let n = 0; const work = async () => { while (list.length && me === prep) { const k = list.shift(); got[k] = await make(k); if (me === prep) tick?.(++n / all); else return; if (!tick) await new Promise(ok => later(ok)) } }; await Promise.all(tick ? [work(), work(), work()] : [work()]); if (me !== prep) return false;
    for (const k in PICS) delete PICS[k]; Object.assign(PICS, got); return true;
  }
  const later = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 2500 }) : setTimeout(f, 600);
  const got = {}, grab = (n, fast) => got[n] ??= new Promise(ok => { const m = new Image(); if (!fast) m.fetchPriority = 'low'; m.onload = () => m.decode().then(ok, ok); m.onerror = () => { delete got[n]; ok() }; m.src = `img/${n}.webp`; got['=' + n] = m });
  const mine = r => (r === 'pc' ? [...'c1 c2 w1 w2 idle talk wow soothe'.split(' ').map(i => 'pc_' + i)] : [...'calm cook calmL calmR happy peek mad pout back burst chin cry eat fury madL madR melt peekL peekR poutL poutR relax shy turn wink wow'.split(' ').map(i => 'nb_' + i), ...'w1 w2 0 1 2 3 4 5 6'.split(' ').map(i => 'go_' + i)]);
  const GUESTS = 'office idol doctor police fire athlete pirate witch knight prince scholar vamp'.split(' ');
  async function guests() { for (const m of ['', '_joy', '_sad', '_mad']) await Promise.all(GUESTS.map(i => grab('s_' + i + m))) }
  const basics = () => { const t = todo(); guests(); return Promise.all([...GUESTS.map(i => grab('s_' + i, true)), ...['pc', 'npc'].filter(r => !t.includes(r)).flatMap(r => mine(r).map(n => grab(n, true)))]) };
  async function open() {
    run++; clearTimeout(warmT); Play.stop(); Sfx.tune(''); S.scr = 'load'; const i = cover.querySelector('i'), bar = i.parentNode; for (const e of game.children) e.inert = e !== cover; bar.classList.remove('run'); i.style.width = 0; cover.hidden = true; clearTimeout(coverT); coverT = setTimeout(() => { cover.hidden = false }, 150);
    try { await Promise.race([basics(), new Promise(ok => setTimeout(ok, 6000))]);  let ok = false; while (!ok && S.scr === 'load') ok = await sprites(v => { i.style.width = v * 100 + '%' }); if (S.scr !== 'load') return; i.style.width = '100%'; }
    catch (e) { for (const k in PICS) delete PICS[k]; if (S.scr !== 'load') return; S.scr = 'play'; draw(); first(); return tell('이 기기에서는 기본 모습으로 영업해요') }
    if (S.scr !== 'load') return; S.scr = 'play'; draw(); Sfx.play('start'); first();
  }
  const first = () => { if (!S.seen) { S.seen = true; keep(); ACT.how() } };
  function size() {
    const w = game.clientWidth, h = game.clientHeight; if (!w || !h) return;
    const wide = w > h * 1.12, u = wide ? Math.min(Math.min(w, 1280) / 1080, h / 660) : Math.min(w / 390, h / 810);
    document.documentElement.style.fontSize = 10 * Math.max(wide ? .6 : .84, Math.min(1.7, u)) + 'px';
    game.classList.toggle('wide', wide); game.classList.toggle('tall', !wide);
    game.classList.toggle('roomy', wide || w / u > 620 && h > 660); if (S.scr === 'play') Play.place();
  }
  const PAGES = ['title', 'ooc', 'dress', 'play', 'end'];
  function show(i) {
    if (!PAGES.includes(i) || i === 'end' && !Play.result()) i = 'title'; $('.how')?.remove(); prep++;
    if (i === 'title') fresh(); if (i === 'play') return open(); S.scr = i; Sfx.tune('cafe'); draw(); if (i === 'end') { born = performance.now(); Sfx.play(S.paper.fresh ? 'record' : 'print') }
  }
  function go(i) {
    if (i === 'dress') { if (S.scr === 'title') { S.via = false; S.who = 'pc'; S.cat = 'an' } if (S.scr === 'ooc') { S.via = true; S.who = 'pc'; S.cat = 'an' } }
    else if (i === 'play' && S.scr === 'dress' && S.type !== 'sulk' && S.go.length < 3) { S.who = 'npc'; S.cat = 'go'; S.warn = 'few'; Sfx.play('no'); draw(); return $('.about').scrollIntoView({ block: 'nearest' }) }
    if (i === 'play' && S.go.length < 3) S.go = [...new Set([...S.go, ...BASE.go])].slice(0, 3); const old = S.scr; show(i);
    try { history[old === 'play' || old === 'load' || i === 'title' ? 'replaceState' : 'pushState'](null, '', '#' + i) } catch { }
  }
  function tell(t, fx) {
    if (fx) Sfx.play(fx);
    $('.tell')?.remove(); game.insertAdjacentHTML('beforeend', `<p class="tell" role="status">${t}</p>`);
    const g = game.getBoundingClientRect(), s = game.querySelector('.play .stage')?.getBoundingClientRect(), a = game.querySelector('.page .foot,.closet>.jelly,.page .acts')?.getBoundingClientRect(), e = $('.tell'), w = e.offsetWidth / 2 + 12;
    if (s) { const m = game.querySelector('.money').getBoundingClientRect(), side = m.left - g.left - g.width / 2 > w; e.style.bottom = 'auto'; e.style.top = Math.max(0, (side ? s.top : m.bottom) - g.top) + 12 + 'px' }
    else if (a && a.top - g.top > g.height * .45) e.style.bottom = g.bottom - a.top + 14 + 'px';
    clearTimeout(tell.t); tell.t = setTimeout(() => $('.tell')?.remove(), 2600);
  }
  const shut = () => { $('.how')?.remove(); Play.pause(false) };
  const modal = (t, h) => { $('.how')?.remove(); Play.pause(true); game.insertAdjacentHTML('beforeend', `<div class="how" role="dialog" aria-modal="true" aria-label="${t}"><div class="card"><h2 class="rib"><span>${t}</span></h2>${h}</div></div>`); $('.how .jelly').focus() };
  async function toClip(t) {
    try { await navigator.clipboard.writeText(t); return true } catch { }
    const a = document.createElement('textarea'); a.value = t; a.readOnly = true; a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(a); a.select(); a.setSelectionRange(0, t.length); let ok = false; try { ok = document.execCommand('copy') } catch { } a.remove(); return ok;
  }
  function take(t, all) {
    const { data: d, error } = Ooc.parse(t); if (error) { S.raw = t; S.err = error; S.ooc = 'write'; Sfx.play('no'); return draw() }
    if (all || d.first && d.second) S.parts = [t, '']; else S.parts[d.first ? 0 : 1] = t;
    const sum = S.parts.filter(Boolean).join('\n\n'), m = Ooc.parse(sum).data; S.err = '';
    if (all || m.first && m.second) adopt(sum); else { S.half = m.first ? 1 : 2; S.ooc = 'ask'; S.raw = ''; S.mine = null }
    Sfx.play('record'); draw();
  }
  async function copy(n) { const ok = await toClip(Ooc.PROMPTS[n - 1]); if (!ok) return peek(n); S.copied += n; Sfx.play('ok'); if (S.scr === 'ooc' && !$('.how')) draw() }
  const peek = n => modal(`질문지 ${n}번`, `<textarea class="full" readonly aria-label="질문지 ${n}번">${esc(Ooc.PROMPTS[n - 1])}</textarea><div class="two">${act('peek' + (3 - n), `${3 - n}번 보기`, 'yel')}${act('shut', '닫기', 'pale')}</div>`);
  const ACT = {
    snd(b) { S.snd = Sfx.on = !S.snd; keep(); b.outerHTML = snd(); Sfx.play('ok') }, shut,
    rest() { if (!Play.G || Play.G.over || Play.G.closed) return; modal('잠깐 멈춤', `<div class="menu">${act('shut', '계속하기', '', 'play')}${btn('play', '처음부터 다시', 'yel')}<button class="jelly pale" data-act="mute"><span>소리 ${S.snd ? '끄기' : '켜기'}</span></button><button class="jelly pale" data-go="title"><span>그만하고 나가기</span></button></div>`) },
    mute(b) { S.snd = Sfx.on = !S.snd; keep(); b.innerHTML = `<span>소리 ${S.snd ? '끄기' : '켜기'}</span>`; Sfx.play('ok') },
    how() { modal('하는 법', `<ul>${[[vi(ICON.juice), '<b>주문</b>손님을 눌러 주문을 받으면 배식대에 음식이 나와요'], [vi(ICON.cake), '<b>서빙</b>음식을 집어 시킨 손님에게 가져다줘요'], [vi(ICON.chat), '<b>부르는 손님</b>다 먹고 괜히 부르는 손님은 받아 줘야 계산해요. 말이 끝날 때까지 못 움직이고 질투가 확 올라요'], [vi(MI.heart), '<b>달래기</b>주방이 삐지면 음식이 안 나와요. 표정을 보고 아래 버튼으로 달래요'], [px(LOST), '<b>하트</b>주방이 삐지면 한 칸, 손님이 떠나면 반 칸 잃어요']].map(([i, t]) => `<li><div class="pic">${i}</div><p>${t}</p></li>`).join('')}</ul>${act('shut', S.scr === 'play' ? '영업 시작' : '알겠어요')}`) },
    copy1: () => copy(1), copy2: () => copy(2), peek1: () => peek(1), peek2: () => peek(2),
    talks() { const d = S.paper; modal('오늘 한 말', `<div class="talks" tabindex="0" role="region" aria-label="오늘 한 말 ${d.count}개">${d.talks.map(([n, L]) => `<section><h3>${n}<span>${L.length}개</span></h3>${L.map(x => `<p><b>${esc(x.a)}</b>${x.b ? `<i${x.tag ? ' class="cut"' : ''}><u>${x.tag || '속마음'}</u>${esc(x.b)}</i>` : ''}</p>`).join('')}</section>`).join('')}</div><div class="two">${act('shut', '닫기', 'pale')}${act('keep', '이미지 저장', 'yel')}</div>`) },
    peek: () => peek(1),
    async paste() { let t; try { t = await navigator.clipboard.readText() } catch { S.err = ''; S.ooc = 'write'; draw(); return tell('여기에 직접 붙여 넣어 주세요', 'open') } if (!t.trim()) return tell('복사한 내용이 없어요. 받은 답을 먼저 복사해 주세요', 'no'); take(t) },
    write() { S.edit = S.ooc === 'ok'; S.err = ''; S.ooc = 'write'; draw() }, take() { take($('#ans').value, S.edit) }, ooc0() { if (S.ooc === 'ok' || S.edit) { S.parts = ['', '']; S.half = 0; S.copied = '' } S.edit = false; S.raw = ''; S.ooc = 'ask'; S.err = ''; draw() }, wipe() { $('#ans').value = ''; $('#err').textContent = ''; $('#ans').focus() },
    keep(b) { return ACT.save(b, true) },
    async save(b, all) {
      if (b.disabled) return; b.disabled = true; Sfx.play('print'); const r = S.paper;
      try { const how = await Receipt.save(r, all); if (how === 'down') tell(all ? '대사를 저장했어요' : '결과를 저장했어요', 'ok') }
      catch { tell('저장하지 못했어요. 다시 눌러 주세요', 'no') } b.disabled = false;
    }
  };
  document.addEventListener('paste', e => { if (S.scr !== 'ooc' || S.ooc === 'ok' || e.target.closest?.('textarea')) return; const t = e.clipboardData?.getData('text') || ''; if (t.trim()) { e.preventDefault(); take(t) } });
  let born = -1e4;
  function aim(x, y) {
    let hit = null, far = 1; document.querySelectorAll('.slot').forEach(s => {
      const r = s.querySelector('svg')?.getBoundingClientRect(); if (!r) return; const top = r.top + r.height * .1, end = Math.max(r.top + r.height * .92, s.querySelector('.todo')?.getBoundingClientRect().bottom || 0), far1 = Math.max(Math.abs(x - r.left - r.width * .5) / (r.width * .56), Math.abs(y - (top + end) / 2) / ((end - top) / 2 + 6)); if (far1 < far) { far = far1; hit = s }
    }); return hit;
  }
  document.addEventListener('click', e => {
    const o = e.target.closest('button'), b = S.scr === 'play' && e.detail && (o ? o.dataset.slot : e.target.closest('#cam')) ? aim(e.clientX, e.clientY) || o : o; if (!b || performance.now() - Math.max(born, Play.G?.shut || -1e4) < 800) return; const d = b.dataset; S.warn = ''; const n = d.go ? 'go' : d.act ? { shut: 'shut', rest: 'open', how: 'open', peek: 'open', write: 'open', ooc0: 'shut', wipe: 'shut' }[d.act] : d.set ? 'tab' : d.w ? 'pick' : d.pick ? S.go.includes(+d.pick) ? 'shut' : S.go.length < 3 ? 'pick' : 'no' : ''; if (n) Sfx.play(n);
    if (d.slot) Play.tap(+d.slot); else if (d.dish) Play.pick(+d.dish); else if (d.ease) Play.ease(d.ease); else if (d.npc) Play.poke();
    else if (d.go) go(d.go); else if (d.act) ACT[d.act](b);
    else if (d.set) { const [i, v] = d.set.split(':'); if (i === 'who' && S.who !== v) S.cat = 'an'; S[i] = v; draw(); if (i === 'who') document.querySelectorAll('.dress .doll').forEach(e => e.classList.add('pick')) }
    else if (d.w) { const [i, v] = d.w.split(':'); S[S.who][i] = i === 'an' ? v : +v; if (i === 'an') S[S.who].fur = 0; draw() }
    else if (d.pick) { const i = +d.pick; if (S.go.includes(i)) S.go = S.go.filter(x => x !== i); else if (S.go.length < 3) S.go.push(i); else S.warn = 'many'; draw(); if (S.warn) $('.about').scrollIntoView({ block: 'nearest' }) }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('.how')) shut(); else if (S.scr === 'play') ACT.rest() } });
  for (const k of ['click', 'touchend', 'keydown']) document.addEventListener(k, () => Sfx.wake(), { capture: true, passive: true });
  document.addEventListener('visibilitychange', () => { Sfx.rest(document.hidden); if (document.hidden && S.scr === 'play' && !$('.how')) ACT.rest() });
  new ResizeObserver(size).observe(game);
  addEventListener('popstate', () => show(location.hash.slice(1)));
  for (const k in PEEP) new Image().src = `img/x_nb_${PEEP[k][0]}.png`;
  Play.done = () => go('end'); Play.tell = tell; window.Cafe = { S, go, draw, Play };
  recall(); Sfx.on = S.snd; show('title'); if (location.hash) try { history.replaceState(null, '', '#title') } catch { }
  addEventListener('load', () => later(() => { if (navigator.connection?.saveData) return; guests(); document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', as: 'script', href: 'doll/doll.js' })) }));
}
