# JEALOUS CAFE

점원은 홀에서 서빙하고, 주방은 다 보고 있다. 손님과 오래 떠들수록 팁이 쌓이고 주방의 질투도 쌓인다. 우리 페어로 하는 2분 서빙 게임.

**https://yuuuulll35.github.io/jealous-cafe/**

- **직접 만들기**: 두 사람의 동물, 털색, 눈, 앞치마와 질투 유형을 고른다. 대사는 유형에 맞춰 나온다.
- **OOC로 만들기**: 질문지를 복사해 채팅에 보내고, 받은 답을 붙여 넣는다. 우리 페어의 말투와 속마음으로 플레이한다.

클릭이나 탭만으로 하고, 휴대폰과 PC 모두 된다. 고른 값과 답변은 저장하지 않고, 시작 화면으로 돌아오면 처음 값으로 되돌린다. 이 브라우저에는 소리 설정과 최고 기록만 남는다.

## 실행

빌드 없이 정적 서버로 연다.

```bash
python3 -m http.server 8000
```

| 자리 | 내용 |
|---|---|
| `js/talk.js` | 질투 유형별 대사와 달래기 수치 |
| `js/ooc.js` | 보내는 질문지, 답변 읽기 |
| `js/play.js` | 영업 규칙과 출동 장면 |
| `js/app.js` | 화면과 이동, 저장 |
| `js/receipt.js` | 영수증 이미지 |
| `js/sound.js` | 배경음과 효과음. 음원 파일 없이 코드로 만든다 |
| `doll/` | 인형을 그리는 코드(`entry.mjs`)와 묶은 파일(`doll.js`), 모델 |
| `test/ooc.test.mjs` | 답변 읽기 시험. `node test/ooc.test.mjs` |

인형 코드를 고친 뒤에는 `npx esbuild doll/entry.mjs --bundle --minify --format=iife --outfile=doll/doll.js`로 다시 묶는다.

## 폰트

모든 폰트는 SIL Open Font License 1.1을 따르며, 폰트 파일은 저장소에 포함되지 않습니다.

| 폰트 | 쓰임 | 저작권 | 제공 |
|---|---|---|---|
| [나눔스퀘어라운드](https://hangeul.naver.com/font) | 본문과 버튼 | © NAVER Corp. | [jsDelivr](https://www.jsdelivr.com/package/npm/@kfonts/nanum-square-round) |
| [Bagel Fat One](https://fonts.google.com/specimen/Bagel+Fat+One) | 로고 그림 | © The Bagel Fat Project Authors | 불러오지 않음(그림에만 사용) |

## 도구

- 3D: [three.js](https://threejs.org), MIT License
- 인형 모델과 코드: Plush Booth
