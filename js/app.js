/* 아오모리 가족 겨울여행 — interactive itinerary (vanilla JS + Leaflet) */
(() => {
  'use strict';

  const T = window.TRIP;
  const P = T.places;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const mqMobile = window.matchMedia('(max-width: 959px)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ESC[c]);
  const NAVY = '#30465c';

  /* ───────── icons (24px line icons) ───────── */
  const ICONS = {
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9"/><path d="M9.5 21v-6h5v6"/>',
    gondola: '<path d="M2.5 6 21.5 3"/><path d="M12 4.5V8.5"/><rect x="5.5" y="8.5" width="13" height="12" rx="3.5"/><path d="M5.5 13.5h13"/><path d="M12 13.5v7"/>',
    ski: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/><path d="M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19"/>',
    food: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    snow: '<path d="M12 2v20M3.34 7l17.32 10M20.66 7 3.34 17"/><path d="M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5M17.25 6.08l-.92 3.42 3.42.92M6.75 17.92l.92-3.42-3.42-.92M19.75 13.58l-3.42.92.92 3.42M4.25 10.42l3.42-.92-.92-3.42"/>',
    tree: '<path d="m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"/><path d="M12 22v-3"/>',
    lake: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
    bus: '<rect x="4" y="3" width="16" height="15" rx="3.5"/><path d="M4 11h16"/><path d="M8 18v2.5M16 18v2.5"/><path d="M8 14.5h.01M16 14.5h.01"/>',
    car: '<path d="M5 17H3.5v-4.2L5.6 8h12.8l2.1 4.8V17H19"/><path d="M3.5 13h17"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/><path d="M9.5 17h5"/>',
    onsen: '<path d="M8 3c-1.3 1.6 1.3 2.6 0 4.2M12 2.5c-1.3 1.6 1.3 2.6 0 4.2M16 3c-1.3 1.6 1.3 2.6 0 4.2"/><path d="M4 12.5c0 4.4 3.6 8 8 8s8-3.6 8-8"/><path d="M3 12.5h18"/>',
    tea: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="M19 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7Z"/>',
    pin: '<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    play: '<path d="M7 4.8v14.4a1 1 0 0 0 1.5.86l11.6-7.2a1 1 0 0 0 0-1.72L8.5 3.94A1 1 0 0 0 7 4.8Z"/>',
    pause: '<rect x="6" y="4.5" width="4" height="15" rx="1.2"/><rect x="14" y="4.5" width="4" height="15" rx="1.2"/>',
    expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
    shrink: '<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>',
    locate: '<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/>',
    fit: '<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><path d="m7 16 3.5-5 2.5 3 1.5-2 2.5 4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    alert: '<circle cx="12" cy="12" r="9.5"/><path d="M12 7.5v5M12 16.2h.01"/>',
    share: '<path d="M12 3v13"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
    list: '<path d="m3.5 6 1.8 1.8L8.5 4.5M3.5 13l1.8 1.8 3.2-3.3M12 6h8.5M12 13h8.5M4 20h16.5"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/>',
    map: '<path d="M14.1 5.6 9.9 3.4a2 2 0 0 0-1.8 0L3.6 5.6A1 1 0 0 0 3 6.5v13a1 1 0 0 0 1.4.9l3.7-1.8a2 2 0 0 1 1.8 0l4.2 2.1a2 2 0 0 0 1.8 0l4.5-2.2a1 1 0 0 0 .6-.9v-13a1 1 0 0 0-1.4-.9l-3.7 1.8a2 2 0 0 1-1.8 0Z"/><path d="M9 3.2v15.2M15 5.8V21"/>',
    note: '<path d="M14.5 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2.5V8h6M8 13h8M8 17h5"/>'
  };
  const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

  /* ───────── data prep ───────── */
  const KINDS = {
    flight: ['plane', '항공'], hotel: ['home', '호텔'], meal: ['food', '식사'], tour: ['snow', '투어'],
    activity: ['tree', '액티비티'], ski: ['ski', '스키'], move: ['bus', '이동']
  };
  const hexRgb = (h) => { const n = parseInt(h.slice(1), 16); return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`; };
  const dayStyle = (d) => `--c:${d.color};--c-soft:${d.soft};--c-rgb:${hexRgb(d.color)}`;
  const ts = (date, hm) => Date.parse(`${date}T${hm}:00${T.tz}`);

  const items = [];
  T.days.forEach((d, di) => {
    d.items = [];
    let n = 0;
    d.flow.forEach((f) => {
      if (f.via) return;
      const it = Object.assign({}, f, { day: di, n: ++n, g: items.length });
      it.t0 = ts(d.date, f.s);
      it.t1 = f.e ? ts(d.date, f.e) : it.t0 + 30 * 60e3;
      items.push(it);
      d.items.push(it);
    });
  });
  // 날짜별: 장소 → 그 날의 일정 번호들
  const dayNums = T.days.map((d) => {
    const m = {};
    d.items.forEach((it) => {
      (m[it.place] = m[it.place] || []).push(it.n);
      (it.tour || []).forEach((id) => { m[id] = m[id] || []; });
    });
    return m;
  });
  const itemsAt = (id) => items.filter((it) => it.place === id);
  const daysAt = (id) => T.days.map((d, di) => (dayNums[di][id] ? di : -1)).filter((di) => di >= 0);
  const fmtTime = (it) => it.label || (it.e && it.e !== it.s ? `${it.s} – ${it.e}` : it.s);
  const gmaps = (p) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.q || `${p.lat},${p.lng}`)}`;
  const ll = (id) => [P[id].lat, P[id].lng];
  const localIds = Object.keys(P).filter((id) => !P[id].far);

  /* ───────── time (Japan = Korea, UTC+9) ───────── */
  // ?now=2027-01-08T10:30 으로 여행 중 화면을 미리 볼 수 있어요.
  const simRaw = new URLSearchParams(location.search).get('now');
  let simAt = NaN;
  if (simRaw) {
    const s = simRaw.includes('T') ? simRaw : `${simRaw}T09:00`;
    simAt = Date.parse(`${s.slice(0, 16)}:00${T.tz}`);
  }
  const bootAt = Date.now();
  const now = () => (Number.isNaN(simAt) ? Date.now() : simAt + (Date.now() - bootAt));
  const jstDate = (t) => new Date(t + 9 * 3600e3).toISOString().slice(0, 10);
  const tripStart = items[0].t0;
  const tripEnd = items[items.length - 1].t1;
  const inTrip = (t) => t >= ts(T.days[0].date, '00:00') && t <= tripEnd + 3 * 3600e3;

  /* ───────── DOM ───────── */
  const dock = $('#dock');
  const tabsEl = $('#tabs');
  const daysEl = $('#days');
  const mapCard = $('#mapCard');
  const selEl = $('#sel');
  const selInner = $('#selInner');
  const selProgress = $('#selProgress');
  const prevBtn = $('#btnPrev');
  const nextBtn = $('#btnNext');
  const playBtn = $('#btnPlay');
  const drawer = $('#drawer');
  let itemEls = [];
  let tabs = [];

  $$('[data-icon]').forEach((el) => el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon)));

  /* ───────── render: hero ───────── */
  $('#period').textContent = T.period;
  $('#facts').innerHTML = T.facts.map((f) => `<li class="fact">${esc(f)}</li>`).join('');

  /* ───────── render: tabs ───────── */
  tabsEl.innerHTML = '<span class="tabs-thumb" aria-hidden="true"></span>' + T.days.map((d, di) =>
    `<button type="button" class="tab" role="tab" aria-selected="false" data-day="${di}">
       <span class="tab-d">DAY ${di + 1}</span><span class="tab-date">${esc(d.short)}</span>
     </button>`).join('');
  tabs = $$('.tab', tabsEl);
  const thumb = $('.tabs-thumb', tabsEl);
  function setTab(di) {
    tabs.forEach((t, i) => { t.classList.toggle('is-active', i === di); t.setAttribute('aria-selected', String(i === di)); });
    if (di < 0) { thumb.style.opacity = '0'; return; }
    const t = tabs[di];
    thumb.style.opacity = '1';
    thumb.style.width = `${t.offsetWidth}px`;
    thumb.style.transform = `translateX(${t.offsetLeft}px)`;
    thumb.style.backgroundColor = T.days[di].color;
  }

  /* ───────── render: timeline ───────── */
  function itemHTML(it) {
    const p = P[it.place];
    const [kIcon, kLabel] = KINDS[it.kind] || KINDS.hotel;
    const tags = (it.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('');
    const extra = [];
    if (it.info) extra.push(`<p class="item-info">${icon('snow')}<span>${esc(it.info)}</span></p>`);
    if (it.note) extra.push(`<p class="item-note">${icon('alert')}<span>${esc(it.note)}</span></p>`);
    if (it.check) extra.push(`<p class="item-check">${icon('check')}<span>${esc(it.check)}</span></p>`);
    if (it.alts) {
      extra.push(`<div class="item-alts"><span>대안</span>${it.alts.map((a) =>
        `<button type="button" class="alt-btn" data-place="${a.place}">${icon(P[a.place].icon)}${esc(a.label)}</button>`).join('')}</div>`);
    }
    return `
      <li class="item" data-g="${it.g}" id="i-${it.day + 1}-${it.n}">
        <span class="item-dot" aria-hidden="true">${it.n}</span>
        <div class="item-card">
          <div class="item-top">
            <span class="item-time">${esc(fmtTime(it))}</span>
            <span class="now-pill">진행 중</span>
            <span class="item-kind">${icon(it.icon || kIcon)}${kLabel}</span>
          </div>
          <h3 class="item-title"><button type="button" class="item-sel">${esc(it.title)}</button></h3>
          ${it.desc ? `<p class="item-desc">${esc(it.desc)}</p>` : ''}
          ${tags ? `<div class="tags">${tags}</div>` : ''}
          ${extra.join('')}
          <div class="item-foot">
            <button type="button" class="place-btn" data-place="${it.place}" aria-label="${esc(p.name)} 장소 보기">${icon('pin')}${esc(p.name)}</button>
          </div>
        </div>
      </li>`;
  }
  daysEl.innerHTML = T.days.map((d, di) => {
    let k = 0;
    const flow = d.flow.map((f) => (f.via
      ? `<li class="via">${icon(f.icon || 'bus')}<span>${esc(f.via)}</span></li>`
      : itemHTML(d.items[k++]))).join('');
    return `
      <section class="day" id="day-${di + 1}" data-day="${di}" style="${dayStyle(d)}" aria-labelledby="day-${di + 1}-t">
        <header class="day-head">
          <span class="day-chip"><small>DAY</small><b>${di + 1}</b></span>
          <div><h2 id="day-${di + 1}-t">${esc(d.title)}</h2><p>${esc(d.dateLabel)}</p></div>
        </header>
        ${d.note ? `<p class="day-note">${icon('alert')}<span>${esc(d.note)}</span></p>` : ''}
        <ol class="tl">${flow}</ol>
      </section>`;
  }).join('');
  itemEls = $$('.item', daysEl);

  /* ───────── map ───────── */
  let map = null;
  const markers = {};
  const dayRoutes = [];
  let tourLayer = null;
  let meMarker = null;

  function curve(a, b, bend, n = 28) {
    const [y1, x1] = a; const [y2, x2] = b;
    const cx = (x1 + x2) / 2 - (y2 - y1) * bend;
    const cy = (y1 + y2) / 2 + (x2 - x1) * bend;
    const out = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n; const u = 1 - t;
      out.push([u * u * y1 + 2 * u * t * cy + t * t * y2, u * u * x1 + 2 * u * t * cx + t * t * x2]);
    }
    return out;
  }
  function pathThrough(pts, bend) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      if (pts[i][0] === pts[i + 1][0] && pts[i][1] === pts[i + 1][1]) continue;
      const seg = curve(pts[i], pts[i + 1], bend);
      out.push(...(out.length ? seg.slice(1) : seg));
    }
    return out;
  }
  function pinHTML(id) {
    const p = P[id];
    const label = `<span class="pin-label">${esc(p.short || p.name)}</span>`;
    if (p.minor) return `<div class="pin pin--minor"><span class="pin-dot"></span>${label}</div>`;
    return `<div class="pin"><span class="pin-pulse"></span><span class="pin-head">${icon(p.icon)}</span><span class="pin-badge" hidden></span>${label}</div>`;
  }

  /* 배경 지도
   * 기본: OpenFreeMap 벡터 지도(Positron) — API 키·Referer 제한 없음, 흰 설경 톤으로 색 조정
   * 대체: WebGL 미지원·스타일 로드 실패 시 OpenStreetMap 래스터 타일(.is-raster 필터 적용)
   * (OpenStreetMap 공식 타일 서버는 사용 정책상 환경에 따라 403으로 차단될 수 있어 기본에서 제외) */
  const OFM_STYLE = 'https://tiles.openfreemap.org/styles/positron';
  const OFM_ATTR = '<a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> '
    + '&copy; <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">OpenMapTiles</a> '
    + '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
  const OSM_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors';
  const SNOW_PAINT = [
    ['background', 'background-color', '#f6f8fb'],
    ['park', 'fill-color', '#edf2f5'],
    ['landcover_wood', 'fill-color', '#e7edf2'],
    ['landuse_residential', 'fill-color', '#eef1f5'],
    ['building', 'fill-color', '#e9edf2'],
    ['water', 'fill-color', '#d2e1ee'],
    ['waterway', 'line-color', '#bdd2e6']
  ];
  let baseLayer = null;
  const webglOK = () => {
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch (e) { return false; }
  };
  function useRaster() {
    if (!map || (baseLayer && baseLayer.isRaster)) return;
    if (baseLayer) { try { map.removeLayer(baseLayer); } catch (e) { /* 이미 제거됨 */ } }
    mapCard.classList.add('is-raster');
    baseLayer = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: OSM_ATTR }).addTo(map);
    baseLayer.isRaster = true;
  }
  function addBaseMap() {
    if (!(L.maplibreGL && window.maplibregl && webglOK())) { useRaster(); return; }
    try {
      const gl = L.maplibreGL({
        style: OFM_STYLE,
        attributionControl: { customAttribution: OFM_ATTR },
        localIdeographFontFamily: "'Hiragino Sans', 'Yu Gothic', 'Noto Sans JP', 'Noto Sans CJK JP', 'Malgun Gothic', sans-serif"
      }).addTo(map);
      baseLayer = gl;
      const glMap = gl.getMaplibreMap();
      let loaded = false;
      let tileErrors = 0;
      const fail = () => { if (!loaded && baseLayer === gl) { clearTimeout(timer); useRaster(); } };
      const timer = setTimeout(fail, 12000);
      glMap.on('load', () => {
        loaded = true;
        clearTimeout(timer);
        SNOW_PAINT.forEach(([id, prop, val]) => { if (glMap.getLayer(id)) glMap.setPaintProperty(id, prop, val); });
      });
      // 스타일 자체를 못 불러오거나 타일이 계속 실패하면 대체 지도로
      glMap.on('error', (e) => { if (!e || !e.sourceId || ++tileErrors >= 6) fail(); });
    } catch (e) {
      useRaster();
    }
  }

  function initMap() {
    if (!window.L) { mapCard.classList.add('is-failed'); return; }
    map = L.map('map', {
      zoomControl: false, minZoom: 4, maxZoom: 18, zoomSnap: 0.25, zoomDelta: 0.75,
      wheelPxPerZoomLevel: 100, attributionControl: true
    });
    map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
    map.fitBounds(L.latLngBounds(localIds.map(ll)), { padding: [40, 40] });
    addBaseMap();

    // 항공 경로 (인천 ↔ 아오모리)
    const arc = curve(ll('icn'), ll('aoj'), 0.2, 48);
    L.polyline(arc, { className: 'route-flight', color: NAVY, weight: 2, dashArray: '1 8', lineCap: 'round', interactive: false }).addTo(map);
    const a = arc[23]; const b = arc[25];
    const rot = (Math.atan2(-(b[0] - a[0]), b[1] - a[1]) * 180) / Math.PI + 45;
    L.marker(arc[24], {
      interactive: false, keyboard: false,
      icon: L.divIcon({ className: 'plane-wrap', html: `<span class="plane"><span style="display:grid;transform:rotate(${rot.toFixed(1)}deg)">${icon('plane')}</span></span>`, iconSize: [28, 28], iconAnchor: [14, 14] })
    }).addTo(map);

    // 날짜별 경로 (일정 순서대로 연결한 곡선 — 실제 도로 경로 아님)
    T.days.forEach((d) => {
      const seq = [];
      d.items.forEach((it) => { if (!P[it.place].far && seq[seq.length - 1] !== it.place) seq.push(it.place); });
      const pts = pathThrough(seq.map(ll), 0.16);
      const halo = L.polyline(pts, { className: 'route-halo', color: '#fff', weight: 8, lineCap: 'round', interactive: false }).addTo(map);
      const line = L.polyline(pts, { className: 'route', color: d.color, weight: 3.5, dashArray: '2 9', lineCap: 'round', interactive: false }).addTo(map);
      dayRoutes.push({ seq, halo, line });
    });

    // 장소 마커
    Object.keys(P).forEach((id) => {
      const p = P[id];
      const m = L.marker([p.lat, p.lng], {
        keyboard: true, riseOnHover: true,
        zIndexOffset: p.minor ? -200 : 0,
        icon: L.divIcon({
          className: 'pin-wrap', html: pinHTML(id),
          iconSize: p.minor ? [14, 14] : [36, 50], iconAnchor: p.minor ? [7, 7] : [18, 46]
        })
      }).addTo(map);
      m.on('click', () => { stopPlay(); onPinClick(id); });
      const el = m.getElement();
      if (el) el.setAttribute('aria-label', p.name);
      markers[id] = m;
    });

    map.on('dragstart', stopPlay);
    if ('ResizeObserver' in window) new ResizeObserver(() => map.invalidateSize({ pan: false })).observe(mapCard);
  }

  function updatePins() {
    if (!map) return;
    const di = state.day;
    Object.keys(markers).forEach((id) => {
      const el = markers[id].getElement();
      if (!el) return;
      const pin = el.firstElementChild;
      const nums = di >= 0 ? dayNums[di][id] : null;
      pin.classList.toggle('is-off', !(di < 0 || nums || id === state.place));
      pin.style.setProperty('--c', di >= 0 ? T.days[di].color : NAVY);
      const badge = pin.querySelector('.pin-badge');
      if (badge) {
        const txt = nums && nums.length ? nums.join('·') : '';
        badge.textContent = txt;
        badge.hidden = !txt;
      }
    });
  }
  function setActivePin(id) {
    if (!map) return;
    Object.keys(markers).forEach((k) => {
      const el = markers[k].getElement();
      if (el) el.firstElementChild.classList.toggle('is-active', k === id);
      markers[k].setZIndexOffset(k === id ? 1000 : (P[k].minor ? -200 : 0));
    });
  }
  function styleRoutes() {
    if (!map) return;
    dayRoutes.forEach((r, i) => {
      const on = state.day < 0 || state.day === i;
      const le = r.line.getElement(); const he = r.halo.getElement();
      if (le) { le.classList.toggle('is-on', on); le.classList.toggle('is-flow', state.day === i); }
      if (he) he.classList.toggle('is-on', on);
      if (state.day === i) { r.halo.bringToFront(); r.line.bringToFront(); }
    });
    if (tourLayer) tourLayer.bringToFront();
  }
  function drawTour(it) {
    if (!map) return;
    if (tourLayer) { map.removeLayer(tourLayer); tourLayer = null; }
    if (!it || !it.tour) return;
    tourLayer = L.polyline(pathThrough(it.tour.map(ll), 0.24), {
      className: 'route-tour', color: T.days[it.day].color, weight: 3, dashArray: '1 7', lineCap: 'round', interactive: false
    }).addTo(map);
  }

  // 지도 위 버튼(상단)·선택 카드(하단)에 가리지 않도록 여백 계산. 핀 머리(약 46px)는 좌표 위로 솟아 있어 상단에 더합니다.
  function pads() {
    const top = ($('#mapCtrl').offsetHeight || 40) + 18 + 46;
    const bottom = ($('#stepper').offsetHeight || 72) + 34;
    return { top, bottom, side: 30 };
  }
  function fitIds(ids, maxZoom = 14) {
    if (!map) return;
    const p = pads();
    const opts = { paddingTopLeft: [p.side, p.top], paddingBottomRight: [p.side, p.bottom], maxZoom };
    const bounds = L.latLngBounds(ids.map(ll));
    if (reduceMotion) map.fitBounds(bounds, opts);
    else map.flyToBounds(bounds, Object.assign({ duration: 1.1 }, opts));
  }
  function flyToPlace(id) {
    if (!map) return;
    const p = pads();
    const zoom = (P[id].zoom || 14.5) - (mqMobile.matches ? 0.75 : 0);
    const target = map.unproject(map.project(ll(id), zoom).add([0, (p.bottom - p.top) / 2]), zoom);
    if (reduceMotion) map.setView(target, zoom, { animate: false });
    else map.flyTo(target, zoom, { duration: 1.15 });
  }
  function focusItem(it) {
    const prev = items[it.g - 1];
    if (P[it.place].far) return fitIds(['icn', 'aoj'], 8);
    if (it.tour) return fitIds(it.tour, 14);
    if (it.kind === 'move' && prev && prev.place !== it.place && !P[prev.place].far) return fitIds([prev.place, it.place], 14);
    return flyToPlace(it.place);
  }
  const dayIds = (di) => {
    const ids = new Set(dayRoutes[di] ? dayRoutes[di].seq : []);
    T.days[di].items.forEach((it) => (it.tour || []).forEach((id) => ids.add(id)));
    return ids.size ? Array.from(ids) : ['aoj', 'hotel'];
  };

  /* ───────── state & selection ───────── */
  const state = { mode: 'all', day: -1, sel: null, place: null, playing: false };

  function applyDay(di) {
    state.day = di;
    setTab(di);
    updatePins();
    styleRoutes();
  }
  function clearActiveItem() { $$('.item.is-active', daysEl).forEach((e) => e.classList.remove('is-active')); }
  function setHash(h) {
    const url = h ? `#${h}` : location.pathname + location.search;
    try { history.replaceState(null, '', url); } catch (e) { /* file:// 등 */ }
  }

  function selectItem(g, { scroll = false, fly = true } = {}) {
    const it = items[g];
    if (!it) return;
    const dir = state.mode === 'item' && state.sel != null ? Math.sign(g - state.sel) : 0;
    state.mode = 'item'; state.sel = g; state.place = null;
    if (state.day !== it.day) applyDay(it.day); else updatePins();
    clearActiveItem();
    itemEls[g].classList.add('is-active');
    setActivePin(it.place);
    drawTour(it);
    if (fly) focusItem(it);
    renderSel(dir);
    setHash(`d${it.day + 1}-${it.n}`);
    if (scroll) scrollToItem(g);
  }
  function showDay(di, { scroll = false } = {}) {
    state.mode = 'day'; state.sel = null; state.place = null;
    applyDay(di);
    clearActiveItem(); setActivePin(null); drawTour(null);
    fitIds(dayIds(di), 13.5);
    renderSel(0);
    setHash(`d${di + 1}`);
    if (scroll) scrollToEl($(`#day-${di + 1}`), 4);
  }
  function showAll() {
    state.mode = 'all'; state.sel = null; state.place = null;
    applyDay(-1);
    clearActiveItem(); setActivePin(null); drawTour(null);
    fitIds(localIds, 12);
    renderSel(0);
    setHash('');
  }
  function selectPlace(id) {
    state.mode = 'place'; state.place = id; state.sel = null;
    clearActiveItem(); drawTour(null);
    updatePins(); setActivePin(id);
    if (P[id].far) fitIds(['icn', 'aoj'], 8); else flyToPlace(id);
    renderSel(0);
    setHash(`p-${id}`);
  }
  function onPinClick(id) {
    const list = state.day >= 0 ? T.days[state.day].items.filter((it) => it.place === id) : [];
    if (!list.length) { selectPlace(id); return; }
    const cur = list.findIndex((it) => it.g === state.sel);
    selectItem(list[(cur + 1) % list.length].g, { scroll: true });
  }
  function refocus() {
    if (state.mode === 'item') focusItem(items[state.sel]);
    else if (state.mode === 'day') fitIds(dayIds(state.day), 13.5);
    else if (state.mode === 'place') flyToPlace(state.place);
    else fitIds(localIds, 12);
  }

  function renderSel(dir) {
    let html = '';
    let color = NAVY;
    let progress = 0;
    if (state.mode === 'item') {
      const it = items[state.sel]; const d = T.days[it.day]; const p = P[it.place];
      color = d.color; progress = (it.g + 1) / items.length;
      html = `
        <div class="sel-top"><span class="sel-n">${it.n}</span><span class="sel-meta">DAY ${it.day + 1} · ${esc(d.short)} · ${esc(fmtTime(it))}</span></div>
        <button type="button" class="sel-title" data-act="scroll">${esc(it.title)}</button>
        <div class="sel-sub">${icon('pin')}<span>${esc(p.name)}${p.approx ? ' · 대략적 위치' : ''}</span>
          <a class="sel-link" href="${gmaps(p)}" target="_blank" rel="noopener">지도앱${icon('ext')}</a></div>`;
    } else if (state.mode === 'day') {
      const d = T.days[state.day];
      color = d.color; progress = d.items[0].g / items.length;
      html = `
        <div class="sel-top"><span class="sel-chip">DAY ${state.day + 1}</span><span class="sel-meta">${esc(d.short)} · 일정 ${d.items.length}개</span></div>
        <button type="button" class="sel-title" data-act="day">${esc(d.title)}</button>
        <p class="sel-desc">오른쪽 › 버튼이나 밀어서 순서대로 둘러보세요</p>`;
    } else if (state.mode === 'place') {
      const p = P[state.place]; const list = itemsAt(state.place);
      const ds = daysAt(state.place);
      color = ds.length ? T.days[ds[0]].color : NAVY;
      html = `
        <div class="sel-top"><span class="sel-ic">${icon(p.icon)}</span><span class="sel-meta">${esc(p.ja)}${p.approx ? ' · 대략적 위치' : ''}</span>
          <a class="sel-link" href="${gmaps(p)}" target="_blank" rel="noopener">지도앱${icon('ext')}</a></div>
        <p class="sel-title">${esc(p.name)}</p>
        ${list.length
          ? `<div class="sel-chips">${list.map((it) => `<button type="button" data-g="${it.g}" style="--c:${T.days[it.day].color}"><b>${esc(T.days[it.day].short.split(' ')[0])} ${it.s}</b>${esc(it.title)}</button>`).join('')}</div>`
          : `<p class="sel-desc">${esc(p.desc)}</p>`}`;
    } else {
      html = `
        <div class="sel-top"><span class="sel-chip">ALL</span><span class="sel-meta">${esc(T.period)}</span></div>
        <p class="sel-title">아오모리 3박 4일 · 일정 ${items.length}개</p>
        <p class="sel-desc">› 를 누르면 첫 일정부터 순서대로 보여드려요</p>`;
    }
    selEl.style.setProperty('--c', color);
    selInner.innerHTML = html;
    selProgress.style.width = `${progress * 100}%`;
    if (dir) {
      selInner.classList.remove('swap-l', 'swap-r');
      void selInner.offsetWidth;
      selInner.classList.add(dir > 0 ? 'swap-r' : 'swap-l');
    }
    prevBtn.disabled = state.mode === 'all' || (state.mode === 'item' && state.sel === 0) || (state.mode === 'day' && state.day === 0);
    nextBtn.disabled = state.mode === 'item' && state.sel === items.length - 1;
  }

  function step(dir) {
    if (state.mode === 'item') {
      const g = state.sel + dir;
      if (g >= 0 && g < items.length) selectItem(g, { scroll: true });
    } else if (state.mode === 'day') {
      const first = T.days[state.day].items[0].g;
      const g = dir > 0 ? first : first - 1;
      if (g >= 0) selectItem(g, { scroll: true });
    } else if (state.mode === 'place') {
      const list = itemsAt(state.place);
      selectItem(list.length ? list[0].g : 0, { scroll: true });
    } else if (dir > 0) {
      selectItem(0, { scroll: true });
    }
  }

  /* ───────── play (순서대로 자동 재생) ───────── */
  let playTimer = 0;
  function setPlayBtn() {
    playBtn.classList.toggle('is-on', state.playing);
    playBtn.innerHTML = icon(state.playing ? 'pause' : 'play');
    playBtn.setAttribute('aria-label', state.playing ? '재생 멈춤' : '순서대로 재생');
  }
  function startPlay() {
    if (state.playing) return;
    state.playing = true; setPlayBtn();
    if (state.mode === 'day') selectItem(T.days[state.day].items[0].g, { scroll: true });
    else if (state.mode !== 'item' || state.sel === items.length - 1) selectItem(0, { scroll: true });
    playTimer = setInterval(() => {
      if (state.mode !== 'item' || state.sel >= items.length - 1) { stopPlay(); toast('여행 일정을 모두 둘러봤어요 ❄'); return; }
      selectItem(state.sel + 1, { scroll: true });
    }, 3600);
  }
  function stopPlay() {
    if (!state.playing) return;
    state.playing = false; clearInterval(playTimer); setPlayBtn();
  }

  /* ───────── scrolling ───────── */
  let lastIntent = 0;
  let progAt = 0;
  let settleTimer = 0;
  const stuckTop = () => dock.offsetHeight;
  function progScroll(y) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const top = Math.max(0, Math.min(y, max));
    if (Math.abs(top - window.scrollY) < 2) return;
    progAt = Date.now();
    window.scrollTo({ top, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  function scrollToEl(el, gap = 14) {
    if (el) progScroll(window.scrollY + el.getBoundingClientRect().top - stuckTop() - gap);
  }
  function scrollToItem(g) { scrollToEl(itemEls[g], 14); }
  function refY() { return Math.max(dock.getBoundingClientRect().bottom, 0) + 48; }
  function itemAtRef() {
    const y = refY();
    let best = null;
    for (const el of itemEls) {
      if (el.getBoundingClientRect().top <= y) best = el; else break;
    }
    return best ? Number(best.dataset.g) : null;
  }
  function onSettle() {
    const user = lastIntent > progAt;
    progAt = 0;
    if (!user || Date.now() - lastIntent > 4000 || drawer.classList.contains('is-open')) return;
    const g = itemAtRef();
    if (g == null) { if (state.mode !== 'all') showAll(); return; }
    if (state.mode !== 'item' || g !== state.sel) selectItem(g);
  }
  const markIntent = (e) => {
    const t = e.target;
    if (t && t.closest && t.closest('#map, .drawer, .sel-chips')) return;
    lastIntent = Date.now();
    stopPlay();
  };
  window.addEventListener('wheel', markIntent, { passive: true });
  window.addEventListener('touchmove', markIntent, { passive: true });
  window.addEventListener('keydown', (e) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) markIntent(e);
  });
  window.addEventListener('scroll', () => {
    dock.classList.toggle('is-stuck', dock.getBoundingClientRect().top <= 0.5);
    clearTimeout(settleTimer);
    settleTimer = setTimeout(onSettle, 160);
  }, { passive: true });

  /* ───────── status (D-day / 지금 일정) ───────── */
  const relTime = (ms) => {
    const m = Math.max(1, Math.round(ms / 60e3));
    if (m < 60) return `${m}분`;
    const h = Math.floor(m / 60);
    if (h < 24) return m % 60 ? `${h}시간 ${m % 60}분` : `${h}시간`;
    return `${Math.round(h / 24)}일`;
  };
  let statusTarget = null;
  function tick() {
    const t = now();
    const live = inTrip(t);
    const today = jstDate(t);
    items.forEach((it, i) => {
      itemEls[i].classList.toggle('is-now', it.t0 <= t && t < it.t1);
      itemEls[i].classList.toggle('is-past', live && t >= it.t1);
    });
    tabs.forEach((tb, i) => tb.classList.toggle('is-today', T.days[i].date === today));

    const box = $('#status');
    let big; let title; let sub;
    if (t < tripStart && !live) {
      const dd = Math.round((Date.parse(T.days[0].date) - Date.parse(today)) / 864e5);
      big = dd > 0 ? `D-${dd}` : 'D-DAY';
      title = dd > 0 ? `출발까지 ${dd}일 남았어요` : '오늘 출발해요!';
      sub = `${T.days[0].short} ${items[0].s} · ${items[0].title}부터 시작`;
      statusTarget = 0;
    } else if (live) {
      const cur = items.find((it) => it.t0 <= t && t < it.t1);
      const next = items.find((it) => it.t0 > t);
      const prev = [...items].reverse().find((it) => it.t1 <= t);
      const todayIdx = T.days.findIndex((d) => d.date === today);
      const di = cur ? cur.day : todayIdx >= 0 ? todayIdx : next ? next.day : T.days.length - 1;
      big = `<span class="live-dot"></span>DAY ${di + 1}`;
      if (cur) title = cur.title;
      else if (prev && next && prev.kind === 'flight' && next.kind === 'flight' && !!P[prev.place].far !== !!P[next.place].far) title = '비행 중 ✈';
      else if (!next) title = '무사히 도착! 수고 많았어요';
      else if (next.day !== di) title = '오늘 일정 끝 · 푹 쉬세요';
      else if (!prev || prev.day !== di) title = '오늘 일정 준비';
      else title = '이동 · 휴식 중';
      sub = next ? `다음 · ${next.s} ${next.title} (${relTime(next.t0 - t)} 후)` : '즐거운 추억 가득한 여행이었어요';
      statusTarget = cur ? cur.g : next ? next.g : items.length - 1;
    } else {
      big = icon('snow');
      title = '즐거웠던 아오모리 겨울여행';
      sub = '지도와 함께 일정을 다시 둘러보세요';
      statusTarget = 0;
    }
    box.innerHTML = `<span class="status-big">${big}</span>
      <span class="status-body"><strong>${esc(title)}</strong><span>${esc(sub)}</span></span>
      <span class="status-go">${icon('chevR')}</span>`;
    box.setAttribute('aria-label', `${title}. ${sub}`);
  }

  /* ───────── drawer (메뉴) ───────── */
  function renderDrawer() {
    const days = T.days.map((d, di) => `
      <button type="button" class="nav-day" data-day="${di}" style="${dayStyle(d)}">
        <span class="nav-day-n">DAY ${di + 1}</span><strong>${esc(d.short)}</strong><span class="nav-day-t">${esc(d.title)}</span>
      </button>`).join('');
    const groups = T.groups.map((g) => {
      const ids = Object.keys(P).filter((id) => P[id].group === g.id);
      if (!ids.length) return '';
      const rows = ids.map((id) => {
        const p = P[id]; const ds = daysAt(id);
        const c = ds.length ? T.days[ds[0]] : null;
        const style = c ? dayStyle(c) : '--c:#30465c;--c-soft:#eaf0f7';
        const chips = p.group === 'alt' ? '<em>3일차 대안</em>'
          : p.minor ? '<em>투어 경유지</em>'
            : ds.map((di) => `<i style="--c:${T.days[di].color}" title="${esc(T.days[di].short)}">${di + 1}</i>`).join('');
        return `<button type="button" class="place-row" data-place="${id}" style="${style}">
            <span class="place-ic">${icon(p.icon)}</span>
            <span class="place-txt"><strong>${esc(p.name)}</strong><small>${esc(p.ja)}</small></span>
            <span class="place-days">${chips}</span>
          </button>`;
      }).join('');
      return `<div class="dr-group"><h4>${esc(g.label)}</h4><div class="dr-places">${rows}</div></div>`;
    }).join('');
    $('#drawerBody').innerHTML = `
      <section class="dr-sec"><h3>일정</h3>
        <div class="dr-days">${days}
          <button type="button" class="nav-wide" data-act="all">${icon('map')}<span>전체 일정 지도로 보기</span>${icon('chevR')}</button>
        </div>
      </section>
      <section class="dr-sec"><h3>장소</h3>${groups}</section>
      <section class="dr-sec"><h3>더보기</h3>
        <div class="dr-links">
          <button type="button" class="dr-link" data-jump="checklist">${icon('list')}예약 · 확인 사항</button>
          <button type="button" class="dr-link" data-jump="weather">${icon('cloud')}현지 날씨</button>
          <button type="button" class="dr-link" data-jump="notes">${icon('note')}참고 사항</button>
          <button type="button" class="dr-link" data-act="share">${icon('share')}링크 공유</button>
        </div>
      </section>`;
  }
  let lastFocus = null;
  function openDrawer() {
    stopPlay();
    lastFocus = document.activeElement;
    drawer.inert = false;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    $('#btnMenu').setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    setTimeout(() => { const b = $('.drawer-title-row .icon-btn'); if (b) b.focus({ preventScroll: true }); }, 60);
  }
  function closeDrawer() {
    if (!drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    $('#btnMenu').setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    drawer.inert = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  // 지도가 화면 밖에 있으면 보이도록 (모바일: 히어로 위에 있을 때)
  function revealMap() {
    if (!mqMobile.matches) return;
    const r = mapCard.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) progScroll(window.scrollY + dock.getBoundingClientRect().top);
  }
  function jumpTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    // 일정 영역(.stage)이 끝나면 지도 도크가 함께 올라가므로 여백만 둡니다.
    progScroll(window.scrollY + el.getBoundingClientRect().top - 16);
  }

  /* ───────── checklist ───────── */
  const CK = 'aomori2027:checklist';
  function renderChecklist() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(CK)) || {}; } catch (e) { saved = {}; }
    $('#chkList').innerHTML = T.checklist.map((c) => `
      <li><label class="chk">
        <input type="checkbox" data-id="${c.id}" ${saved[c.id] ? 'checked' : ''}>
        <span class="chk-box">${icon('check')}</span>
        <span class="chk-text"><strong>${esc(c.title)}</strong>${c.sub ? `<small>${esc(c.sub)}</small>` : ''}</span>
      </label></li>`).join('');
    const count = () => {
      const done = $$('#chkList input:checked').length;
      const pill = $('#chkCount');
      pill.textContent = `${done} / ${T.checklist.length}`;
      pill.classList.toggle('is-done', done === T.checklist.length);
    };
    $('#chkList').addEventListener('change', (e) => {
      const inp = e.target.closest('input[data-id]');
      if (!inp) return;
      saved[inp.dataset.id] = inp.checked;
      try { localStorage.setItem(CK, JSON.stringify(saved)); } catch (err) { /* private mode */ }
      count();
    });
    count();
  }

  /* ───────── weather (Open-Meteo, 키 불필요) ───────── */
  const WMO = (c) => {
    if (c === 0) return ['☀️', '맑음'];
    if (c === 1) return ['🌤️', '대체로 맑음'];
    if (c === 2) return ['⛅', '구름 조금'];
    if (c === 3) return ['☁️', '흐림'];
    if (c === 45 || c === 48) return ['🌫️', '안개'];
    if (c >= 51 && c <= 57) return ['🌦️', '이슬비'];
    if (c >= 61 && c <= 67) return ['🌧️', '비'];
    if (c === 71) return ['🌨️', '약한 눈'];
    if (c === 73) return ['🌨️', '눈'];
    if (c === 75) return ['❄️', '많은 눈'];
    if (c === 77) return ['🌨️', '싸락눈'];
    if (c >= 80 && c <= 82) return ['🌦️', '소나기'];
    if (c === 85 || c === 86) return ['🌨️', '눈보라'];
    if (c >= 95) return ['⛈️', '뇌우'];
    return ['🌡️', '–'];
  };
  const WD = ['일', '월', '화', '수', '목', '금', '토'];
  async function loadWeather() {
    const box = $('#wx');
    const locs = T.weather.filter((w) => P[w.place]);
    const qs = new URLSearchParams({
      latitude: locs.map((w) => P[w.place].lat).join(','),
      longitude: locs.map((w) => P[w.place].lng).join(','),
      current: 'temperature_2m,apparent_temperature,weather_code,wind_speed_10m',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,snowfall_sum,wind_speed_10m_max',
      timezone: 'Asia/Tokyo', wind_speed_unit: 'ms', forecast_days: '16'
    });
    try {
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?${qs}`);
      if (!res.ok) throw new Error(String(res.status));
      let data = await res.json();
      if (!Array.isArray(data)) data = [data];
      const tripDates = T.days.map((d) => d.date);
      const hasTrip = data[0].daily.time.some((t) => tripDates.includes(t));
      const alerts = [];
      const cards = data.map((w, i) => {
        const p = P[locs[i].place];
        const cur = w.current;
        const [em, tx] = WMO(cur.weather_code);
        const dd = w.daily;
        let idx = dd.time.map((t, k) => (tripDates.includes(t) ? k : -1)).filter((k) => k >= 0);
        if (!hasTrip) idx = [0, 1, 2, 3, 4];
        if (locs[i].place === 'hakkoda') {
          idx.forEach((k) => {
            if (!tripDates.slice(1, 3).includes(dd.time[k])) return;
            const wind = dd.wind_speed_10m_max[k]; const snow = dd.snowfall_sum[k];
            if (wind >= 15 || snow >= 20) {
              const [, m, d2] = dd.time[k].split('-');
              alerts.push(`하코다산 ${+m}/${+d2} ${wind >= 15 ? `강풍 (최대 ${Math.round(wind)} m/s)` : ''}${wind >= 15 && snow >= 20 ? ' · ' : ''}${snow >= 20 ? `폭설 (${Math.round(snow)} cm)` : ''} 예보 — 2·3일차 교체를 검토하세요`);
            }
          });
        }
        const days = idx.map((k) => {
          const [e2, t2] = WMO(dd.weather_code[k]);
          const [, m, d2] = dd.time[k].split('-');
          const wd = WD[new Date(`${dd.time[k]}T12:00:00Z`).getUTCDay()];
          const snow = dd.snowfall_sum[k];
          return `<li title="${t2}"><span class="wx-d">${+m}/${+d2} ${wd}</span><span class="wx-e">${e2}</span>
            <span class="wx-t"><b>${Math.round(dd.temperature_2m_max[k])}°</b> ${Math.round(dd.temperature_2m_min[k])}°</span>
            ${snow >= 0.5 ? `<span class="wx-s">눈 ${snow < 10 ? snow.toFixed(1) : Math.round(snow)}cm</span>` : '<span class="wx-s wx-s--none">·</span>'}</li>`;
        }).join('');
        return `<article class="wx-card">
            <header>${icon(p.icon)}${esc(locs[i].label)}<small>지금</small></header>
            <div class="wx-now"><span class="wx-emoji">${em}</span><span class="wx-temp">${Math.round(cur.temperature_2m)}°</span>
              <span class="wx-desc">${tx}<br>체감 ${Math.round(cur.apparent_temperature)}° · 바람 ${Math.round(cur.wind_speed_10m)} m/s</span></div>
            <ul class="wx-days">${days}</ul>
          </article>`;
      }).join('');
      box.innerHTML = alerts.map((a) => `<p class="wx-alert">${icon('alert')}<span>${esc(a)}</span></p>`).join('')
        + `<div class="wx-grid">${cards}</div>`
        + `<p class="sec-foot">${hasTrip ? '여행 기간 예보 · 최고/최저 기온, 예상 적설' : '여행 기간 예보는 출발 약 2주 전부터 표시돼요. 지금은 앞으로 5일 예보입니다.'}</p>`;
      const c0 = data[0].current;
      $('#facts').insertAdjacentHTML('beforeend',
        `<li class="fact fact--wx" role="button" tabindex="0" data-jump="weather">${WMO(c0.weather_code)[0]} 오이라세 ${Math.round(c0.temperature_2m)}°</li>`);
    } catch (err) {
      box.innerHTML = '<p class="wx-err">날씨 정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.</p>';
    }
  }

  /* ───────── snow ───────── */
  function initSnow() {
    const hero = $('#hero');
    const c = $('#snow');
    const ctx = c.getContext && c.getContext('2d');
    if (!ctx) return;
    let w = 0; let h = 0; let flakes = []; let wind = 0; let gust = 0; let raf = 0; let visible = true; let lastX = null;
    const make = (anyY) => {
      const r = Math.pow(Math.random(), 2.2) * 2.6 + 0.7;
      return { x: Math.random() * w, y: anyY ? Math.random() * h : -6 - Math.random() * 30, r, vy: 0.22 + r * 0.26, ph: Math.random() * 6.28, sw: 0.2 + Math.random() * 0.5, a: 0.45 + Math.random() * 0.5 };
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff';
      for (const f of flakes) { ctx.globalAlpha = f.a; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill(); }
      ctx.globalAlpha = 1;
    };
    const frame = () => {
      wind += (gust - wind) * 0.04; gust *= 0.97;
      for (const f of flakes) {
        f.ph += 0.012;
        f.y += f.vy;
        f.x += Math.sin(f.ph) * f.sw * 0.6 + wind * (0.4 + f.r * 0.25);
        if (f.y > h + 6) Object.assign(f, make(false));
        if (f.x > w + 6) f.x = -6; else if (f.x < -6) f.x = w + 6;
      }
      draw();
      raf = visible ? requestAnimationFrame(frame) : 0;
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth; h = hero.clientHeight;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      c.style.width = `${w}px`; c.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: Math.round(Math.min(150, (w * h) / 5200)) }, () => make(true));
      draw();
    };
    resize();
    let rt = 0;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
    if (reduceMotion) return;
    hero.addEventListener('pointermove', (e) => {
      if (lastX != null) gust = Math.max(-3, Math.min(3, gust + (e.clientX - lastX) * 0.05));
      lastX = e.clientX;
    });
    hero.addEventListener('pointerleave', () => { lastX = null; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([en]) => {
        visible = en.isIntersecting && !document.hidden;
        if (visible && !raf) raf = requestAnimationFrame(frame);
      }).observe(hero);
    } else {
      raf = requestAnimationFrame(frame);
    }
    document.addEventListener('visibilitychange', () => {
      visible = !document.hidden && hero.getBoundingClientRect().bottom > 0;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
  }

  /* ───────── misc ───────── */
  let toastTimer = 0;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 2400);
  }
  async function share() {
    const url = location.href.split('#')[0].split('?')[0];
    try {
      if (navigator.share) { await navigator.share({ title: document.title, text: `${T.title} · ${T.period}`, url }); return; }
      await navigator.clipboard.writeText(url);
      toast('링크를 복사했어요');
    } catch (e) {
      if (!e || e.name !== 'AbortError') toast('이 브라우저에서는 공유를 지원하지 않아요');
    }
  }
  function locate() {
    if (!map) return;
    if (!navigator.geolocation) { toast('위치 기능을 사용할 수 없어요'); return; }
    const btn = $('#btnLocate');
    btn.classList.add('is-busy');
    navigator.geolocation.getCurrentPosition((pos) => {
      btn.classList.remove('is-busy');
      const here = [pos.coords.latitude, pos.coords.longitude];
      if (!meMarker) {
        meMarker = L.marker(here, {
          interactive: false, keyboard: false, zIndexOffset: 2000,
          icon: L.divIcon({ className: 'pin-wrap', html: '<span class="me"></span>', iconSize: [18, 18], iconAnchor: [9, 9] })
        }).addTo(map);
      } else meMarker.setLatLng(here);
      map.flyTo(here, Math.max(map.getZoom(), 13), { duration: reduceMotion ? 0 : 1 });
      toast('현재 위치를 표시했어요');
    }, () => {
      btn.classList.remove('is-busy');
      toast('현재 위치를 가져오지 못했어요');
    }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
  }

  /* ───────── events ───────── */
  daysEl.addEventListener('click', (e) => {
    const pb = e.target.closest('[data-place]');
    if (pb) { stopPlay(); selectPlace(pb.dataset.place); revealMap(); return; }
    const li = e.target.closest('.item');
    if (li) { stopPlay(); selectItem(Number(li.dataset.g)); revealMap(); }
  });
  tabsEl.addEventListener('click', (e) => {
    const t = e.target.closest('.tab');
    if (!t) return;
    stopPlay();
    showDay(Number(t.dataset.day), { scroll: true });
  });
  prevBtn.addEventListener('click', () => { stopPlay(); step(-1); });
  nextBtn.addEventListener('click', () => { stopPlay(); step(1); });
  playBtn.addEventListener('click', () => (state.playing ? stopPlay() : startPlay()));
  $('#btnFit').addEventListener('click', () => { stopPlay(); showAll(); });
  $('#btnLocate').addEventListener('click', locate);
  $('#btnZoomIn').addEventListener('click', () => map && map.zoomIn());
  $('#btnZoomOut').addEventListener('click', () => map && map.zoomOut());
  $('#btnSize').addEventListener('click', () => {
    const large = mapCard.classList.toggle('is-large');
    const b = $('#btnSize');
    b.innerHTML = icon(large ? 'shrink' : 'expand');
    b.setAttribute('aria-label', large ? '지도 작게 보기' : '지도 크게 보기');
    setTimeout(() => { if (map) { map.invalidateSize({ pan: false }); refocus(); } }, 480);
  });
  $('#btnMenu').addEventListener('click', openDrawer);
  $('#btnShare').addEventListener('click', share);
  $('#status').addEventListener('click', () => {
    if (statusTarget == null) return;
    stopPlay();
    selectItem(statusTarget, { scroll: true });
  });
  selEl.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-g]');
    if (chip) { stopPlay(); selectItem(Number(chip.dataset.g), { scroll: true }); return; }
    const act = e.target.closest('[data-act]');
    if (!act) return;
    if (act.dataset.act === 'scroll' && state.sel != null) scrollToItem(state.sel);
    if (act.dataset.act === 'day' && state.day >= 0) scrollToEl($(`#day-${state.day + 1}`), 4);
  });
  // 선택 카드 좌우로 밀어서 이전/다음
  (() => {
    const stepper = $('#stepper');
    let x0 = null; let y0 = 0;
    stepper.addEventListener('touchstart', (e) => {
      if (e.target.closest('.sel-chips')) { x0 = null; return; }
      x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
    }, { passive: true });
    stepper.addEventListener('touchend', (e) => {
      if (x0 == null) return;
      const t = e.changedTouches[0]; const dx = t.clientX - x0; const dy = t.clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) { stopPlay(); step(dx < 0 ? 1 : -1); }
    }, { passive: true });
  })();
  drawer.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) { closeDrawer(); return; }
    const day = e.target.closest('.nav-day');
    if (day) { closeDrawer(); showDay(Number(day.dataset.day), { scroll: true }); return; }
    const pl = e.target.closest('[data-place]');
    if (pl) { closeDrawer(); selectPlace(pl.dataset.place); revealMap(); return; }
    const act = e.target.closest('[data-act]');
    if (act && act.dataset.act === 'all') { closeDrawer(); showAll(); revealMap(); return; }
    if (act && act.dataset.act === 'share') { share(); return; }
    const jump = e.target.closest('[data-jump]');
    if (jump) { closeDrawer(); setTimeout(() => jumpTo(jump.dataset.jump), 60); }
  });
  // 바텀시트 끌어내려 닫기
  (() => {
    const head = $('#drawerHead'); const panel = $('.drawer-panel');
    let y0 = null; let dy = 0;
    head.addEventListener('touchstart', (e) => {
      if (!mqMobile.matches) return;
      y0 = e.touches[0].clientY; dy = 0; panel.style.transition = 'none';
    }, { passive: true });
    head.addEventListener('touchmove', (e) => {
      if (y0 == null) return;
      dy = Math.max(0, e.touches[0].clientY - y0);
      panel.style.transform = `translateY(${dy}px)`;
    }, { passive: true });
    head.addEventListener('touchend', () => {
      if (y0 == null) return;
      panel.style.transition = ''; panel.style.transform = '';
      y0 = null;
      if (dy > 90) closeDrawer();
    });
  })();
  $('#facts').addEventListener('click', (e) => { if (e.target.closest('[data-jump]')) jumpTo('weather'); });
  $('#facts').addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('[data-jump]')) { e.preventDefault(); jumpTo('weather'); } });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeDrawer(); return; }
    if (drawer.classList.contains('is-open') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowRight') { stopPlay(); step(1); }
    if (e.key === 'ArrowLeft') { stopPlay(); step(-1); }
  });
  window.addEventListener('resize', () => setTab(state.day));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });

  /* ───────── boot ───────── */
  function route(h) {
    let m = /^#d(\d)-(\d+)$/.exec(h);
    if (m) {
      const d = T.days[Number(m[1]) - 1]; const it = d && d.items[Number(m[2]) - 1];
      if (it) { selectItem(it.g, { scroll: true }); return true; }
    }
    m = /^#d(\d)$/.exec(h);
    if (m && T.days[Number(m[1]) - 1]) { showDay(Number(m[1]) - 1, { scroll: true }); return true; }
    m = /^#p-(\w+)$/.exec(h);
    if (m && P[m[1]]) { selectPlace(m[1]); return true; }
    return false;
  }

  renderDrawer();
  renderChecklist();
  $('#notesList').innerHTML = T.notes.map((n) => `<li>${esc(n)}</li>`).join('');
  initMap();
  setPlayBtn();
  tick();
  setInterval(tick, 30e3);
  initSnow();
  loadWeather();

  const start = () => {
    if (route(location.hash)) return;
    const t = now();
    if (inTrip(t) && statusTarget != null) selectItem(statusTarget);
    else showAll();
  };
  // 폰트가 적용된 뒤 위치 계산 (탭 슬라이더/스크롤 위치)
  if (document.fonts && document.fonts.ready) {
    let done = false;
    const go = () => { if (done) return; done = true; start(); };
    document.fonts.ready.then(go);
    setTimeout(go, 900);
  } else start();
  window.addEventListener('hashchange', () => route(location.hash));
})();
