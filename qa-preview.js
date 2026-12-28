/* ============================================================
   TasteCard v3 — Menu Guide v2.1 QA PREVIEW 전용 보강 파일 (qa-preview.js)
   ------------------------------------------------------------
   · 이 파일은 `tastecard-v3-preview` 배포 복사본에만 있습니다.
     원본 저장소(jeune-kim/tastecard fix/menu-guide-qa-round2 e850ee2)에는 없습니다.
   · QA Round 2 (2026-12-25): 시나리오 기대값을 Round 1+2 동작(확인 필요 후보 · 최상위 '명함첩' ·
     외부 요약 차분 추론 보완)에 맞게 갱신. 도우미 openMenuGuide/summaryText/copySummary 추가.
   · 하는 일 (딱 두 가지):
       1) 가상 QA 시나리오용 참석자·모임을 App.SEED / App.GATHERINGS 뒤에 덧붙임
          (100% 가상 데이터 · MemoryAdapter 메모리 전용 · 서버/DB/인증 없음).
       2) QA 가 화면을 새로고침하지 않고 데이터를 바꿔 볼 수 있는 도우미 window.TasteCardQA
          + 상단 배너의 [QA 시나리오] 대화상자.
   · 건드리지 않는 것: menu-guide-model.js · menu-guide-view.js · menu-guide-lexicon.json ·
     menu-catalog.ko.json · memory-adapter.js · room-view.js · app.js (원본 53b237b 그대로).
   · 새로고침(F5)하면 모든 가상 데이터가 처음 상태로 돌아갑니다(메모리 어댑터).
   ============================================================ */
(function () {
  'use strict';
  var V = window.TasteCardV3;
  if (!V || !V.App || !Array.isArray(V.App.SEED) || !Array.isArray(V.App.GATHERINGS)) return;
  var SEED = V.App.SEED;
  var GATHERINGS = V.App.GATHERINGS;
  function has(arr, key, val) { return arr.some(function (x) { return x && x[key] === val; }); }

  /* ---------- 1) QA 시나리오용 가상 참석자 (실명·연락처·토큰 없음) ---------- */
  var QA_USERS = [
    {
      userId: 'qe', handle: 'demo_e', isPermanent: true, archiveConsent: true, searchable: true, updatedAt: '2026-12-24',
      card: { nameKo: 'QA 참석자 E', nameEn: 'Demo E', likes: ['프렌치'], avoids: ['고수'], drinkPrefs: ['와인'], notes: ['조용한 자리'], into: ['와인'], regions: ['서울'] },
      sensitive: { allergyCollectConsent: true, allergyStatus: 'listed', allergies: ['새우'] }
    },
    {
      userId: 'qf', handle: 'demo_f', isPermanent: true, archiveConsent: true, searchable: true, updatedAt: '2026-12-24',
      card: { nameKo: 'QA 참석자 F', nameEn: 'Demo F', likes: ['프렌치', '일식'], avoids: ['고수'], drinkPrefs: ['사케'], notes: ['조용한 자리'], into: ['미술'], regions: ['한남'], cardColor: 'Navy' },
      sensitive: { allergyCollectConsent: true, allergyStatus: 'listed', allergies: ['땅콩'] }
    },
    {
      userId: 'qg', handle: 'demo_g', isPermanent: true, archiveConsent: true, searchable: true, updatedAt: '2026-12-24',
      card: { nameKo: 'QA 참석자 G', nameEn: 'Demo G', likes: ['프렌치'], avoids: [], drinkPrefs: [], noAlcohol: true, notes: ['코스 요리 선호'], into: ['러닝'], regions: ['청담'], cardColor: 'Sage' },
      sensitive: { allergyCollectConsent: true, allergyStatus: 'none', allergies: [] }
    },
    {
      userId: 'qh', handle: 'demo_h', isPermanent: true, archiveConsent: true, searchable: true, updatedAt: '2026-12-24',
      card: { nameKo: 'QA 참석자 H', nameEn: 'Demo H', likes: ['중식', '쌀국수'], avoids: [], drinkPrefs: ['차'], notes: ['빠른 식사도 괜찮음'], into: ['영화'], regions: ['마포'], cardColor: 'Sand' },
      sensitive: { allergyCollectConsent: true, allergyStatus: 'listed', allergies: ['밀'] }
    },
    {
      userId: 'qi', handle: 'demo_i', isPermanent: true, archiveConsent: true, searchable: true, updatedAt: '2026-12-24',
      card: { nameKo: 'QA 참석자 I', nameEn: 'Demo I', likes: ['중식', '일식'], avoids: [], drinkPrefs: [], notes: [], into: ['사진'], regions: ['여의도'], cardColor: 'Rose' },
      sensitive: { allergyCollectConsent: true, allergyStatus: 'none', allergies: [] }
    },
    {
      userId: 'qj', handle: 'demo_j', isPermanent: true, archiveConsent: true, searchable: true, updatedAt: '2026-12-24',
      card: { nameKo: 'QA 참석자 J', nameEn: 'Demo J', likes: ['프렌치'], avoids: [], drinkPrefs: ['와인'], notes: [], into: ['골프'], regions: ['서울'], cardColor: 'Lavender' },
      sensitive: { allergyCollectConsent: true, allergyStatus: 'listed', allergies: ['먹으면 두드러기'] }
    },
    {
      userId: 'qk', handle: 'demo_k', isPermanent: true, archiveConsent: true, searchable: true, updatedAt: '2026-12-24',
      card: { nameKo: 'QA 참석자 K', nameEn: 'Demo K', likes: ['프렌치', '일식'], avoids: [], drinkPrefs: ['탄산수'], notes: [], into: ['와인'], regions: ['서울'], cardColor: 'Forest Green' },
      sensitive: { allergyCollectConsent: true, allergyStatus: 'listed', allergies: ['shellfish'] }
    },
    {
      userId: 'qp', handle: 'demo_p', isPermanent: true, archiveConsent: true, searchable: true, updatedAt: '2026-12-24',
      card: { nameKo: 'QA 참석자 P', nameEn: 'Demo P', likes: ['프렌치'], avoids: [], drinkPrefs: ['와인'], notes: [], into: ['와인'], regions: ['서울'] },
      sensitive: { allergyCollectConsent: true, allergyStatus: 'listed', allergies: ['면'] }
    },
    {
      userId: 'ql', handle: 'demo_l', isPermanent: true, archiveConsent: true, searchable: true, updatedAt: '2026-12-24',
      card: { nameKo: 'QA 참석자 L', nameEn: 'Demo L', likes: ['프렌치'], avoids: ['고수'], drinkPrefs: ['와인'], notes: [], into: ['서핑'], regions: ['부산'] },
      sensitive: { allergyCollectConsent: true, allergyStatus: 'listed', allergies: ['갑각류'] }
    }
  ];
  QA_USERS.forEach(function (u) { if (!has(SEED, 'userId', u.userId)) SEED.push(u); });

  function dAll(members, hide) {
    var d = {};
    members.forEach(function (m) { d[m] = { contact: false, allergy: hide.indexOf(m) < 0 }; });
    return d;
  }

  /* ---------- 2) QA 시나리오 모임 (가상) ----------
     · 모든 모임은 현재 사용자(actor)가 참석자여야 '내 모임'에 보입니다 → 시나리오별 actor 를 지정.
     · disclosures.allergy=true 인 참석자만 알레르기 항목이 공개됩니다(동의 원칙 그대로). */
  var QA_GATHERINGS = [
    {
      id: 'qa-01-classified', slug: 'qa-01-classified', title: 'QA-01 · 분류 알레르기 (새우·땅콩·없음)',
      date: '2027-01-15', description: 'QA 시나리오 — Must Avoid 우선(새우·땅콩) · 가능성/확인 필요 · Good Match',
      active: true, members: ['qe', 'qf', 'qg'], host: 'qe', disclosures: dAll(['qe', 'qf', 'qg'], [])
    },
    {
      id: 'qa-02-wheat-noodle', slug: 'qa-02-wheat-noodle', title: 'QA-02 · 밀 알레르기 + 중식 (confirmedAbsent vs possible)',
      date: '2027-01-16', description: 'QA 시나리오 — 쌀국수(confirmedAbsent · 확인된 없음) 와 가능성(possible) 표시 비교',
      active: true, members: ['qh', 'qi'], host: 'qh', disclosures: dAll(['qh', 'qi'], [])
    },
    {
      id: 'qa-03-unclassified', slug: 'qa-03-unclassified', title: 'QA-03 · 미분류 자유 입력 → B1 보류',
      date: '2027-01-17', description: 'QA 시나리오 — 자유 입력 알레르기 "먹으면 두드러기" → 분류 불가 → 맞춤 추천 보류',
      active: true, members: ['qj', 'qe', 'qg'], host: 'qj', disclosures: dAll(['qj', 'qe', 'qg'], [])
    },
    {
      id: 'qa-04-ambiguous', slug: 'qa-04-ambiguous', title: 'QA-04 · 모호한 표현 (shellfish · 면) → 확인 필요',
      date: '2027-01-18', description: 'QA 시나리오 — 영문 shellfish(갑각류/연체류 모호) · "면"(원재료 불명확) → 확인 필요 · B1 보류',
      active: true, members: ['qk', 'qp', 'qg'], host: 'qk', disclosures: dAll(['qk', 'qp', 'qg'], [])
    },
    {
      id: 'qa-05-private', slug: 'qa-05-private', title: 'QA-05 · 알레르기 미공개 참석자 (동의 철회 테스트)',
      date: '2027-01-19', description: 'QA 시나리오 — 알레르기 미공개 1명(참석자 L) → 확인 필요 배지 · 동의 철회·재동의 테스트',
      active: true, members: ['qe', 'ql'], host: 'qe', disclosures: dAll(['qe', 'ql'], ['ql'])
    },
    {
      id: 'qa-06-single', slug: 'qa-06-single', title: 'QA-06 · 1인 모임 (D1 1인 경고)',
      date: '2027-01-20', description: 'QA 시나리오 — 공개 명함 1장 → 외부 요약 미리보기의 1인 모임 경고 문구',
      active: true, members: ['qg'], host: 'qg', disclosures: dAll(['qg'], [])
    }
  ];
  QA_GATHERINGS.forEach(function (g) { if (!has(GATHERINGS, 'id', g.id)) GATHERINGS.push(g); });

  /* ---------- 3) QA 시나리오 목록 (README.md 와 같은 내용) ---------- */
  var SCENARIOS = [
    {
      id: 'S0', title: '초기 시드 · 와인 모임 (가상) — 미분류 알레르기 → B1 보류',
      actor: 'a', actorLabel: '가상테스터A (demo_a)', slug: 'demo-room-1',
      expect: '원본 시드 그대로. Must Avoid 갑각류 · 배지 2개(알레르기 정보 확인 필요 1명 · 분류 불가 알레르기 1건 → 추천 보류) · 후보 0. 외부 요약 미리보기: 추천 메뉴 줄 없음 · 고정 안내 3줄.'
    },
    {
      id: 'QA-01', title: '분류 알레르기 (새우·땅콩·없음) — Must Avoid 우선 · 확인 필요 후보',
      actor: 'qe', actorLabel: 'QA 참석자 E (demo_e)', slug: 'qa-01-classified',
      expect: 'Must Avoid(새우·땅콩)가 Good Match보다 위(기본 펼침) · Good Match 0 · 확인 필요 후보 5(프렌치 코스·사시미·연어구이·튀김·스테이크 · 역할 칩·확인 필요 배지) · 외부 요약 미리보기: 추천 메뉴 줄 0 · 알레르기 원문 0.'
    },
    {
      id: 'QA-02', title: '밀 알레르기 + 중식 · 쌀국수 구성요소별 판정',
      actor: 'qh', actorLabel: 'QA 참석자 H (demo_h)', slug: 'qa-02-wheat-noodle',
      expect: 'Must Avoid 밀 · Good Match 0 · 확인 필요 후보 5(쌀국수·사시미·볶음밥·새우튀김·튀김). 쌀국수 카드에 "밀 구성: 면 확인된 없음 · 육수 재료 정보 부족 · 소스 확인 필요 · 고명 확인 필요 · 조리 환경 확인 필요" + 구성요소별 확인 사항.'
    },
    {
      id: 'QA-03', title: '미분류 자유 입력 → B1 보류',
      actor: 'qj', actorLabel: 'QA 참석자 J (demo_j)', slug: 'qa-03-unclassified',
      expect: '자유 입력 "먹으면 두드러기"(참석자 J) → 분류 불가 → B1 보류(후보 0) · 배지 2개(확인 필요 1명 · 분류 불가 알레르기 1건) · Must Avoid 새우(참석자 E 공개분).'
    },
    {
      id: 'QA-04', title: '모호한 표현 (shellfish · 면) → B1 보류',
      actor: 'qk', actorLabel: 'QA 참석자 K (demo_k)', slug: 'qa-04-ambiguous',
      expect: 'shellfish(갑각류/연체류 모호) · "면"(원재료 불명확) → B1 2건 · 배지 2개(확인 필요 2명) · 후보 0 · Must Avoid 0.'
    },
    {
      id: 'QA-05', title: '알레르기 미공개 참석자 (동의 철회 테스트)',
      actor: 'qe', actorLabel: 'QA 참석자 E (demo_e)', slug: 'qa-05-private',
      expect: '참석자 L 미공개 → "알레르기 미확인 참석자 1명 — 주문 전 직접 확인 필요" 배지 · Must Avoid 새우(참석자 E 공개분) · Good Match 0 · 확인 필요 후보 4(프렌치 코스·연어구이·스테이크·젤리 디저트). 철회: TasteCardQA.withdrawAllergy(\'qe\') → refresh() → Must Avoid 새우가 사라짐 · 재동의 setAllergy(\'qe\', [\'새우\']).'
    },
    {
      id: 'QA-06', title: '1인 모임 (D1 1인 경고 · 프렌치 Good Match)',
      actor: 'qg', actorLabel: 'QA 참석자 G (demo_g)', slug: 'qa-06-single',
      expect: '공개 명함 1장 → Good Match 4(프렌치 코스·연어구이·스테이크·젤리 디저트) · 미리보기 모달에 "공개 명함이 1장이라 이 요약은 한 사람의 취향만 반영합니다." 내부 경고(외부 요약 텍스트·클립보드에는 미포함) · 외부 요약은 다른 모임과 같은 고정 안내 3줄·추천 메뉴 줄 없음.'
    },
    {
      id: 'QA-07', title: '차분 추론 확인 — 알레르기 공개·철회에도 외부 요약 동일',
      actor: 'qe', actorLabel: 'QA 참석자 E (demo_e)', slug: 'qa-05-private',
      expect: 'TasteCardQA.openMenuGuide() → summaryText() 로 요약(고정 안내 3줄 · 추천 메뉴 줄 0) 기록 → TasteCardQA.setAllergy(\'ql\', [\'새우\']) → refresh() → 다시 summaryText()/copySummary(): 글자 단위로 완전히 같아야 함(알레르기 원문 0 · 인원수 0). 로 되돌리기: withdrawAllergy(\'ql\').'
    },
    {
      id: 'QA-08', title: '최상위 명함첩 내비게이션 (내 카드 · 내 모임 · 명함첩)',
      actor: 'a', actorLabel: '가상테스터A (demo_a)', slug: 'demo-room-1',
      expect: '상단 최상위 탭 = 내 카드 · 내 모임 · 명함첩(네트워크 없음) · 하위 = 저장한 명함 · 검색 · 팔로워 · 요청(중복 명함첩 없음) · 명함첩 탭 → 목록 제목 "저장한 명함" · 요청 대기 시 "명함첩 (N)" 배지.'
    }
  ];

  function app() { return window.__tc3App || null; }
  function currentActor() { var sel = document.getElementById('actor'); return sel ? sel.value : null; }
  function toast(msg, tone) {
    var a = app();
    if (a && a.host && typeof a.host.toast === 'function') a.host.toast(msg, tone || 'ok');
  }
  function cleanList(items) {
    var arr = Array.isArray(items) ? items : [items];
    return arr.map(function (x) { return String(x == null ? '' : x).trim(); }).filter(function (x) { return x.length > 0; });
  }

  /**
   * 알레르기 수정/추가 — 현재(또는 지정) 사용자의 알레르기 목록을 통째로 바꿉니다.
   *   TasteCardQA.setAllergy(['새우', '먹으면 두드러기'])   // 현재 사용자
   *   TasteCardQA.setAllergy('qf', ['땅콩', '우유'])        // 다른 참석자 지정
   * 빈 배열이면 '없음(명시적)'이 됩니다. 바뀐 내용을 화면에 반영하려면 TasteCardQA.refresh().
   */
  function setAllergy(userId, items) {
    var uid, list;
    if (Array.isArray(userId) || typeof userId === 'string' && items === undefined && arguments.length === 1) {
      uid = currentActor(); list = cleanList(userId);
    } else {
      uid = userId || currentActor(); list = cleanList(items);
    }
    var a = app();
    if (!a || !uid) return Promise.reject(new Error('앱이 아직 준비되지 않았습니다.'));
    return Promise.resolve(a.getAdapter(uid).profile.setSensitive({
      allergyCollectConsent: true,
      allergyStatus: list.length ? 'listed' : 'none',
      allergies: list
    })).then(function () {
      toast('알레르기 변경 · ' + uid + ' → ' + (list.length ? list.join(', ') : '없음') + ' · 화면 갱신은 TasteCardQA.refresh()', 'ok');
      return { userId: uid, allergies: list, allergyStatus: list.length ? 'listed' : 'none' };
    });
  }

  /**
   * 알레르기 동의 철회 — allergyCollectConsent=false 로 만들어 알레르기 항목을 공개하지 않습니다(미공개 참석자).
   *   TasteCardQA.withdrawAllergy()      // 현재 사용자
   *   TasteCardQA.withdrawAllergy('qf')  // 다른 참석자 지정
   */
  function withdrawAllergy(userId) {
    var uid = userId || currentActor();
    var a = app();
    if (!a || !uid) return Promise.reject(new Error('앱이 아직 준비되지 않았습니다.'));
    return Promise.resolve(a.getAdapter(uid).profile.setSensitive({ allergyCollectConsent: false })).then(function () {
      toast('알레르기 동의 철회 · ' + uid + ' → 미공개 처리 · 화면 갱신은 TasteCardQA.refresh()', 'ok');
      return { userId: uid, withdrawn: true };
    });
  }

  /** 현재 화면(모임방·Menu Guide)을 다시 읽습니다 — 탭을 오가거나 새로고침(F5) 없이 반영. */
  function refresh() {
    try { document.dispatchEvent(new Event('visibilitychange')); } catch (e) { /* ignore */ }
    return true;
  }

  /** 사용자(가상) 전환 — 상단 드롭다운과 같은 동작. */
  function as(actorId) {
    var sel = document.getElementById('actor');
    if (!sel) return Promise.reject(new Error('사용자 선택 상자가 없습니다.'));
    sel.value = actorId;
    sel.dispatchEvent(new Event('change'));
    return new Promise(function (res) { setTimeout(res, 250); });
  }

  /** QA 시나리오 모임 열기 (사용자 전환 → 해당 모임 화면). */
  function openScenario(sc) {
    var s = typeof sc === 'string' ? SCENARIOS.filter(function (x) { return x.id === sc || x.slug === sc; })[0] : sc;
    if (!s) return Promise.reject(new Error('알 수 없는 시나리오입니다.'));
    var a = app();
    if (!a) return Promise.reject(new Error('앱이 아직 준비되지 않았습니다.'));
    closeDialog();
    return as(s.actor).then(function () { return a.show('room', { slug: s.slug }); }).then(function () {
      toast(s.id + ' 모임을 열었습니다 · 상단 [모임 취향] → [Menu Guide] 탭을 누르세요', 'ok');
      return s.slug;
    });
  }

  /* ---------- QA 시나리오 대화상자 ---------- */
  var dialogEl = null;
  function closeDialog() {
    if (!dialogEl) return;
    try { dialogEl.close(); } catch (e) { /* ignore */ }
    if (dialogEl.parentNode) dialogEl.parentNode.removeChild(dialogEl);
    dialogEl = null;
  }
  function openDialog() {
    closeDialog();
    var doc = document;
    var d = doc.createElement('dialog');
    d.className = 'qa-dialog';
    d.setAttribute('data-qa-dialog', 'true');
    var h = doc.createElement('h2'); h.textContent = 'Menu Guide v2.1 · QA 시나리오'; d.appendChild(h);
    var hint = doc.createElement('p'); hint.className = 'qa-hint';
    hint.textContent = '모든 데이터는 가상(메모리 전용)입니다. [이 모임 열기] → 모임 화면의 [모임 취향] → [Menu Guide] 순서로 들어가세요. 새로고침하면 초기 상태로 돌아갑니다.';
    d.appendChild(hint);
    SCENARIOS.forEach(function (s) {
      var card = doc.createElement('section'); card.className = 'qa-sc'; card.setAttribute('data-qa-scenario', s.id);
      var t = doc.createElement('h3'); t.textContent = s.id + ' · ' + s.title; card.appendChild(t);
      var m1 = doc.createElement('p'); m1.className = 'qa-meta'; m1.textContent = '사용자(가상): ' + s.actorLabel + ' · 모임 slug: ' + s.slug; card.appendChild(m1);
      var ex = doc.createElement('p'); ex.className = 'qa-expect'; ex.textContent = '확인: ' + s.expect; card.appendChild(ex);
      var b = doc.createElement('button'); b.type = 'button'; b.className = 'qa-open'; b.textContent = '이 모임 열기';
      b.setAttribute('data-qa-open', s.id);
      b.onclick = function () { openScenario(s); };
      card.appendChild(b);
      d.appendChild(card);
    });
    var row = doc.createElement('div'); row.className = 'qa-row';
    var close = doc.createElement('button'); close.type = 'button'; close.textContent = '닫기';
    close.onclick = closeDialog; row.appendChild(close);
    d.appendChild(row);
    d.oncancel = function (ev) { ev.preventDefault(); closeDialog(); };
    doc.body.appendChild(d);
    dialogEl = d;
    try { d.showModal(); } catch (e) { d.setAttribute('open', 'open'); }
  }

  function bind() {
    var btn = document.getElementById('qaScenariosBtn');
    if (btn) btn.onclick = openDialog;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();

  /** (Round 2) 현재 모임방에서 [모임 취향] → [Menu Guide] 까지 들어가기. */
  function openMenuGuide() {
    return new Promise(function (resolve, reject) {
      var tab = document.querySelector('#root [data-room-tab=\"taste\"]');
      if (!tab) { reject(new Error('모임방 화면이 아닙니다. 먼저 TasteCardQA.openScenario(...) 를 실행하세요.')); return; }
      tab.click();
      setTimeout(function () {
        var seg = document.querySelector('#root [data-taste-view=\"menu-guide\"]');
        if (!seg) { reject(new Error('Menu Guide 세그먼트를 찾지 못했습니다.')); return; }
        seg.click();
        var n = 0;
        var t = setInterval(function () {
          n++;
          var host = document.querySelector('#root [data-menu-guide-host]');
          if (host && host.querySelector('[data-mg-section], [data-mg-layer-a], [data-mg-error]')) { clearInterval(t); resolve(true); }
          else if (n > 60) { clearInterval(t); reject(new Error('Menu Guide 계산 시간 초과')); }
        }, 100);
      }, 250);
    });
  }

  /** (Round 2) 현재 Menu Guide 의 외부 요약 텍스트(미리보기와 같은 값)를 읽고 대화상자를 닫는다. */
  function summaryText() {
    var btn = document.querySelector('#root [data-mg-action=\"preview\"]');
    if (!btn) return Promise.reject(new Error('Menu Guide 가 열려 있지 않습니다. TasteCardQA.openMenuGuide() 먼저 실행하세요.'));
    btn.click();
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        var pre = document.querySelector('[data-mg-preview-text]');
        var txt = pre ? pre.textContent : null;
        var d = document.querySelector('[data-mg-preview]');
        if (d) { try { d.close(); } catch (e) { /* ignore */ } if (d.parentNode) d.parentNode.removeChild(d); }
        if (txt == null) reject(new Error('미리보기 텍스트를 읽지 못했습니다.')); else resolve(txt);
      }, 150);
    });
  }

  /** (Round 2) 미리보기 대화상자에서 [요약 복사]까지 누르고 클립보드 텍스트를 돌려준다(차분 추론 비교용). */
  function copySummary() {
    var btn = document.querySelector('#root [data-mg-action=\"preview\"]');
    if (!btn) return Promise.reject(new Error('Menu Guide 가 열려 있지 않습니다. TasteCardQA.openMenuGuide() 먼저 실행하세요.'));
    btn.click();
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        var cp = document.querySelector('[data-mg-action=\"copy\"]');
        if (!cp) { reject(new Error('요약 복사 버튼을 찾지 못했습니다.')); return; }
        cp.click();
        setTimeout(function () {
          var read = (navigator.clipboard && navigator.clipboard.readText) ? navigator.clipboard.readText() : Promise.reject(new Error('clipboard API 없음'));
          Promise.resolve(read).then(function (clip) {
            var d = document.querySelector('[data-mg-preview]');
            if (d) { try { d.close(); } catch (e) { /* ignore */ } if (d.parentNode) d.parentNode.removeChild(d); }
            resolve(clip);
          }).catch(function (e) { resolve('(클립보드 읽기 불가: ' + (e && e.message || e) + ')'); });
        }, 450);
      }, 150);
    });
  }

  window.TasteCardQA = {
    scenarios: SCENARIOS.slice(),
    setAllergy: setAllergy,
    withdrawAllergy: withdrawAllergy,
    refresh: refresh,
    as: as,
    openScenario: openScenario,
    openDialog: openDialog,
    openMenuGuide: openMenuGuide,
    summaryText: summaryText,
    copySummary: copySummary
  };
})();
