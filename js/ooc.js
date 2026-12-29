const Ooc = (() => {
  const AN = { cat: '고양이', rabbit: '토끼', bear: '곰', dog: '강아지', fox: '여우', wolf: '늑대', deer: '사슴', hamster: '햄스터', hedgehog: '고슴도치', lion: '사자', mouse: '쥐', otter: '수달', penguin: '펭귄', redpanda: '레서판다', tiger: '호랑이' };
  const FUR = ['기본', '흰색', '크림', '베이지', '갈색', '회색', '검정', '금색', '주황', '분홍', '하늘', '보라'], EYES = ['단추눈', '점눈', 'ㅍㅍ눈', '웃는눈', '실눈'];
  const TYPE = { stare: '눈으로 죽임', hide: '속으로 삭임', loud: '대놓고 티냄', smile: '웃으며 처리', sulk: '삐짐' };
  const GO = ['노려보기', '계산서', '끌어안기', '냥펀치', '배웅하기', '마감 선언', '합석하기'];
  const LIMIT = 1500;

  const HEAD = `[OOC: 잠시 역할극 중단. 새로운 에피소드. 조건: NPC/PC 기존설정, 관계성, 성격, 성향, 말투, 서사, 캐릭터정보, 유저노트, 로어북 종합참고.
PC와 NPC가 하루 동안 카페를 맡았다. PC는 홀에서 서빙하고 NPC는 주방에서 요리한다. 손님들이 자꾸 PC에게 말을 걸고, NPC는 주방에서 다 보고 있다. 그때 NPC가 하는 말과 속마음을 쓴다.`;
  const RULE = `## 규칙
- 지금 관계에 맞춘다. 사귀는 사이가 아니면 질투가 아닌 척해도 된다.
- 둘만의 사건, 호칭, 말버릇을 살린다. 말과 속마음은 서로 어긋날수록 좋다.
- 같은 말이나 비슷한 말을 되풀이하지 않는다. 줄 수를 다 채운다.
- PC의 대사와 감정은 쓰지 않는다.`;
  const SIZE = `## 글자 수: 띄어쓰기와 문장부호를 포함한다. 넘으면 줄여서 다시 쓴다.
- 말: 20자 이내 (손님에게 하는 말, 달램 대답도 같다)
- 속마음: 25자 이내`;
  const FORM = '## 출력: 서술 없이 코드블록 하나에 아래 형식 그대로. 괄호 안의 줄 수만큼 같은 이름으로 줄을 반복한다.';
  const PROMPTS = [`${HEAD}
이번에는 두 번 중 첫 번째로, 모습과 질투하는 대사를 쓴다.

## 고를 수 있는 값: 목록 밖의 말은 쓰지 않는다.
동물: ${Object.values(AN).join(', ')}
털색: ${FUR.join(', ')}
눈: ${EYES.join(', ')}
질투 유형: ${Object.values(TYPE).join(', ')}
출동 방식: ${GO.join(', ')}

${RULE}

${SIZE}

${FORM}
캐릭터 PC: 동물 / 털색 / 눈
캐릭터 NPC: 동물 / 털색 / 눈
질투 유형: 유형
평온: "말" | "속마음" (7줄, 별일 없을 때)
힐끔: "말" | "속마음" (8줄, PC가 손님과 떠들기 시작할 때)
노려봄: "말" | "속마음" (8줄, 한참 떠들 때)
폭발 직전: "말" | "속마음" (7줄)
출동: 방식 | "손님에게 하는 말" | "속마음" (3줄, 방식은 서로 다르게)
]`, `${HEAD}
이번에는 두 번 중 두 번째로, 달래 줄 때와 마감 후의 대사를 쓴다. 앞에서 쓴 대사와 말투를 맞추고 같은 말은 쓰지 않는다.

${RULE}
- 일지는 NPC가 마감 후 쓴 영업일지.

${SIZE}
- 일지: 한 편에 60자 이내
- 지운 문장: 30자 이내

${FORM}
달램: 눈빛|간식|칭찬|쓰담|변명|포옹 중 하나 | "PC가 달래 줄 때 대답" | "속마음" (12줄, 하나에 2줄씩)
달램 실패: "말" | "속마음" (3줄)
삐짐: "말" | "속마음" (4줄)
음식 완성: "말" | "속마음" (4줄)
건드림: "말" | "속마음" (4줄, PC가 톡톡 건드릴 때)
손님 놓침: "말" | "속마음" (3줄)
파산: "말" | "속마음"
완주: "말" | "속마음" (4줄, 하루를 끝까지 잘 마친 PC에게 칭찬이나 애정 표현)
일지 평온: 아무도 안 쫓아낸 날
일지 출동: 몇 명 쫓아낸 날
일지 난장판: 다 쫓아낸 날
지운 문장: 일지 끝에 썼다가 줄 그은 속마음
]`];


  const ALIAS = {
    an: { 냥이: 'cat', 캣: 'cat', 래빗: 'rabbit', 곰돌이: 'bear', 베어: 'bear', 개: 'dog', 멍멍이: 'dog', 댕댕이: 'dog', 허스키: 'dog', 리트리버: 'dog', 시바: 'dog', 폭스: 'fox', 울프: 'wolf', 노루: 'deer', 고라니: 'deer', 라이온: 'lion', 생쥐: 'mouse', 해달: 'otter', 족제비: 'otter', 레서팬더: 'redpanda', 래서판다: 'redpanda', 너구리: 'redpanda', 판다: 'bear', 팬더: 'bear', 표범: 'tiger', 흑표범: 'cat', 재규어: 'tiger', 타이거: 'tiger' },
    fur: { 하양: 1, 하얀: 1, 흰: 1, 백색: 1, 은색: 5, 은회색: 5, 실버: 5, 그레이: 5, 아이보리: 2, 밤색: 4, 브라운: 4, 초코: 4, 까만: 6, 검은: 6, 흑: 6, 블랙: 6, 금발: 7, 노랑: 7, 노란: 7, 골드: 7, 오렌지: 8, 빨강: 8, 붉은: 8, 적갈: 8, 핑크: 9, 파랑: 10, 푸른: 10, 블루: 10, 라벤더: 11, 자주: 11, 퍼플: 11 },
    eye: { 동그란: 0, 똘망: 0, 큰: 0, 작은: 1, 반쯤: 2, 'ㅡㅡ': 2, 졸린: 2, 무심: 2, 반달: 3, 가는: 4, 날카: 4, 찢어진: 4 },
    type: { 노려: 'stare', 눈빛: 'stare', 째려: 'stare', 삭이: 'hide', 참: 'hide', 숨: 'hide', 아닌척: 'hide', 티내: 'loud', 솔직: 'loud', 대놓고: 'loud', 웃: 'smile', 삐: 'sulk', 토라: 'sulk', 파업: 'sulk' },
    go: { 서서: 0, 노려: 0, 째려: 0, 영수증: 1, 계산: 1, 안기: 2, 껴안: 2, 포옹: 2, 백허그: 2, 펀치: 3, 때리: 3, 배웅: 4, 웃으며: 4, 마감: 5, 확성기: 5, 종료: 5, 합석: 6, 앉: 6 },
    ease: { 눈: 'eye', 간식: 'snack', 칭찬: 'praise', 쓰담: 'pat', 쓰다듬: 'pat', 변명: 'excuse', 포옹: 'hug', 안아: 'hug', 안기: 'hug' }
  };
  const LIST = { an: Object.entries(AN), fur: FUR.map((n, i) => [i, n]), eye: EYES.map((n, i) => [i, n]), type: Object.entries(TYPE), go: GO.map((n, i) => [i, n]), ease: Object.entries(EASE).map(([k, e]) => [k, e.s]) };
  const flat = s => String(s || '').replace(/[\s.·,()（）[\]]/g, '');
  function near(kind, text) {
    const t = flat(text); if (!t) return null; const L = LIST[kind];
    const same = L.find(([, n]) => flat(n) === t) || L.filter(([, n]) => t.includes(flat(n))).sort((a, b) => b[1].length - a[1].length)[0]; if (same) return same[0];
    const al = Object.keys(ALIAS[kind]).filter(k => t.includes(flat(k))).sort((a, b) => b.length - a.length)[0]; if (al) return ALIAS[kind][al];
    const pair = s => s.length < 2 ? [s] : [...s].slice(1).map((c, i) => s[i] + c), P = pair(t), sc = L.map(([k, n]) => [pair(flat(n)).filter(p => P.includes(p)).length, k]).sort((a, b) => b[0] - a[0])[0];
    return sc[0] ? sc[1] : null;
  }
  const NONE = /^(미등록|없음|정보부족|n\/?a|-+|—|\.{1,3}|말|속마음|대답)$/i;
  const trim = (s, max = 60) => { const v = String(s || '').replace(/\s*[(（]\s*\d\s*줄[^)）]*[)）]\s*$/, '').replace(/^[\s"'“”‘’「『«]+|[\s"'“”‘’」』»]+$/g, '').replace(/\s+/g, ' ').trim(); return NONE.test(flat(v)) && v !== '...' ? '' : [...v].length > max ? [...v].slice(0, max - 1).join('') + '…' : v };
  const KEYS = [[/^캐릭터?pc|^pc$|^점원$/i, 'pc'], [/^캐릭터?npc|^npc$|^주방$/i, 'npc'], [/^질투(유형|타입|방식)?$|^유형$/, 'type'], [/^일지평온|^영업일지평온/, 'log0'], [/^일지출동|^영업일지출동/, 'log1'], [/^일지난장|^영업일지난장/, 'log2'], [/^지운|^속마음$/, 'erase'], [/^평온/, 'l0'], [/^힐끔/, 'l1'], [/^노려/, 'l2'], [/^폭발|^위험|^직전/, 'l3'], [/^출동/, 'go'], [/^달(램|래기)실패|^실패/, 'no'], [/^달램|^달래/, 'ease'], [/^건드|^톡톡/, 'poke'], [/^손님놓|^놓침|^놓친/, 'miss'], [/^파산/, 'broke'], [/^완주|^영업성공/, 'win'], [/^삐짐|^삐침|^파업/, 'sulk'], [/^음식|^완성|^조리/, 'ready']];

  function parse(text) {
    const raw = String(text || '').replace(/\r/g, ''); if (!raw.trim()) return { error: '붙여 넣은 내용이 비어 있어요.' };
    if (/^\s*\[OOC/.test(raw) && /## 출력/.test(raw) || /고를 수 있는 값/.test(raw)) return { error: '보내는 질문지가 그대로 들어왔어요. 채팅에서 받은 답을 복사해 주세요.' };
    const o = { pc: null, npc: null, type: null, lines: [[], [], [], []], go: [], ease: {}, sulk: [], ready: [], no: [], poke: [], miss: [], broke: [], win: [], log: [], erase: '', n: 0 }; let cur = '';
    for (let line of raw.replace(/(["”])[ \t]+(?=[가-힣][가-힣 ]{1,6}[ \t]*[:：])/g, '$1\n').split('\n')) {
      line = line.replace(/<[^>]*>/g, '').replace(/\*+|__|`+/g, '').replace(/^\s*(?:[-•>#]+|\d+[.)])\s*/, '').trim(); if (!line) continue;
      let m = line.match(/^([^:：|｜"“]{1,14}?)\s*[:：]\s*(.*)$/), k = m && KEYS.find(([r]) => r.test(flat(m[1])))?.[1], v = m?.[2] ?? '';
      if (k) { cur = k; if (!v) continue } else if (cur && /[|｜]/.test(line)) { k = cur; v = line } else if (/^log|erase/.test(cur) && !m) { k = cur; v = line } else { cur = ''; continue }
      let p = v.split(/\s*[|｜]\s*/); const two = (a, b) => { const s = trim(a, 30); return s && [s, trim(b, 30)] };
      if (p.length === 1 && /^(l\d|sulk|ready|no|poke|miss|broke|win|go|ease)$/.test(k)) { const q = [...v.matchAll(/["“]([^"”]+)["”]/g)].map(x => x[1]); if (q.length) p = (k === 'go' || k === 'ease' ? [v.split(/["“]/)[0]] : []).concat(q) }
      if (k === 'pc' || k === 'npc') { const w = v.split(/\s*[\/／,|]\s*/), an = near('an', w[0]); if (an) { o[k] = { an, fur: near('fur', w[1]) ?? 0, eye: near('eye', w[2]) ?? (k === 'npc' ? 2 : 0) }; o.n++ } }
      else if (k === 'type') { o.type = near('type', v); if (o.type) o.n++ }
      else if (k[0] === 'l' && k.length === 2) { const t = two(p[0], p[1]); if (t) { o.lines[k[1]].push(t); o.n++ } }
      else if (k === 'go') { const has = p.length > 2 || near('go', p[0]) !== null && p.length > 1, t = has ? two(p[1], p[2]) : two(p[0], p[1]); if (t) { o.go.push([has ? near('go', p[0]) : null, t]); o.n++ } }
      else if (k === 'ease') { let e = near('ease', p[0]), t = p.length > 2 || e && p.length > 1 && !/["“]/.test(p[0]) ? two(p[1], p[2]) : two(p[0], p[1]); if (!e) e = Object.keys(EASE).find(x => !o.ease[x]); if (e && t) { (o.ease[e] ||= []).push(t); o.n++ } }
      else if (Array.isArray(o[k]) && k !== 'lines') { const t = two(p[0], p[1]); if (t) { o[k].push(t); o.n++ } }
      else if (k.startsWith('log')) { const i = +k[3], t = trim(v, 90); if (t) { o.log[i] = o.log[i] ? trim(o.log[i] + ' ' + t, 90) : t; o.n++ } }
      else if (k === 'erase') { const t = trim(v, 50); if (t && !o.erase) { o.erase = t; o.n++ } }
    }
    o.first = !!(o.npc || o.lines.flat().length); o.second = !!(Object.keys(o.ease).length || o.erase || ['no', 'sulk', 'ready', 'poke', 'miss', 'broke', 'win', 'log'].some(k => o[k].length)); const said = o.lines.flat().length + o.go.length || o.second;
    if (!o.n) return { error: '읽을 수 있는 줄이 없어요. 답변 전체를 복사했는지 확인해 주세요.' };
    if (!said && !o.npc && !o.type) return { error: 'NPC의 대사를 찾지 못했어요. 답변 전체를 복사했는지 확인해 주세요.' };
    const lost = []; if (!o.pc || !o.npc) lost.push('모습'); if (!o.type) lost.push('질투 유형'); if (o.lines.some(l => !l.length)) lost.push('일부 대사'); if (!o.go.length) lost.push('출동'); if (Object.keys(o.ease).length < 6) lost.push('달램'); if (o.log.filter(Boolean).length < 3) lost.push('일지'); if (!o.win.length) lost.push('완주');
    o.lost = lost; return { data: o };
  }

  function voice(type, mine) {
    const T = TALK[type], v = { ...T, ease: Object.fromEntries(Object.entries(T.ease).map(([k, l]) => [k, [l]])), goSay: i => T.go[i], custom: !!mine }; if (!mine) return v;
    v.lines = mine.lines.map((l, i) => l.length ? l : T.lines[i]); if (mine.sulk.length) v.sulk = mine.sulk; if (mine.ready.length) v.ready = mine.ready;
    v.ease = { ...v.ease, ...mine.ease }; v.log = T.log.map((l, i) => mine.log[i] || l); if (mine.erase) v.erase = [mine.erase];
    if (mine.go.length) { let n = 0; v.goSay = i => (mine.go.find(g => g[0] === i) || mine.go[n++ % mine.go.length])[1]; v.burst = type === 'sulk' ? mine.go.map(g => g[1]) : mine.lines[3].length ? mine.lines[3] : T.burst }
    v.poke = mine.poke.length ? mine.poke : mine.lines[0].length ? mine.lines[0] : T.poke; v.no = mine.no.length ? mine.no : mine.lines[2].length ? mine.lines[2] : T.no;
    if (mine.miss.length) v.miss = mine.miss; if (mine.broke.length) v.broke = mine.broke[0]; if (mine.win?.length) v.win = mine.win; if (mine.lines[0].length) v.back = mine.lines[0].at(-1);
    if (mine.lines[1].length) v.long = mine.lines[1][0];
    return v;
  }
  return { PROMPTS, LIMIT, parse, voice, near, AN, FUR, EYES, TYPE, GO };
})();
