# 아오모리 가족 겨울여행 2027 · 일정 웹페이지

2027. 1. 7 (목) – 1. 10 (일) 3박 4일 일정을 지도와 함께 보는 정적 웹페이지입니다.
빌드 과정이 없는 HTML · CSS · JavaScript라서 GitHub Pages에 그대로 올리면 됩니다.

## 파일 구조

```
index.html        페이지 뼈대
css/style.css     디자인 (흰 설경 톤, 둥근 UI, 모바일 우선)
js/data.js        ← 일정·장소 데이터 (수정은 대부분 여기서)
js/app.js         지도, 순서 탐색, 스크롤 연동, 메뉴, 날씨, 체크리스트
assets/favicon.svg
.nojekyll         GitHub Pages가 Jekyll 처리 없이 그대로 배포하도록
```

## 주요 기능

- **지도 + 장소 마커**: 일정 장소가 아오모리 지도에 표시되고, 마커 배지에 그날의 일정 번호가 붙습니다. 날짜별 이동 순서는 움직이는 점선으로 이어집니다(실제 도로 경로가 아니라 순서 표시).
- **순서대로 보기**: 지도 하단의 ‹ › 버튼, 선택 카드 좌우 스와이프, 키보드 ← →, ▶ 자동 재생.
- **스크롤 연동**: 일정 목록을 스크롤하면 지도가 해당 장소로 따라갑니다. 맨 위로 올리면 전체 보기로 돌아갑니다.
- **메뉴(☰)**: 날짜 바로가기, 장소 목록(그룹별), 체크리스트·날씨·참고로 이동, 링크 공유.
- **지금 일정**: 여행 기간에는 현재 진행 중인 일정을 표시하고 다음 일정까지 남은 시간을 알려 줍니다. 출발 전에는 D-day.
- **현지 날씨**: 호텔 · 하코다산 정상의 현재 날씨와 예보(Open-Meteo, API 키 불필요). 2·3일차 하코다산에 강풍(15 m/s 이상)이나 폭설(20 cm 이상)이 예보되면 경고를 띄웁니다.
- **예약 · 확인 체크리스트**: 체크 상태가 브라우저에 저장됩니다(기기마다 따로 저장).
- **딥 링크**: 주소 끝의 `#d2-3`(2일차 3번 일정), `#d3`(3일차), `#p-hotel`(장소)로 특정 화면을 바로 열 수 있습니다.

## 로컬에서 미리 보기

```bash
python -m http.server 8000
```

브라우저에서 http://localhost:8000 을 엽니다. (index.html을 더블클릭해서 열어도 대부분 동작합니다.)

여행 중 화면은 주소에 `?now=`를 붙여 미리 볼 수 있습니다.

```
http://localhost:8000/?now=2027-01-08T11:20
```

## 일정 수정하기

`js/data.js`만 고치면 됩니다.

- 시간 변경: 해당 일정의 `s`(시작)·`e`(종료)를 바꿉니다. 시각은 일본 시각(한국과 같은 UTC+9)입니다.
- 일정 추가: 날짜의 `flow` 배열에서 원하는 위치에 `{ s, e, title, desc, place, kind, tags }` 항목을 넣습니다. 순서대로 번호가 자동으로 붙습니다.
- 이동 안내: `{ via: '셔틀 · 호텔로 이동', icon: 'bus' }`처럼 넣으면 번호 없이 일정 사이에 표시됩니다.
- 장소 추가: `places`에 `{ name, ja, lat, lng, icon, group, desc, q }`를 추가합니다. 좌표는 구글 지도에서 장소를 길게 눌러 복사할 수 있습니다.
- `kind`: `flight` `hotel` `meal` `tour` `activity` `ski` `move`
- `icon`: `plane` `home` `gondola` `ski` `food` `snow` `tree` `lake` `bus` `car` `onsen` `tea` `sparkle`

위치가 정확하지 않은 장소는 `approx: true`로 표시돼 있습니다(레스트하우스 하코다, 쇼쿠도 가미코치, 스노슈 지점, 빙폭 라이트업 지점). 실제 위치를 확인하면 좌표를 바꾸고 `approx`를 지우면 됩니다.

## GitHub Pages로 배포하기

1. GitHub에서 새 저장소를 만듭니다 (예: `aomori-2027`).
2. 이 폴더에서:

   ```bash
   git init
   git add .
   git commit -m "아오모리 여행 일정 페이지"
   git branch -M main
   git remote add origin https://github.com/<계정>/aomori-2027.git
   git push -u origin main
   ```

3. 저장소의 **Settings → Pages → Build and deployment**에서
   Source를 **Deploy from a branch**, Branch를 **main / (root)**로 두고 Save.
4. 1~2분 뒤 `https://<계정>.github.io/aomori-2027/` 에서 열립니다.

이후에는 파일을 고치고 `git add . && git commit -m "일정 수정" && git push` 하면 자동으로 다시 배포됩니다.

### 공개 범위

GitHub Pages 사이트는 주소를 아는 누구나 볼 수 있습니다(무료 플랜은 저장소도 공개여야 합니다).
페이지에는 날짜·호텔·일정이 들어 있으니 이름이나 연락처, 예약번호 같은 개인 정보는 넣지 마세요.
검색엔진에 노출되지 않도록 `noindex`는 이미 설정해 두었습니다.

### 수정한 뒤 화면이 그대로일 때

브라우저가 예전 CSS/JS를 캐시에 들고 있을 수 있습니다. `index.html`에서 `css/style.css?v=2`, `js/data.js?v=2`, `js/app.js?v=2`의 숫자를 하나 올리면(예: `v=3`) 새 파일을 받습니다. 급하면 새로고침(모바일은 탭을 닫았다 다시 열기)하세요.

## 지도 구성

- 배경 지도: [OpenFreeMap](https://openfreemap.org) 벡터 지도(Positron 스타일)를 흰 설경 톤으로 색을 바꿔 사용합니다. API 키나 도메인 등록이 필요 없습니다.
- 표시 엔진: [Leaflet](https://leafletjs.com) 1.9.4 + [MapLibre GL](https://maplibre.org) 5.24.2 ([maplibre-gl-leaflet](https://github.com/maplibre/maplibre-gl-leaflet) 0.1.4)
- 자동 대체: WebGL을 쓸 수 없는 브라우저이거나 OpenFreeMap에 연결되지 않으면 OpenStreetMap 타일로 자동 전환합니다.
- OpenStreetMap 공식 타일 서버(`tile.openstreetmap.org`)는 자원봉사로 운영돼 사용 정책상 환경에 따라 **403 (Access blocked)** 으로 막힐 수 있어 기본 지도로 쓰지 않습니다.

## 사용한 외부 서비스

- 지도: OpenFreeMap · © OpenMapTiles · © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors
- 날씨: [Open-Meteo](https://open-meteo.com/)
- 글꼴: [Pretendard](https://github.com/orioncactus/pretendard)
