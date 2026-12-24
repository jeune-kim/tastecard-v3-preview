# TasteCard · Menu Guide v2.1 QA PREVIEW — `feat/menu-guide-v2.1` · `53b237b` · 2026-12-24

- **검수 URL**: https://jeune-kim.github.io/tastecard-v3-preview/
- **저장소**: https://github.com/jeune-kim/tastecard-v3-preview (Public · GitHub Pages `main` / 루트 · 비용 ₩0)
- **기준 스냅샷**: `jeune-kim/tastecard` **`feat/menu-guide-v2.1` `53b237b`** (`53b237b0103655f1822581cc9d184e6493898dd8`, 2026-12-24) — Draft PR #1(`feat/menu-guide-v2.1` → `feat/v3.0`, **Merge 금지**) 상태 그대로. `feat/v3.0` 의 이후 변경(Stage 5.5 병렬 작업)은 **반영되지 않았습니다**.
- **상단 배너(모든 화면 고정 표시)**: `QA PREVIEW · feat/menu-guide-v2.1 · 53b237b · 2026-12-24 · 가상 데이터 전용 (DB·인증 미연결)` + **[QA 시나리오]** 버튼
- **가상 데이터 전용**: 메모리 내 Mock 어댑터(`mock/memory-adapter.js`, `MemoryAdapter`)만 사용합니다. Supabase·인증 서버·운영/테스트 DB·외부 AI에 연결하지 않으며 **외부 네트워크 요청 0건**입니다. **새로고침(F5)하면 모든 변경이 초기 상태로 돌아갑니다.**
- **무변경**: `jeune-kim/tastecard` 전체(`main` `f7b7902` · `feat/v3.0` `1377a02` · `feat/menu-guide-v2.1` `53b237b` · Draft PR #1 · `.github/workflows/ci.yml`), 기존 검수 사이트 `tastecard-preview`(`5a4ee66`), 운영 DB(`tastecard-seoul`)·테스트 DB(`tastecard-seoul-v3`) — 이 배포로 아무것도 바뀌지 않았습니다.

> 이 사이트는 **짚희 독립 QA·PO 검수용 정적 스냅샷**입니다. 제품 승인·`feat/v3.0` 통합·운영 배포가 아닙니다.

---

## 1. 들어가는 길 (3단계)

1. https://jeune-kim.github.io/tastecard-v3-preview/ 접속 → 상단 배너 오른쪽 **[QA 시나리오]** 클릭 → 원하는 시나리오의 **[이 모임 열기]**.
   - (자동으로 `사용자(가상)`이 그 시나리오의 참석자로 바뀌고 해당 모임이 열립니다.)
2. 모임 화면에서 **[모임 취향]** 탭 → 내부 세그먼트 **[Menu Guide]** 클릭.
3. 아래로 스크롤해 ① sticky 경고 배너 → ② 한 줄 요약 → ③ Must Avoid → … → 하단 고정 **[요약 미리보기]** 를 확인합니다.

수동으로 들어가려면: 상단 **사용자(가상)** 드롭다운에서 참석자 선택 → **[내 모임]** → 해당 모임 **[모임 열기]** → **[모임 취향]** → **[Menu Guide]**.
최상위 탭은 원본 그대로 **3개(내 카드 · 내 모임 · 네트워크)** 이며, Menu Guide는 새 최상위 탭이 아니라 ‘모임 취향’ 안의 세그먼트입니다(기본은 `취향 통계`).

---

## 2. QA 시나리오 모임 (가상 데이터)

모든 QA 참석자·모임은 **가상**이며 `qa-preview.js`(이 저장소 전용)가 `App.SEED`·`App.GATHERINGS` 뒤에 덧붙입니다. 원본 시드(`김지현`·`홍길동`·`박서연`·`이도윤`, `demo-room-1`·`demo-room-2`)는 그대로입니다.

| 시나리오 | 사용자(가상) | 모임 slug / 제목 | 초기 화면 (실측) | 무엇을 보는지 |
|---|---|---|---|---|
| **S0** 초기 시드 | 김지현 (`demo_a`, 기본) | `demo-room-1` · 와인 모임 (가상) | 배지 `D2-unclassified` “알레르기 정보 확인 필요 1명”, `B1` “분류 불가 알레르기 1건 → 추천 보류” · 요약 “Must Avoid: 갑각류” · Good Match **0개**(보류 문구) | 원본 시드 그대로. 미분류 자유 입력 “가상 알레르기 A” → **B1 보류** |
| **QA-01** 분류 알레르기 | QA 참석자 E (`demo_e`) | `qa-01-classified` · QA-01 · 분류 알레르기 (새우·땅콩·없음) | Must Avoid **새우 · 땅콩**(2개) · Better Avoid 가능성(새우·땅콩 교차반응)·고수 2명 · Good Match **2개**(젤리 디저트·꿀 요거트) · 요약 “Must Avoid: 새우 · 땅콩 · 추천 후보 2개” | Must Avoid가 Good Match보다 위(기본 펼침) · possible 표시 · **알레르기 수정/추가** 테스트 |
| **QA-02** confirmedAbsent vs possible | QA 참석자 H (`demo_h`) | `qa-02-wheat-noodle` · QA-02 · 밀 알레르기 + 중식 | Must Avoid **밀** · Better Avoid “밀 함유 가능성 · 교차반응 · 확인 필요” · Good Match **1개: 쌀국수**(`confirmedAbsent` 밀) | 확인된 없음(`confirmedAbsent`)과 가능성(`possible`)이 섞이지 않는지 |
| **QA-03** 미분류 자유 입력 → B1 | QA 참석자 J (`demo_j`) | `qa-03-unclassified` · QA-03 · 미분류 자유 입력 → B1 보류 | 배지 `B1` “분류 불가 알레르기 1건 → 추천 보류” + `D2-unclassified` 1명 · Must Avoid 새우(참석자 E) · Good Match 0개 | 자유 입력 “먹으면 두드러기” → 분류 불가 → **맞춤 추천 보류** |
| **QA-04** 모호한 표현 | QA 참석자 K (`demo_k`) | `qa-04-ambiguous` · QA-04 · 모호한 표현 (shellfish · 면) | `B1` “분류 불가 알레르기 2건 → 추천 보류” · `D2-unclassified` 2명 · Must Avoid 없음 | 영문 `shellfish`(갑각류/연체류 모호) · “면”(원재료 불명확) → **확인 필요**(임의 추정 금지) |
| **QA-05** 미공개 참석자 · 동의 철회 | QA 참석자 E (`demo_e`) | `qa-05-private` · QA-05 · 알레르기 미공개 참석자 | 배지 `D2-private` “알레르기 미확인 참석자 1명” · Must Avoid 새우 · Good Match 2개에 **“직접 확인 필요”** | 공개 동의 없는 참석자(참석자 L) 처리 · **동의 철회** 테스트 |
| **QA-06** 1인 모임 | QA 참석자 G (`demo_g`) | `qa-06-single` · QA-06 · 1인 모임 (D1) | Must Avoid 없음(명시적 없음) · Good Match 5개 · 요약 “추천 후보 5개” | 미리보기의 **1인 모임 경고** “공개 명함이 1장이라 이 요약은 한 사람의 취향만 반영합니다.” |

- 참고: 원본 시드 `demo-room-2` ‘연말 팀 디너 (가상)’(사용자 `demo_c` 박서연, 참석자 1명 · 알레르기 미공개)도 1인 모임 + 미확인 배지를 보여줍니다.
- QA 참석자 `demo_e`~`demo_p`는 상단 사용자 드롭다운에서도 직접 고를 수 있습니다.

---

## 3. 데이터 변경 도우미 — `TasteCardQA` (브라우저 콘솔)

앱 UI에는 아직 **알레르기 입력·모임별 공개 동의 토글 화면이 없습니다**(실서비스에서는 명함 편집·동의 화면이 담당). 그래서 이 프리뷰에는 가상 데이터를 바꿔 보는 도우미가 있습니다. **F12(개발자 도구) → Console** 에 붙여 넣어 실행하세요. (`qa-preview.js`, 이 저장소 전용 · 원본 모델·사전·카탈로그 무수정)

| 명령 | 하는 일 |
|---|---|
| `TasteCardQA.setAllergy(['새우','먹으면 두드러기'])` | **현재 사용자**의 알레르기 목록을 통째로 교체 (빈 배열 `[]` = 명시적 ‘없음’) |
| `TasteCardQA.setAllergy('qf', ['땅콩','우유'])` | 다른 참석자(`demo_f` 등 userId) 지정 |
| `TasteCardQA.withdrawAllergy('qe')` | **알레르기 동의 철회** — `allergyCollectConsent=false` → 그 참석자는 ‘미공개’가 됩니다 |
| `TasteCardQA.refresh()` | 현재 모임·Menu Guide를 **다시 읽기** (탭을 오가는 것과 같은 동작) |
| `TasteCardQA.as('qf')` | 사용자(가상) 전환 (상단 드롭다운과 동일) |
| `TasteCardQA.openScenario('QA-02')` | 시나리오 모임 열기 |
| `TasteCardQA.scenarios` | 시나리오 목록(JSON) |

- 데이터를 바꾼 뒤 화면에 반영하려면 **`TasteCardQA.refresh()`** 를 실행하거나 화면 탭을 오가세요.
- **F5(새로고침)는 하지 마세요** — 메모리 어댑터라 모든 변경이 초기 상태로 돌아갑니다.
- 미리보기 모달이 열린 상태에서 데이터를 바꾸면, 모달의 **[요약 복사]** 가 자동으로 **재검증**합니다(아래 T6).

---

## 4. 테스트 방법 (체크리스트)

### T1. 초기 상태 확인
1. 상단 [QA 시나리오] → **S0** [이 모임 열기] → [모임 취향] → [Menu Guide].
2. 확인:
   - 상단 **sticky 경고 배너**(스크롤해도 고정) + 배지 2개(`D2-unclassified` · `B1`)
   - 한 줄 요약 **“Must Avoid: 갑각류”**
   - **Must Avoid 가 Good Match 보다 위**(기본 펼침, 헤더에 항목 수 “알레르기·엄격 제한 1개”)
   - Good Match **0개** + 보류 문구 “분류할 수 없는 알레르기 항목이 있어 맞춤 메뉴 추천을 보류했어요.”
   - Drink Guide 도 “맞춤 음료 추천을 보류했어요.”
3. 사용자 `김지현 (가상)` → [내 모임] → **‘연말 팀 디너 (가상)’** 열기 → 모임 취향 → Menu Guide:
   - 1인 모임 + 알레르기 미공개 → `D2-private` 미확인 1명 · 미리보기에 1인 경고.

### T2. 알레르기 수정 / 추가 (QA-01)
1. [QA 시나리오] → **QA-01** 열기 → [모임 취향] → [Menu Guide].
   - 초기 실측: Must Avoid **새우 · 땅콩** · 요약 “Must Avoid: 새우 · 땅콩 · 추천 후보 2개”.
2. Console: `TasteCardQA.setAllergy('qf', ['땅콩','우유'])` → `TasteCardQA.refresh()`
   - 실측: Must Avoid **우유** 추가(3개) · 요약 “Must Avoid: 새우 · 우유 · 땅콩 · 추천 후보 1개” · Good Match 1개(젤리 디저트).
3. 한 명 더: `TasteCardQA.setAllergy('qg', ['새우'])` → `TasteCardQA.refresh()`
   - 실측: Must Avoid **새우 2명**으로 합산.
4. 되돌리기: `TasteCardQA.setAllergy('qf', ['땅콩'])`, `TasteCardQA.setAllergy('qg', [])` → `TasteCardQA.refresh()`.

### T3. 동의 철회 (QA-05)
1. [QA 시나리오] → **QA-05** 열기 → Menu Guide.
   - 초기 실측: 배지 “알레르기 미확인 참석자 **1명**” · Must Avoid 새우 · Good Match 2개(젤리 디저트·꿀 요거트) 각각 “직접 확인 필요”.
2. Console: `TasteCardQA.withdrawAllergy('qe')` → `TasteCardQA.refresh()`
   - 실측: 배지 “알레르기 미확인 참석자 **2명**” · Must Avoid **사라짐** · 요약 “추천 후보 **5개**”(프렌치 코스·젤리 디저트·연어구이·스테이크·꿀 요거트).
   - 확인: 철회한 참석자의 알레르기가 더 이상 Must Avoid·후보 계산에 쓰이지 않고 **‘미확인’으로만** 표시됨.
3. 재동의(복원): `TasteCardQA.setAllergy('qe', ['새우'])` → `TasteCardQA.refresh()` → 초기 상태로 복귀.

### T4. 미분류 입력 → B1 보류
1. 기본 시나리오: **QA-03** · **QA-04** · **S0** 모두 `B1` 배지와 “추천 보류” 문구 확인.
2. QA-01 에서 직접 입력: `TasteCardQA.setAllergy('qe', ['새우','먹으면 두드러기'])` → `TasteCardQA.refresh()`
   - 실측: 배지 `B1` “분류 불가 알레르기 1건 → 추천 보류” + `D2-unclassified` 1명 · Good Match 0개 보류 문구.
3. 확인: 미분류 항목이 하나라도 있으면 **추천 후보가 0개로 보류**되고, 입력 원문(`rawKey`)은 화면에 그대로 노출되지 않습니다.

### T5. `confirmedAbsent` vs `possible` (QA-02)
1. **QA-02** 열기 → Menu Guide.
   - Must Avoid: **밀** (밀 1명, “재료 정보 부족 메뉴 있어 확인 필요 · 알레르기”).
   - Better Avoid: **“밀 1명 · 함유 가능성 · 교차반응 · 확인 필요”** — 가능성(`possible`) 항목은 Must Avoid가 아니라 여기.
   - Good Match: **쌀국수** — 밀 `confirmedAbsent`(확인된 없음)으로 후보에 남음. 카드의 dataNote “대표 재료 정리됨 · 실제 식당 레시피와 다를 수 있음”.
2. 확인: ‘확인된 없음’과 ‘가능성’이 같은 칸에 섞이지 않음 · 불확실한 메뉴는 후보에서 제외.

### T6. 외부 요약 미리보기 및 재검증 (QA-01)
1. **QA-01** → 하단 고정 **[요약 미리보기]** 클릭.
   - 경고 3종(중립 안내 / 철회 불가 / 재확인) + 요약 본문.
   - 실측 본문: “· 추천 메뉴: 젤리 디저트, 꿀 요거트” 등 — **알레르기 항목·참석자 인원수·숫자 없음**.
2. **[요약 복사]** → “요약 복사 완료”. (클립보드 권한이 없으면 본문을 선택해 주는 fallback 안내)
3. **재검증**: 미리보기 모달을 닫지 말고 Console에서 `TasteCardQA.setAllergy('qf', ['땅콩','우유'])` 실행 → 모달의 **[요약 복사]** 클릭.
   - 실측: **“내용이 바뀌어 다시 확인이 필요해요”** + 새 미리보기(추천 메뉴: 젤리 디저트)로 교체. 그대로 복사되지 않음.
   - 새 미리보기에서 다시 [요약 복사] → “요약 복사 완료”.
4. **QA-06** 미리보기: 1인 모임 경고 “공개 명함이 1장이라 이 요약은 한 사람의 취향만 반영합니다.” 표시.

### T7. 다크 테마 · 모바일 390px · 태블릿
1. 모바일 390×844: 좌우 넘침 없음(실측 `scrollWidth - clientWidth = 0`).
2. 다크 테마: [내 카드] → [개인정보 설정] 화면의 **화면 테마**에서 **Obsidian** 선택 → 모임 → Menu Guide.
   - 어두운 배경에서 경고 배너·Must Avoid 알레르기 배지(`#8C2B1D` 고정)·대비 확인.
3. 태블릿 768px: Good Match 2열 그리드.

### T8. 화면 순서 · 조작 (간단 확인)
- ① sticky 경고 배너 → ② 한 줄 요약(Must Avoid 먼저) → ③ Must Avoid(기본 펼침) → ④ 확인 필요 사항 → ⑤ Better Avoid → ⑥ Good Match → ⑦ 취향 충돌(토글) → ⑧ Drink Guide → ⑨ Dining Note → ⑩ 식당 예약 참고사항 → 하단 고정 [요약 미리보기].
- 아코디언 터치 영역 44px, 다크/라이트 모두 가로 넘침 0.

---

## 5. 배포 파일 · 무결성

| 구분 | 내용 |
|---|---|
| 원본 그대로(바이트 동일, `53b237b`) | `app.js` · `boot.js` · `theme.js` · `share-png.js` · `store-v3.js` · `server-adapter.js` · `logic/search-filter.js` · `mock/memory-adapter.js` · `styles/v3-network.css` · `ui/*.js` 13개 · `ui/menu-guide-lexicon.json` · `ui/menu-catalog.ko.json` |
| 프리뷰 전용 변경 | `index.html`(상단 QA 배너 1줄 + 배너·[QA 시나리오] 대화상자 CSS + `qa-preview.js` 로드 1줄 + title/meta) · `qa-preview.js`(신규: QA 시나리오 가상 참석자·모임 + 데이터 변경 도우미) · `README.md` · `.nojekyll` |
| 제외 | `v3/docs/**` · `v3/*.md` 통합 문서 · `schema_v3.sql` · `tests/**` · `migrations/**` · `.github/**` · 키·환경 파일 일체 |

**보안·개인정보 스캔 결과 (복사본 전체)**
- 인증 토큰(JWT `eyJ…`) · 비밀키 · API 키 · 비밀번호: **0건**
- 외부 DB / Supabase 프로젝트 도메인: **0건** — `store-v3.js`·`server-adapter.js` 주석에 ‘Supabase’ 단어만 있고 URL·키는 없습니다(서버 어댑터는 호스트가 `window.__TASTECARD_V3_SERVER__`를 주입할 때만 동작하며 이 사이트는 주입하지 않음).
- 실제 개인정보(전화번호·주민번호·실제 이메일·주소): **0건**. 원본 시드의 `demo-a@example.invalid` ~ `demo-d@example.invalid` 4건은 RFC 2606 예약 TLD `.invalid` 가상 주소(수신 불가)입니다. 표시 이름(김지현·홍길동·박서연·이도윤·QA 참석자 E~P)은 모두 원본 데모 시드·가상 인물입니다.
- 외부 요청: **0건** — CSP `default-src 'self'; connect-src 'self'`. `fetch`는 같은 사이트의 `ui/menu-guide-lexicon.json` · `ui/menu-catalog.ko.json` 두 파일뿐.
- 사전(`menu-guide-lexicon.json`)의 법령 출처 URL 3건(law.go.kr · mfds.go.kr · eur-lex.europa.eu)은 **인용 문자열(데이터)** 이며 불러오지(fetch) 않습니다.
- 저장소: `localStorage`는 앱 테마·선택 사용자·명함 색 캐시에만 사용(원본 동작 그대로). 인증 정보 저장 없음.

---

## 6. 알려진 제약

- 새로고침(F5) 시 가상 데이터·변경 내용 초기화(메모리 어댑터).
- 앱 UI에 알레르기 편집·모임별 공개 동의 토글이 없어 데이터 변경은 `TasteCardQA` 콘솔 도우미로 합니다(§3).
- `navigator.share`는 지원 기기에서만 동작하고, 미지원이면 “이 브라우저에서는 공유를 지원하지 않아요. 요약을 복사해 주세요.”로 안내합니다.
- 이 사이트는 **Menu Guide v2.1 단독 QA 스냅샷**입니다. `feat/v3.0`의 Stage 5.5 보안 보완·Private Broadcast 등은 포함되지 않습니다.
- 원본 저장소·Draft PR #1·`ci.yml`·`tastecard-preview`·DB는 이 배포와 무관하게 **무변경**이며 비용은 **₩0**입니다.

---

*기준: `jeune-kim/tastecard` `feat/menu-guide-v2.1` `53b237b` (2026-12-24) · PO 승인 `[#43175]` 선택지 B · 문의는 픽희에게.*
