# TasteCard · Menu Guide v2.1 QA PREVIEW — `fix/menu-guide-qa-round2` · `e850ee2` · 2026-12-25 (Round 1+2)

- **검수 URL**: https://jeune-kim.github.io/tastecard-v3-preview/
- **저장소**: https://github.com/jeune-kim/tastecard-v3-preview (Public · GitHub Pages `main` / 루트 · 비용 ₩0)
- **기준 스냅샷**: `jeune-kim/tastecard` **`fix/menu-guide-qa-round2` `e850ee2`** (`e850ee2e1f3adb14426742b3fe7197664f8798a3`, 2026-12-25) — QA Round 1(`c89730e`) + QA Round 2(`e850ee2`) 누적 diff 를 포함한 정적 스냅샷. 비교 기준 `feat/menu-guide-v2.1` `53b237b` · Draft PR #2(`fix/menu-guide-qa-round2` → `feat/menu-guide-v2.1`, **Draft · Merge 금지**) · 기존 Draft PR #1(`53b237b`, 변경 없음).
- **상단 배너(모든 화면 고정 표시)**: `QA PREVIEW · fix/menu-guide-qa-round2 · e850ee2 · 2026-12-25 · Round 1+2 · 가상 데이터 전용 (DB·인증 미연결)` + **[QA 시나리오]** 버튼
- **Rollback(이전 검수판)**: 직전 스냅샷 = `7651ffd` (`feat/menu-guide-v2.1 53b237b`, 2026-12-24). 되돌리려면 `git revert` 또는 `git checkout 7651ffd -- .` 후 push → GitHub Pages 자동 재배포(약 1분).
- **가상 데이터 전용**: 메모리 내 Mock 어댑터(`mock/memory-adapter.js`, `MemoryAdapter`)만 사용합니다. Supabase·인증 서버·운영/테스트 DB·외부 AI에 연결하지 않으며 **외부 네트워크 요청 0건**입니다. **새로고침(F5)하면 모든 변경이 초기 상태로 돌아갑니다.**
- **무변경**: `jeune-kim/tastecard` 보호 대상 전체(`main` `f7b7902` · `feat/v3.0` `1377a02` · `feat/menu-guide-v2.1` `53b237b` · Draft PR #1 · `.github/workflows/ci.yml`), 기존 검수 사이트 `tastecard-preview`(`5a4ee66`), 운영 DB(`tastecard-seoul`)·테스트 DB(`tastecard-seoul-v3`) — 이 배포로 아무것도 바뀌지 않았습니다.

> 이 사이트는 **짚희 독립 QA·PO 검수용 정적 스냅샷**입니다. 제품 승인·`feat/v3.0` 통합·운영 배포가 아닙니다.

---

## 0. Round 2 에서 달라진 점 (이 검수판에서 직접 볼 것)

| 항목 | 이전 검수판 (`7651ffd` = Round 1 전) | 이 검수판 (`e850ee2` = Round 1+2) |
|---|---|---|
| 최상위 내비게이션 | 내 카드 · 내 모임 · **네트워크** (하위에 `명함첩`) | 내 카드 · 내 모임 · **명함첩** (하위 `저장한 명함 · 검색 · 팔로워 · 요청` · 목록 제목 `저장한 명함` · 요청 배지 `명함첩 (N)`) |
| 추천 후보 | Good Match 위주(확인 안 된 메뉴도 추천) | **Good Match**(재료 확인된 것만) ↔ **확인 필요 후보**(식당에 재료 확인 후 주문 — 역할 칩·`확인 필요` 배지·구성요소별 확인 사항) 분리 |
| 쌀국수 × 밀 알레르기 | Good Match(밀 confirmedAbsent) | **확인 필요 후보** — `밀 구성: 면 확인된 없음 · 육수 재료 정보 부족 · 소스 확인 필요 · 고명 확인 필요 · 조리 환경 확인 필요` |
| 알레르기 칸의 식이 용어(유당·글루텐·비건 등) | 자동으로 식이 제한·선호로 낮춤 | **자동 다운그레이드 금지** → 확인 필요(B1 보류) |
| 외부 요약 미리보기 | 상태에 따라 추천 메뉴가 있거나 없음(알레르기 새 공개 시 메뉴가 사라져 추론 가능) | **모든 외부 요약에서 추천 메뉴 생략** · 고정 안내 3줄(예약 인원 · 알레르기 미포함 · 추천 메뉴 생략) · `피해 주실 재료`는 회피(`avoids`) 입력만 · **알레르기 공개/변경/철회와 무관하게 동일** (차분 추론 0) |
| 미공개 참석자 | Good Match 에 “직접 확인 필요” | **Good Match 0 · 확인 필요 후보만** · 배지 “알레르기 미확인 참석자 N명” |
| 중첩 테두리 · 반복 경고 | 이중 테두리 · 경고 2문단 | 테두리 1겹 · 표준 고지 1회 |

---

## 1. 들어가는 길 (3단계)

1. https://jeune-kim.github.io/tastecard-v3-preview/ 접속 → 상단 배너 오른쪽 **[QA 시나리오]** 클릭 → 원하는 시나리오의 **[이 모임 열기]**.
   - (자동으로 `사용자(가상)`이 그 시나리오의 참석자로 바뀌고 해당 모임이 열립니다.)
2. 모임 화면에서 **[모임 취향]** 탭 → 내부 세그먼트 **[Menu Guide]** 클릭.
3. 아래로 스크롤해 ① sticky 경고 배너 → ② 한 줄 요약 → ③ Must Avoid → … → ⑥-2 확인 필요 후보 → … → 하단 고정 **[요약 미리보기]** 를 확인합니다.

수동으로 들어가려면: 상단 **사용자(가상)** 드롭다운에서 참석자 선택 → **[내 모임]** → 해당 모임 **[모임 열기]** → **[모임 취향]** → **[Menu Guide]**.
최상위 탭은 **3개(내 카드 · 내 모임 · 명함첩)** 이며(QA Round 2 PO 확정), Menu Guide는 새 최상위 탭이 아니라 ‘모임 취향’ 안의 세그먼트입니다(기본은 `취향 통계`).

---

## 2. QA 시나리오 모임 (가상 데이터 · 2026-12-25 실측)

모든 QA 참석자·모임은 **가상**이며 `qa-preview.js`(이 저장소 전용)가 `App.SEED`·`App.GATHERINGS` 뒤에 덧붙입니다. 원본 시드(`가상테스터A`·`홍길동`·`박서연`·`이도윤`, `demo-room-1`·`demo-room-2`)는 그대로입니다.

| 시나리오 | 사용자(가상) | 모임 slug | 초기 화면 (실측 2026-12-25) |
|---|---|---|---|
| **S0** 초기 시드 | 가상테스터A (`demo_a`, 기본) | `demo-room-1` | 배지 `D2-unclassified` “알레르기 정보 확인 필요 1명” + `B1` “분류 불가 알레르기 1건 → 추천 보류” · 요약 “Must Avoid: 갑각류” · Good Match/확인 필요 후보 **0** · 미리보기: 추천 메뉴 줄 없음 · 고정 안내 3줄 · 피해 주실 재료 고수, 매운맛 · 선호 일식·사시미·이탈리안·프렌치·한식 |
| **QA-01** 분류 알레르기 (새우·땅콩) | QA 참석자 E (`demo_e`) | `qa-01-classified` | Must Avoid **새우 · 땅콩** · 요약 “Must Avoid: 새우 · 땅콩 · 확인 필요 후보 5개” · Good Match **0** · 확인 필요 후보 **5**(프렌치 코스·사시미·연어구이·튀김·스테이크 · 역할 칩·`확인 필요` 배지) · 미리보기: 추천 메뉴 줄 0 · 알레르기 원문 0 |
| **QA-02** 밀 알레르기 + 중식 | QA 참석자 H (`demo_h`) | `qa-02-wheat-noodle` | Must Avoid **밀** · Good Match **0** · 확인 필요 후보 **5**(**쌀국수**·사시미·볶음밥·새우튀김·튀김). 쌀국수 카드: `밀 구성: 면 확인된 없음 · 육수 재료 정보 부족 · 소스 확인 필요 · 고명 확인 필요 · 조리 환경 확인 필요` + 구성요소별 확인 사항(소스·고명·조리환경·육수) |
| **QA-03** 미분류 자유 입력 → B1 | QA 참석자 J (`demo_j`) | `qa-03-unclassified` | 배지 `D2-unclassified` 1명 + `B1` “분류 불가 알레르기 1건 → 추천 보류” · Must Avoid 새우(참석자 E 공개분) · 후보 **0** |
| **QA-04** 모호한 표현 (shellfish·면) | QA 참석자 K (`demo_k`) | `qa-04-ambiguous` | 배지 `D2-unclassified` 2명 + `B1` “분류 불가 알레르기 2건 → 추천 보류” · Must Avoid 없음 · 후보 **0** |
| **QA-05** 미공개 참석자 · 동의 철회 | QA 참석자 E (`demo_e`) | `qa-05-private` | 배지 `D2-private` “알레르기 미확인 참석자 1명 — 주문 전 직접 확인 필요” · Must Avoid 새우(참석자 E 공개분) · Good Match **0** · 확인 필요 후보 **4**(프렌치 코스·연어구이·스테이크·젤리 디저트) |
| **QA-06** 1인 모임 (프렌치) | QA 참석자 G (`demo_g`) | `qa-06-single` | Must Avoid 없음 · Good Match **4**(프렌치 코스·연어구이·스테이크·젤리 디저트) · 요약 “추천 후보 4개” · 미리보기 모달에 **1인 모임 경고** “공개 명함이 1장이라 이 요약은 한 사람의 취향만 반영합니다.”(외부 요약 텍스트·클립보드에는 미포함) |
| **QA-07** 차분 추론 확인 | QA 참석자 E (`demo_e`) | `qa-05-private` | QA-05 와 같은 모임에서 **외부 요약 동일성** 확인 — 아래 T7 절차 |
| **QA-08** 최상위 명함첩 내비게이션 | 가상테스터A (`demo_a`) | `demo-room-1` | 최상위 `내 카드 · 내 모임 · 명함첩` · 하위 `저장한 명함 · 검색 · 팔로워 · 요청` · [명함첩] → 목록 제목 `저장한 명함` |

- 참고: 원본 시드 `demo-room-2` ‘연말 팀 디너 (가상)’(사용자 `demo_c` 박서연, 참석자 1명 · 알레르기 미공개)도 1인 모임 + 미확인 배지(`D2-private`)를 보여줍니다.
- QA 참석자 `demo_e`~`demo_p`는 상단 사용자 드롭다운에서도 직접 고를 수 있습니다.

---

## 3. 데이터 변경 도우미 — `TasteCardQA` (브라우저 콘솔)

앱 UI에는 아직 **알레르기 입력·모임별 공개 동의 토글 화면이 없습니다**(실서비스에서는 명함 편집·동의 화면이 담당). 그래서 이 프리뷰에는 가상 데이터를 바꿔 보는 도우미가 있습니다. **F12(개발자 도구) → Console** 에 붙여 넣어 실행하세요. (`qa-preview.js`, 이 저장소 전용 · 원본 모델·사전·카탈로그 무수정)

| 명령 | 하는 일 |
|---|---|
| `TasteCardQA.openScenario('QA-02')` | 시나리오 모임 열기 (사용자 전환 + 모임 화면) |
| `TasteCardQA.openMenuGuide()` | 모임방에서 [모임 취향] → [Menu Guide] 까지 바로 들어가기 (Round 2 신규) |
| `TasteCardQA.summaryText()` | 외부 요약 텍스트 읽기 — 미리보기와 같은 값, 대화상자는 열고 닫음 (Round 2 신규) |
| `TasteCardQA.copySummary()` | 미리보기 → [요약 복사] → **클립보드 텍스트** 반환 (차분 추론 비교용 · Round 2 신규) |
| `TasteCardQA.setAllergy(['새우','먹으면 두드러기'])` | **현재 사용자**의 알레르기 목록을 통째로 교체 (빈 배열 `[]` = 명시적 ‘없음’) |
| `TasteCardQA.setAllergy('qf', ['땅콩','우유'])` | 다른 참석자(`demo_f` 등 userId) 지정 |
| `TasteCardQA.withdrawAllergy('qe')` | **알레르기 동의 철회** — `allergyCollectConsent=false` → 그 참석자는 ‘미공개’가 됩니다 |
| `TasteCardQA.refresh()` | 현재 모임·Menu Guide를 **다시 읽기** (탭을 오가는 것과 같은 동작) |
| `TasteCardQA.as('qf')` | 사용자(가상) 전환 (상단 드롭다운과 동일) |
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
3. 사용자 `가상테스터A (가상)` → [내 모임] → **‘연말 팀 디너 (가상)’** 열기 → 모임 취향 → Menu Guide:
   - 1인 모임 + 알레르기 미공개 → `D2-private` 미확인 1명 · 미리보기에 1인 경고.

### T2. 알레르기 수정 / 추가 (QA-01)
1. [QA 시나리오] → **QA-01** 열기 → [모임 취향] → [Menu Guide].
   - 초기 실측: Must Avoid **새우 · 땅콩** · 요약 “Must Avoid: 새우 · 땅콩 · 확인 필요 후보 5개” · 확인 필요 후보 5(프렌치 코스·사시미·연어구이·튀김·스테이크) · Good Match 0.
2. Console: `TasteCardQA.setAllergy('qf', ['땅콩','우유'])` → `TasteCardQA.refresh()`
   - 실측: Must Avoid **새우 · 우유 · 땅콩**(3개) · 요약 “Must Avoid: 새우 · 우유 · 땅콩 · 확인 필요 후보 4개” · Good Match 0 · 확인 필요 후보 4.
3. 한 명 더: `TasteCardQA.setAllergy('qg', ['새우'])` → `TasteCardQA.refresh()`
   - 실측: Must Avoid 새우 항목이 **2명**으로 합산(화면 내부 표시). 외부 요약에는 인원수 없음.
4. 되돌리기: `TasteCardQA.setAllergy('qf', ['땅콩'])`, `TasteCardQA.setAllergy('qg', [])` → `TasteCardQA.refresh()`.

### T3. 동의 철회 (QA-05)
1. [QA 시나리오] → **QA-05** 열기 → Menu Guide.
   - 초기 실측: 배지 “알레르기 미확인 참석자 **1명**” · Must Avoid 새우 · Good Match 0 · 확인 필요 후보 4(프렌치 코스·연어구이·스테이크·젤리 디저트).
2. Console: `TasteCardQA.withdrawAllergy('qe')` → `TasteCardQA.refresh()`
   - 실측: 배지 “알레르기 미확인 참석자 **2명**” · Must Avoid **사라짐**(0) · 요약 “확인 필요 후보 4개” · 후보는 모두 확인 필요 후보.
   - 확인: 철회한 참석자의 알레르기가 더 이상 Must Avoid·후보 계산에 쓰이지 않고 **‘미확인’으로만** 표시됨.
3. 재동의(복원): `TasteCardQA.setAllergy('qe', ['새우'])` → `TasteCardQA.refresh()` → 초기 상태로 복귀.

### T4. 미분류 입력 → B1 보류
1. 기본 시나리오: **QA-03** · **QA-04** · **S0** 모두 `B1` 배지와 “추천 보류” 문구 확인.
2. QA-01 에서 직접 입력: `TasteCardQA.setAllergy('qe', ['새우','먹으면 두드러기'])` → `TasteCardQA.refresh()`
   - 실측: 배지 “알레르기 정보 확인 필요 1명” + “분류 불가 알레르기 1건 → 추천 보류” · Good Match 0(“분류할 수 없는 알레르기 항목이 있어 맞춤 메뉴 추천을 보류했어요.”) · 확인 필요 후보 0.
3. 확인: 미분류 항목이 하나라도 있으면 **추천 후보가 0개로 보류**되고, 입력 원문(`rawKey`)은 화면에 그대로 노출되지 않습니다.

### T5. 쌀국수 구성요소별 판정 (QA-02 · QA Round 1·2)
1. **QA-02** 열기 → Menu Guide.
   - Must Avoid: **밀** · Good Match **0** · 확인 필요 후보 **5**(**쌀국수**·사시미·볶음밥·새우튀김·튀김).
   - 쌀국수 카드 실측:
     - `메인` 칩 · `확인 필요` 배지
     - `밀 구성: 면 확인된 없음 · 육수 재료 정보 부족 · 소스 확인 필요 · 고명 확인 필요 · 조리 환경 확인 필요`
     - 확인 사항: `밀 — 소스: 함유 가능성 · 확인 필요 (소스·양념 가능)` / `밀 — 소스: 대표 재료만 등재된 메뉴예요 — 밀 포함 여부 확인 필요` / `밀 — 고명: …` / `밀 — 조리 환경: …` / `밀 — 육수: 재료 정보 부족 · 확인 필요`
     - `식당 레시피·교차접촉 확인 후 주문`
2. 확인: ‘면’은 확인된 없음이지만 육수·소스·고명·조리 환경이 불확실해 **Good Match 로 승격되지 않음** · “밀 없음” 같은 단정 문구 0.

### T6. 외부 요약 미리보기 · 재검증 (QA-01 · QA round 2)
1. **QA-01** → 하단 고정 **[요약 미리보기]** 클릭.
   - 경고 3종(중립 안내 / 철회 불가 / 재확인) + 요약 본문.
   - 실측 본문: 헤더 `[모임 메뉴 참고사항 — 참고용, 안전 보장 아님]` → 고정 안내 3줄(`※ 실제 예약 인원은 따로 확인해 주세요.` / `※ 이 요약에는 알레르기 정보가 포함되지 않았습니다. 모든 참석자의 알레르기 여부를 예약·주문 전에 별도로 확인해 주세요.` / `※ 이 요약에는 추천 메뉴와 알레르기 정보가 담겨 있지 않습니다. 메뉴와 재료는 식당 및 모임 화면에서 직접 확인해 주세요.`) → 비민감 정보(`· 논알코올 옵션 요청 있음` · `· 피해 주실 재료: 고수` · `· 선호: 프렌치 · 일식` · `· 요청 사항: …` · `· 음료: …`) → 푸터.
   - **추천 메뉴 줄 없음 · 알레르기 항목명 없음 · 인원수 숫자 없음.**
2. **[요약 복사]** → “요약 복사 완료”. 클립보드 텍스트 = 미리보기 본문과 글자 단위 동일.
3. **재검증(차분 추론 보완 확인 · QA round 2)**: 미리보기 모달을 닫지 말고 Console에서 `TasteCardQA.setAllergy('qg', ['새우'])` 실행 → 모달의 **[요약 복사]** 클릭 → 재조회 후 요약이 이전과 **동일**하므로 “요약 복사 완료” · 클립보드 텍스트가 변경 전과 글자 단위로 같음(추천 메뉴 줄 0 · 알레르기 원문 0).
   - (이전 검수판 `7651ffd` 는 이때 요약 내용이 달라져 “내용이 바뀌어 다시 확인이 필요해요”로 무효화되었음 — Round 2 는 외부 요약이 알레르기 상태에 의존하지 않아 변경이 없음. 비민감 내용(선호 등)이 바뀌었을 때의 무효화·재확인은 자동 테스트 `MG-04-13` 으로 검증 — 앱 UI 에 선호 편집이 없어 검수판에서는 재현 불가.)
4. **QA-06** 미리보기: 1인 모임 경고 “공개 명함이 1장이라 이 요약은 한 사람의 취향만 반영합니다.” 표시(이 경고는 모달 안에만, 외부 요약 텍스트·클립보드에는 없음).

### T7. 차분 추론 확인 — 알레르기 공개·철회에도 외부 요약 동일 (QA round 2 · QA-07)
1. [QA 시나리오] → **QA-07** (또는 QA-05) → [모임 취향] → [Menu Guide].
2. Console:
   ```js
   await TasteCardQA.summaryText()            // ① 미공개 상태 요약 (참석자 L 미공개)
   TasteCardQA.setAllergy('ql', ['새우']); TasteCardQA.refresh()
   await TasteCardQA.summaryText()            // ② 참석자 L 공개 상태 요약 → ①과 글자 단위 동일해야 함
   await TasteCardQA.copySummary()            // ③ 클립보드도 ①과 동일 · '새우' 0
   TasteCardQA.withdrawAllergy('ql'); TasteCardQA.refresh()
   await TasteCardQA.summaryText()            // ④ 철회 후에도 ①과 동일
   ```
   - 실측(로컬 검증): ①=②=④ (true) · 클립보드 동일(true) · ②에서 내부 화면 Must Avoid 에 `새우` 추가(내부 화면은 정상적으로 달라짐) · 요약 텍스트에는 `새우` 0.
3. `TasteCardQA.openMenuGuide()` 로 들어간 뒤 `TasteCardQA.copySummary()` 로 바로 클립보드 출력을 비교할 수 있습니다.

### T8. 다크 테마 · 모바일 390px · 태블릿 · 명함첩 내비게이션
1. 모바일 390×844: 좌우 넘침 없음.
2. 다크 테마: [내 카드] → [개인정보 설정] 화면의 **화면 테마**에서 **Obsidian** 선택 → 모임 → Menu Guide. 어두운 배경에서 경고 배너·Must Avoid 알레르기 배지 대비 확인.
3. 태블릿 768px: 후보 카드 2열 그리드.
4. 최상위 내비게이션(QA-08): 최상위 `내 카드 · 내 모임 · 명함첩` · 하위 `저장한 명함 · 검색 · 팔로워 · 요청` · [명함첩] → 목록 제목 `저장한 명함` · 요청 대기 시 `명함첩 (N)` 배지 · `네트워크` 문구 0.

### T9. 화면 순서 · 조작 (간단 확인)
- ① sticky 경고 배너 → ② 한 줄 요약(Must Avoid 먼저) → ③ Must Avoid(기본 펼침) → ④ 확인 필요 사항 → ⑤ Better Avoid → ⑥ Good Match → ⑥-2 확인 필요 후보 → ⑦ 취향 충돌(토글) → ⑧ Drink Guide → ⑨ Dining Note → ⑩ 식당 예약 참고사항 → 하단 고정 [요약 미리보기].
- 아코디언 터치 영역 44px, 다크/라이트 모두 가로 넘침 0.

---

## 5. 배포 파일 · 무결성

| 구분 | 내용 |
|---|---|
| 원본 그대로(바이트 동일, `e850ee2`) | `app.js` · `boot.js` · `theme.js` · `share-png.js` · `store-v3.js` · `server-adapter.js` · `logic/search-filter.js` · `mock/memory-adapter.js` · `styles/v3-network.css` · `ui/*.js` 13개 · `ui/menu-guide-lexicon.json` · `ui/menu-catalog.ko.json` |
| 프리뷰 전용 변경 | `index.html`(상단 QA 배너 1줄 + 배너·[QA 시나리오] 대화상자 CSS + `qa-preview.js` 로드 1줄 + title/meta) · `qa-preview.js`(QA 시나리오 가상 참석자·모임 + 데이터 변경 도우미 + Round 2 도우미/시나리오) · `README.md` · `.nojekyll` |
| 제외 | `v3/docs/**` · `v3/*.md` 통합 문서 · `schema_v3.sql` · `tests/**` · `migrations/**` · `.github/**` · 키·환경 파일 일체 |

**보안·개인정보 스캔 결과 (복사본 전체)**
- 인증 토큰(JWT `eyJ…`) · 비밀키 · API 키 · 비밀번호: **0건**
- 외부 DB / Supabase 프로젝트 도메인: **0건** — `store-v3.js`·`server-adapter.js` 주석에 ‘Supabase’ 단어만 있고 URL·키는 없습니다(서버 어댑터는 호스트가 `window.__TASTECARD_V3_SERVER__`를 주입할 때만 동작하며 이 사이트는 주입하지 않음).
- 실제 개인정보(전화번호·주민번호·실제 이메일·주소): **0건**. 원본 시드의 `demo-a@example.invalid` ~ `demo-d@example.invalid` 4건은 RFC 2606 예약 TLD `.invalid` 가상 주소(수신 불가)입니다. 표시 이름(가상테스터A·홍길동·박서연·이도윤·QA 참석자 E~P)은 모두 원본 데모 시드·가상 인물입니다.
- 외부 요청: **0건** — CSP `default-src 'self'; connect-src 'self'`. `fetch`는 같은 사이트의 `ui/menu-guide-lexicon.json` · `ui/menu-catalog.ko.json` 두 파일뿐.
- 사전(`menu-guide-lexicon.json`)의 법령 출처 URL 3건(law.go.kr · mfds.go.kr · eur-lex.europa.eu)은 **인용 문자열(데이터)** 이며 불러오지(fetch) 않습니다.
- 저장소: `localStorage`는 앱 테마·선택 사용자·명함 색 캐시에만 사용(원본 동작 그대로). 인증 정보 저장 없음.

---

## 6. 알려진 제약

- 새로고침(F5) 시 가상 데이터·변경 내용 초기화(메모리 어댑터).
- 앱 UI에 알레르기 편집·모임별 공개 동의 토글이 없어 데이터 변경은 `TasteCardQA` 콘솔 도우미로 합니다(§3).
- 외부 요약은 QA round 2 부터 **추천 메뉴를 항상 생략**합니다(알레르기 상태 차분 추론 방지 · 안전·개인정보 우선). 메뉴 추천은 내부 화면(Good Match·확인 필요 후보)에서 확인.
- `navigator.share`는 지원 기기에서만 동작하고, 미지원이면 “이 브라우저에서는 공유를 지원하지 않아요. 요약을 복사해 주세요.”로 안내합니다.
- 이 사이트는 **Menu Guide v2.1 QA 스냅샷**입니다. `feat/v3.0`의 Stage 5.5 보안 보완·Private Broadcast 등은 포함되지 않습니다.
- 원본 저장소 보호 대상·Draft PR #1·`ci.yml`·`tastecard-preview`·DB는 이 배포와 무관하게 **무변경**이며 비용은 **₩0**입니다.
- 이 검수판은 **검수 전용 가상 데이터**이며 실제 개인정보·운영 인증 경로가 없습니다. 실기기 검수 체크리스트는 `tastecard` 저장소 `fix/menu-guide-qa-round2` 의 `v3/docs/QA-ROUND2-DEVICE-CHECKLIST.md` 참고.

---

*기준: `jeune-kim/tastecard` `fix/menu-guide-qa-round2` `e850ee2` (2026-12-25 · Round 1 `c89730e` 포함) · 직전 스냅샷 `7651ffd` · 문의는 픽희에게.*
