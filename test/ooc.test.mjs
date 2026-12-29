import fs from 'node:fs'; import assert from 'node:assert/strict';
const src = f => fs.readFileSync(new URL('../js/' + f, import.meta.url), 'utf8');
const { Ooc, TALK, EASE } = new Function(src('talk.js') + src('ooc.js') + ';return { Ooc, TALK, EASE }')();
const ok = t => { const r = Ooc.parse(t); assert.equal(r.error, undefined, r.error); return r.data }, S = `캐릭터 PC: 토끼 / 크림 / 단추눈
캐릭터 NPC: 늑대 / 회색 / ㅍㅍ눈
질투 유형: 속으로 삭임
평온: "바빠. 볼일 있어?" | "볼일 없어도 와도 되는데."
평온: "컵 깨지 마. 세 개 남았어." | "네 개째 깨도 안 혼낼 거다."
평온: "앞치마 끈 풀렸어." | "내가 묶어 준다고 할걸."
평온: "설거지하는 중." | "세 번째 같은 접시다."
평온: "오늘 메뉴? 그냥 정했어." | "네가 좋아한다던 걸로."
평온: "물 마셨어?" | "아까부터 한 번도 안 마시더라."
평온: "일찍 닫을까." | "이유는 묻지 마."
힐끔: "커피 한 잔에 말이 많네." | "저 손님 말고 네가."
힐끔: "안 봤어. 시계 본 거야." | "시계는 저쪽 벽에 있다."
힐끔: "소금이 어디 있더라." | "저 테이블에 있는 거 봤다."
힐끔: "저 손님 컵 비었는데." | "비었으면 가야지."
힐끔: "재밌는 얘기 하나 봐." | "나한테도 해 줘."
힐끔: "바닥 닦으러 나온 거야." | "저 테이블 밑만 세 번 닦았다."
힐끔: "주문 다 받은 거 아니야?" | "십 분 전에 다 받았다."
힐끔: "웃긴 손님이네." | "하나도 안 웃기다."
노려봄: "주문 끝났으면 메뉴판 주시죠." | "메뉴판으로 가려 버리게."
노려봄: "환기 좀 하려고 나온 거야." | "저 자리 바로 옆 창문으로."
노려봄: "저 의자, 원래 치우려던 건데." | "손님째로."
노려봄: "단골이야? 처음 보는 얼굴인데." | "얼굴은 이미 외웠다."
노려봄: "바쁜 거 맞아." | "이 접시 다섯 번째 닦는 중이다."
노려봄: "명함은 이쪽으로 주시죠." | "불쏘시개가 필요했는데."
노려봄: "계속해. 신경 안 써." | "소금을 두 번 넣었다."
노려봄: "이리 좀 와 봐." | "볼일은 오는 동안 생각하면 된다."
폭발 직전: "아무렇지도 않다니까." | "국자가 휘었다. 언제 휘었지."
폭발 직전: "그 자리 예약석이라서요." | "예약자는 나다."
폭발 직전: "양파 썰어서 그래." | "오늘 메뉴에 양파는 없다."
폭발 직전: "주방이 좀 덥네." | "더운 건 나뿐이다."
폭발 직전: "손님, 막차 끊기겠어요." | "지금 낮 두 시다."
폭발 직전: "나 진짜 괜찮은데." | "세 번 말하면 안 괜찮은 거다."
폭발 직전: "잠깐 앞치마 좀 벗을게." | "나갈 거라서."
출동: 계산서 | "대화 요금 포함입니다." | "방금 만든 요금이다."
출동: 노려보기 | "계속하세요. 듣고 있을게요." | "한마디도 못 하네."
출동: 마감 선언 | "이 테이블만 영업 종료합니다." | "불은 다 켜져 있다."
달램: 눈빛 | "얼굴에 뭐 묻었어?" | "더 봐도 된다."
달램: 눈빛 | "일 안 하고 뭐 해." | "눈 먼저 피한 건 나다."
달램: 간식 | "...식기 전에 줘." | "내 거 먼저 만들었네."
달램: 간식 | "딱히 배고프진 않았어." | "아침부터 기다렸다."
달램: 칭찬 | "그런 말 안 해도 돼." | "한 번만 더 해."
달램: 칭찬 | "알아. 원래 잘해." | "귀가 뜨겁다."
달램: 쓰담 | "이게 표정 관리한 건데." | "지금은 관리 안 된다."
달램: 쓰담 | "애 취급하지 마." | "손 떼면 안 돼."
달램: 변명 | "두 조각 남겨놨어." | "변명은 안 들었다. 케이크 생각했다."
달램: 변명 | "누가 뭐래?" | "내가 뭐랬다. 속으로."
달램: 포옹 | "...주방 좁아." | "좁아서 좋다."
달램: 포옹 | "손님들 봐." | "보라고 둬."
달램 실패: "지금은 말 걸지 마." | "한 번만 더 걸어 봐."
달램 실패: "됐어. 일해." | "안 됐다."
달램 실패: "그걸로 되겠어?" | "거의 될 뻔했다."
삐짐: "정리할 게 있어서." | "없다. 벽 보는 중이다."
삐짐: "잠깐 쉬는 거야." | "안 물어봐도 알려 줬다."
삐짐: "안 삐졌어." | "삐졌다."
삐짐: "냉장고 보는 중이야." | "불도 안 켰다."
음식 완성: "다 됐어." | "왔다 가. 천천히 가."
음식 완성: "식기 전에 가져가." | "딸기 하나 더 올렸다. 네 거."
음식 완성: "나왔어. 뜨거워." | "손 조심하라는 말이다."
음식 완성: "두고 간다." | "직접 주고 싶었다."
건드림: "왜. 바빠." | "안 바쁘다."
건드림: "놀랐잖아." | "발소리 듣고 기다렸다."
건드림: "반죽 묻어." | "묻어도 된다."
건드림: "일하라니까." | "가지는 말고."
손님 놓침: "손님 갔네." | "잘 가라고 할 뻔했다."
손님 놓침: "못 기다리나 봐." | "나는 하루 종일도 기다린다."
손님 놓침: "월세 어쩌지." | "걱정하는 얼굴이 좀 귀엽다."
파산: "차라리 잘됐어." | "이제 손님 없다."
완주: "오늘 최고였어." | "사랑해."
완주: "수고했어." | "안아 줘야지."
일지 평온: 특이사항 없음. 손님들이 예의 발랐다. 내일도 이랬으면 한다.
일지 출동: 일부 테이블의 좌석 불량으로 손님을 돌려보냄. 의자는 멀쩡함.
일지 난장판: 매출보다 평화를 택함. 후회 없음. 누가 물으면 단수였다고 할 것.
지운 문장: 앞치마가 잘 어울려서 더 짜증 났다.`, L = S.split('\n');
for (const q of Ooc.PROMPTS) { assert.ok([...q].length <= Ooc.LIMIT, '질문지가 ' + Ooc.LIMIT + '자를 넘음'); assert.ok(q.startsWith('[OOC:') && q.endsWith(']')); assert.equal((q.match(/[[\]]/g) || []).length, 2) }
const cut = L.findIndex(l => l.startsWith('달램')), one = Ooc.parse(L.slice(0, cut).join('\n')).data, two = Ooc.parse(L.slice(cut).join('\n')).data;
assert.deepEqual([one.first, one.second, two.first, two.second], [true, false, false, true]);
const base = ok(S); assert.deepEqual(base.lost, []); assert.equal(base.n, L.length);
const count = d => [d.lines.map(l => l.length), d.go.length, Object.values(d.ease).flat().length, d.no.length, d.poke.length, d.miss.length, d.sulk.length, d.ready.length, d.log.length, d.type, d.pc.an, d.npc.eye];
assert.deepEqual(count(ok([...L].reverse().join('\n'))), count(base));
assert.deepEqual(count(ok('네, 만들어 봤어요!\n```\n' + L.map(l => '- **' + l.replace(':', ':**')).join('\n') + '\n```\n재밌게 즐기세요.')), count(base));
assert.deepEqual(count(ok(S.replace(/"([^"]*)"/g, '“$1”').replace(/ \| /g, ' ｜ ').replace(/: /g, '： '))), count(base));
assert.deepEqual(count(ok(L.map((l, i) => i + 1 + '. ' + l).join('\r\n\r\n'))), count(base));
const odd = ok(S.replace('토끼 / 크림 / 단추눈', '흑표범 / 까만색 / 날카로운 눈').replace('늑대 / 회색', '레서팬더 / 은회색').replace('유형: 속으로 삭임', '유형: 아닌 척 삭이는 편').replace('노려보기', '옆에 서서 노려보기'));
assert.deepEqual([odd.pc, odd.npc.an, odd.npc.fur, odd.type, odd.go[1][0]], [{ an: 'cat', fur: 6, eye: 4 }, 'redpanda', 5, 'hide', 0]);
assert.deepEqual([Ooc.near('an', '카피바라'), Ooc.near('an', '검은 고양이'), Ooc.near('type', '웃으면서 처리'), Ooc.near('go', '뒤에서 PC 끌어안기')], [null, 'cat', 'smile', 2]);
assert.deepEqual((v => [v.go[0][1], v.ease.eye, v.n])(ok('출동: 계산서 | "가세요." | "꺼져." 달램: 눈빛 | "뭘 봐." | "계속 봐."')), [['가세요.', '꺼져.'], [['뭘 봐.', '계속 봐.']], 2]);
const run = ok('캐릭터 NPC: 곰 / 갈색 / 점눈\n평온:\n"하나" | "둘"\n"셋" | "넷"\n힐끔: "다섯" | "여섯"'); assert.deepEqual(run.lines[0], [['하나', '둘'], ['셋', '넷']]);
assert.deepEqual(ok('노려봄: "뭐 해." "나 봐."').lines[2][0], ['뭐 해.', '나 봐.']);
const full = v => { for (const l of [...v.lines, v.ready, v.burst, v.sulk, v.no, v.poke, v.miss, ...Object.values(v.ease)]) { assert.ok(l.length); for (const p of l) assert.ok(p[0]) } for (let i = 0; i < 7; i++) assert.ok(v.goSay(i)[0]); assert.ok(v.broke[0] && v.long[0] && v.back[0]); assert.equal(v.log.filter(Boolean).length, 3); assert.ok(v.erase[0]); assert.equal(Object.keys(v.ease).length, Object.keys(EASE).length) };
let n = 0; for (const type in TALK) { full(Ooc.voice(type, null)); for (let i = 0; i < 400; i++) { const r = Ooc.parse(L.filter(() => Math.random() < .3).join('\n')); if (r.data) { full(Ooc.voice(type, r.data)); n++ } } }
assert.ok(Ooc.voice('loud', base).lines.flat().every(p => S.includes(p[0])));
for (const bad of ['', '   ', ...Ooc.PROMPTS, '안녕하세요 오늘 날씨가 좋네요', 'https://example.com/a:b']) assert.ok(Ooc.parse(bad).error, bad.slice(0, 20));
assert.ok(!JSON.stringify(ok('평온: "<img src=x onerror=alert(1)>안녕" | "속"')).includes('<img'));
console.log('통과. 빠진 답 조합', n);
