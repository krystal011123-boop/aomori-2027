/*
 * 여행 일정 데이터
 * ─────────────────────────────────────────────
 * 일정·장소를 바꾸려면 이 파일만 수정하면 됩니다.
 *
 * places  : 지도에 표시되는 장소 (lat/lng = 위도/경도)
 *           approx: true  → "대략적인 위치"로 표시
 *           minor : true  → 작은 점 마커 (투어 경유지 등)
 *           far   : true  → 아오모리 밖 (인천공항) — 항공 경로로만 표시
 *           q     : 구글 지도 검색어
 * days    : 날짜별 일정. flow 안의 항목 순서 = 화면/지도 순서
 *           { via: '...' }  → 일정 사이의 이동 안내 (번호 없음)
 *           s / e           → 시작·종료 시각 (일본 시각 = 한국 시각, UTC+9)
 *           place           → places 의 키
 *           tour            → 투어 경로(장소 키 배열) — 지도에 점선으로 표시
 *           alts            → 대안 일정 장소
 */
window.TRIP = {
  title: '아오모리 가족 겨울여행',
  period: '2027. 1. 7 (목) — 1. 10 (일) · 3박 4일',
  facts: ['성인 4명', '오이라세 계류 호텔', '조·석식 포함'],
  tz: '+09:00',

  groups: [
    { id: 'air', label: '공항' },
    { id: 'stay', label: '숙소' },
    { id: 'hakkoda', label: '하코다산' },
    { id: 'oirase', label: '오이라세 계류 · 빙폭' },
    { id: 'food', label: '식당' },
    { id: 'alt', label: '대안 일정' }
  ],

  places: {
    icn: {
      name: '인천국제공항', short: '인천공항', ja: '仁川国際空港', group: 'air', icon: 'plane',
      lat: 37.4635, lng: 126.4417, far: true, q: '인천국제공항',
      desc: '출국 · 귀국 공항. 1일차 07:30 도착 → 10:05 출발, 4일차 16:50 도착 예정.'
    },
    aoj: {
      name: '아오모리공항', short: '아오모리공항', ja: '青森空港', group: 'air', icon: 'plane',
      lat: 40.7341, lng: 140.6897, zoom: 13.5, q: '青森空港',
      desc: '1일차 12:40 도착 예정 · 공항 점심 후 호텔 셔틀. 4일차 출국 수속 · 점심 후 13:50 출발.'
    },
    hotel: {
      name: '오이라세 계류 호텔', short: '호텔', ja: '奥入瀬渓流ホテル', group: 'stay', icon: 'home',
      lat: 40.5764, lng: 140.9824, q: '奥入瀬渓流ホテル',
      desc: '3박 숙소 · 조·석식 포함. 라운지, 빙폭 노천온천, 램프 만들기, 빙폭 애프터눈 티.'
    },
    hakkoda: {
      name: '하코다산 로프웨이', short: '로프웨이 · 수빙', ja: '八甲田ロープウェー 山頂公園駅', group: 'hakkoda', icon: 'gondola',
      lat: 40.6809, lng: 140.8319, q: '八甲田ロープウェー 山頂公園駅',
      desc: '산록역 ↔ 산정공원역 약 10분, 표고차 약 650m. 정상 일대의 수빙(스노 몬스터)을 감상합니다.'
    },
    resthouse: {
      name: '레스트하우스 하코다', short: '레스트하우스', ja: 'レストハウス八甲田', group: 'food', icon: 'food',
      lat: 40.6759, lng: 140.8588, approx: true, q: 'レストハウス八甲田',
      desc: '로프웨이 산록역 옆 식당. 계획 메뉴: 가리비 카레 / 소바. 영업 여부는 사전 확인.'
    },
    ski: {
      name: '하코다 국제스키장', short: '국제스키장', ja: '八甲田国際スキー場', group: 'hakkoda', icon: 'ski',
      lat: 40.6772, lng: 140.8375, q: '八甲田国際スキー場',
      desc: '로프웨이 산정공원역을 기점으로 한 긴 코스가 특징. 장비 대여 → 스키 → 장비 반납.'
    },
    icefall: {
      name: '빙폭 라이트업', short: '빙폭 라이트업', ja: '馬門岩 · 千筋の滝', group: 'oirase', icon: 'snow',
      lat: 40.5326, lng: 140.9790, approx: true, q: '馬門岩 奥入瀬渓流',
      desc: '라이트 투어(약 60분): 마카도이와 · 센스지 폭포. 전체 투어(약 1시간 55분): 5곳의 빙폭을 순회.'
    },
    shiraito: {
      name: '시라이토 폭포', short: '시라이토 폭포', ja: '白糸の滝', group: 'oirase', icon: 'snow',
      lat: 40.4969, lng: 140.9544, minor: true, q: '白糸の滝 奥入瀬渓流',
      desc: '빙폭 전체 투어 경유지.'
    },
    nenokuchi: {
      name: '도와다호 네노쿠치', short: '네노쿠치', ja: '十和田湖 子ノ口', group: 'oirase', icon: 'lake',
      lat: 40.4792, lng: 140.9403, minor: true, q: '子ノ口 十和田湖',
      desc: '도와다호에서 오이라세 계류가 시작되는 지점. 빙폭 전체 투어 경유지.'
    },
    gorge: {
      name: '오이라세 계류 스노슈', short: '스노슈 워크', ja: '奥入瀬渓流 · 石ヶ戸 부근', group: 'oirase', icon: 'tree',
      lat: 40.5405, lng: 140.9789, approx: true, q: '石ヶ戸 奥入瀬渓流',
      desc: '눈 덮인 계류를 따라 걷는 스노슈 워크. 표시 위치(이시게도)는 대표 지점이며 실제 코스는 투어 안내를 따릅니다.'
    },
    kamikochi: {
      name: '쇼쿠도 가미코치', short: '가미코치', ja: '食堂 上高地', group: 'food', icon: 'food',
      lat: 40.5781, lng: 140.9952, approx: true, q: '青森県十和田市法量焼山64-177',
      desc: '야케야마 지역 식당(十和田市法量焼山). 계획 메뉴: 소고기 바라야키 정식. 영업 여부는 사전 확인.'
    },
    tsuta: {
      name: '쓰타누마', short: '쓰타누마', ja: '蔦沼', group: 'alt', icon: 'tree',
      lat: 40.6009, lng: 140.9501, q: '蔦沼',
      desc: '3일차 오후 대안 — 쓰타누마 스노슈.'
    },
    towada: {
      name: '도와다호', short: '도와다호', ja: '十和田湖 · 休屋', group: 'alt', icon: 'lake',
      lat: 40.4264, lng: 140.8927, zoom: 13, q: '十和田湖 休屋',
      desc: '3일차 오후 대안 — 도와다호 투어.'
    }
  },

  days: [
    {
      date: '2027-01-07', short: '1/7 목', dateLabel: '2027년 1월 7일 목요일',
      title: '출국 · 호텔 · 야간 빙폭', color: '#3f78ba', soft: '#e7eff9',
      flow: [
        { s: '07:30', e: '10:05', label: '07:30 / 10:05', title: '인천공항 도착 · 출발', desc: '07:30 공항 도착 → 10:05 인천 출발', place: 'icn', kind: 'flight', tags: ['출국'] },
        { via: '항공편 · 인천 → 아오모리', icon: 'plane' },
        { s: '12:40', e: '14:00', title: '아오모리공항 도착', desc: '도착 예정 · 공항에서 간단한 점심 · 셔틀 탑승', place: 'aoj', kind: 'flight', tags: ['점심', '셔틀'], check: '항공 도착시각은 예약 확정 전 재확인' },
        { via: '공항 셔틀 · 호텔로 이동', icon: 'bus' },
        { s: '16:30', e: '18:30', title: '호텔 체크인', desc: '라운지 · 빙폭 노천온천 · 호텔 석식', place: 'hotel', kind: 'hotel', tags: ['라운지', '빙폭 노천온천', '석식 18:30'] },
        { s: '20:00', e: '21:15', title: '빙폭 라이트업 · 라이트 투어', desc: '약 60분 야간 투어 · 이후 온천 및 휴식', place: 'icefall', kind: 'tour', tags: ['투어 60분', '온천'], tour: ['hotel', 'icefall', 'hotel'], info: '경유지(호텔 안내 기준): 마카도이와 · 센스지 폭포' }
      ]
    },
    {
      date: '2027-01-08', short: '1/8 금', dateLabel: '2027년 1월 8일 금요일',
      title: '하코다산 로프웨이 · 스키', color: '#21887b', soft: '#e2f3f0',
      note: '하코다산 강풍·폭설 시 2·3일차 일정 교체 검토',
      flow: [
        { s: '06:30', e: '08:50', title: '아침 온천 · 조식', desc: '온천 · 호텔 조식(07:00) · 셔틀 집합', place: 'hotel', kind: 'hotel', icon: 'onsen', tags: ['조식 07:00', '셔틀 집합'] },
        { via: '셔틀 · 09:00 호텔 출발 → 10:10 하코다산 도착', icon: 'bus' },
        { s: '09:00', e: '11:10', title: '하코다산 로프웨이 · 수빙', desc: '로프웨이 왕복 · 정상 일대 수빙 감상', place: 'hakkoda', kind: 'activity', icon: 'gondola', tags: ['로프웨이 왕복', '수빙'] },
        { s: '11:10', e: '11:45', title: '점심 · 레스트하우스 하코다', desc: '가리비 카레 / 소바', place: 'resthouse', kind: 'meal', tags: ['점심'], check: '식당 영업 확인' },
        { s: '11:45', e: '13:40', title: '국제스키장 스키', desc: '장비 대여 · 스키 · 장비 반납', place: 'ski', kind: 'ski', tags: ['장비 대여'], note: '스키 시간이 짧으므로 필요 시 전용차량 이용' },
        { s: '13:50', e: '15:00', title: '하코다산 출발 · 호텔 복귀', desc: '13:50 출발 → 15:00 호텔 도착', place: 'hotel', kind: 'move', icon: 'bus' },
        { s: '16:00', e: '20:00', title: '램프 만들기 · 온천 · 석식', desc: '램프 만들기 · 온천 · 호텔 석식 · 자유시간', place: 'hotel', kind: 'hotel', icon: 'sparkle', tags: ['체험', '석식 18:30', '자유시간'] }
      ]
    },
    {
      date: '2027-01-09', short: '1/9 토', dateLabel: '2027년 1월 9일 토요일',
      title: '오이라세 계류 · 겨울 액티비티', color: '#6d5ec7', soft: '#eeecfa',
      flow: [
        { s: '06:30', e: '09:00', title: '아침 온천 · 계류 버스 · 조식', desc: '온천 · 무료 계류 버스(07:20~08:10) · 호텔 조식', place: 'hotel', kind: 'hotel', icon: 'onsen', tags: ['계류 버스 07:20', '조식'] },
        { s: '09:30', e: '11:30', title: '오이라세 계류 스노슈 워크', desc: '눈 덮인 계류를 따라 걷는 스노슈 산책', place: 'gorge', kind: 'activity', icon: 'tree', tags: ['스노슈'] },
        { s: '11:40', e: '13:15', title: '점심 · 쇼쿠도 가미코치', desc: '소고기 바라야키 정식 · 식사 후 호텔 복귀', place: 'kamikochi', kind: 'meal', tags: ['점심', '바라야키'], check: '식당 영업 확인' },
        { s: '14:00', e: '15:30', title: '빙폭 애프터눈 티', desc: '호텔 티타임 · 대안 일정으로 바꿀 수 있어요', place: 'hotel', kind: 'hotel', icon: 'tea', tags: ['티타임'], alts: [{ place: 'tsuta', label: '쓰타누마 스노슈' }, { place: 'towada', label: '도와다호 투어' }] },
        { s: '16:00', e: '18:50', title: '설경 산책 · 온천 · 석식', desc: '설경 산책 · 온천 · 호텔 석식', place: 'hotel', kind: 'hotel', icon: 'onsen', tags: ['설경 산책', '석식 17:30'] },
        { s: '19:20', e: '21:15', title: '빙폭 라이트업 · 전체 투어', desc: '약 1시간 55분 야간 투어 · 이후 온천 및 휴식', place: 'icefall', kind: 'tour', tags: ['전체 투어', '온천'], tour: ['hotel', 'icefall', 'nenokuchi', 'shiraito', 'icefall', 'hotel'], info: '경유지(호텔 안내 기준): 시모마카도사와 · 센스지 폭포 · 도와다호 네노쿠치 · 시라이토 폭포 · 마카도이와' }
      ]
    },
    {
      date: '2027-01-10', short: '1/10 일', dateLabel: '2027년 1월 10일 일요일',
      title: '귀국', color: '#b9613c', soft: '#fbede6',
      flow: [
        { s: '06:00', e: '08:30', title: '마지막 온천 · 조식 · 체크아웃', desc: '온천 · 호텔 조식(07:00) · 체크아웃', place: 'hotel', kind: 'hotel', icon: 'onsen', tags: ['조식 07:00', '체크아웃'] },
        { s: '08:30', e: '11:00', title: '아오모리공항으로 이동', desc: '예약 전용차량 (4인 + 짐)', place: 'aoj', kind: 'move', icon: 'car', tags: ['전용차량'], note: '폭설 시 08:00 출발' },
        { s: '11:00', e: '13:50', title: '출국 수속 · 공항 점심', desc: '출국 수속 · 공항 점심 · 13:50 아오모리 출발', place: 'aoj', kind: 'flight', tags: ['점심', '13:50 출발'] },
        { via: '항공편 · 아오모리 → 인천', icon: 'plane' },
        { s: '16:50', title: '인천공항 도착', desc: '도착 예정', place: 'icn', kind: 'flight', tags: ['귀국'] }
      ]
    }
  ],

  checklist: [
    { id: 'shuttle', title: '공항 셔틀 예약', sub: '1일차 아오모리공항 → 호텔' },
    { id: 'activities', title: '호텔 액티비티 예약', sub: '빙폭 라이트업 투어 2회 · 램프 만들기 · 스노슈 · 애프터눈 티' },
    { id: 'car', title: '귀국 전용차량 확보 (4인 + 짐)', sub: '체크인 당일 확인 · 폭설 시 08:00 출발' },
    { id: 'restaurants', title: '식당 영업 확인', sub: '레스트하우스 하코다 · 쇼쿠도 가미코치' },
    { id: 'flight', title: '항공 도착시각 재확인', sub: '아오모리 12:40 도착 예정 기준' },
    { id: 'times', title: '셔틀 · 체험 시간 재확인', sub: '예약 확정 전 기존 계획과 비교' },
    { id: 'hakkoda', title: '하코다산 날씨 확인', sub: '강풍 · 폭설 시 2·3일차 교체 검토' }
  ],

  notes: [
    '공항 셔틀과 호텔 액티비티는 사전 예약을 권장합니다. 체크인 당일 귀국 차량(4인 + 짐)을 확보하고 식당 영업을 확인하세요.',
    '하코다산에 강풍·폭설이 예상되면 2일차와 3일차 일정 교체를 검토합니다. 스키 시간이 짧으므로 필요하면 전용차량을 이용하세요.',
    '항공 도착시각, 셔틀·체험 시간, 식당 영업은 기존 계획 기준이며 예약 확정 전에 다시 확인이 필요합니다.'
  ],

  weather: [
    { place: 'hotel', label: '오이라세 계류 호텔' },
    { place: 'hakkoda', label: '하코다산 정상' }
  ]
};
