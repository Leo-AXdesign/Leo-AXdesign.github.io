/* =========================================================
   디자인 허브 앱 로직
   ========================================================= */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  // 영문판(/en/)은 <html lang="en"> 이고 js/data.en.js 를 함께 불러옵니다
  const LANG = (document.documentElement.lang || 'ko').slice(0, 2) === 'en' && typeof EN !== 'undefined' ? 'en' : 'ko';
  const T = (ko, en) => (LANG === 'en' ? en : ko);
  const STORAGE_BOOKMARKS = 'designhub:bookmarks';
  const STORAGE_THEME = 'designhub:theme';
  const STORAGE_VIEW = 'designhub:view';

  const state = {
    cat: 'all',      // 'all' | 'bookmarks' | category id
    query: '',
    tag: '',         // '' | '한국' | '무료' | '유료' | 'AI'
    view: 'list',    // 'list' | 'grid'
    ggroup: '',      // 용어 사전 그룹 필터
    bookmarks: new Set(),
  };

  const els = {
    nav: $('#nav'),
    content: $('#content'),
    search: $('#search'),
    stats: $('#stats'),
    tagFilters: $('#tag-filters'),
    hero: $('#hero'),
    themeToggle: $('#theme-toggle'),
    logo: $('#logo'),
    toTop: $('#to-top'),
    footerTop: $('#footer-top'),
    viewBtns: document.querySelectorAll('.view__btn'),
    drawer: $('#drawer'),
    drawerNav: $('#drawer-nav'),
    drawerTags: $('#drawer-tags'),
    drawerTheme: $('#drawer-theme'),
    menuOpen: $('#menu-open'),
    menuClose: $('#menu-close'),
    menuDot: document.querySelector('.top__btn-dot'),
    preview: $('#preview'),
    previewImg: $('#preview-img'),
    previewName: $('#preview-name'),
    previewDomain: $('#preview-domain'),
  };

  const tagLabel = t => (LANG === 'en' ? EN.tags[t] || t : t);
  const subLabel = k => (LANG === 'en' ? EN.aiSubs[k] || (k === '기타' ? 'Other' : k) : k);
  const TAG_FILTERS = [
    { id: '', label: T('전체', 'All') },
    { id: '한국', label: tagLabel('한국') },
    { id: '무료', label: tagLabel('무료') },
    { id: '유료', label: tagLabel('유료') },
    { id: 'AI', label: 'AI' },
  ];

  const STAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 2.5 2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8Z"/></svg>';

  const PSEUDO = LANG === 'en' ? {
    all:       { id: 'all', label: 'All' },
    bookmarks: { id: 'bookmarks', label: 'Bookmarks', desc: 'Bookmarks saved in this browser' },
    styles:    { id: 'styles', label: 'Style Guide', desc: 'Major graphic design styles and movements. Click a name to open Pinterest references.' },
    trends:    { id: 'trends', label: '2027 Trends', desc: '2027 reports and continuing design directions · Reviewed Dec 11' },
    'trends-2026': { id: 'trends-2026', label: '2026 Trends', desc: '2026 reports and that year’s continuing directions · Kept as published in 2026' },
    glossary:  { id: 'glossary', label: 'Glossary', desc: 'Everyday terms in design, print and UI/UX work, with the Korean term used in Korean studios' },
    articles:  { id: 'articles', label: 'Articles', desc: 'Notes from designing, translated from Korean' },
  } : {
    all:       { id: 'all', label: '전체' },
    bookmarks: { id: 'bookmarks', label: '즐겨찾기', desc: '이 브라우저에 저장된 즐겨찾기' },
    styles:    { id: 'styles', label: '스타일 사전', desc: '유명 그래픽 디자인 양식과 흐름. 이름을 누르면 핀터레스트 레퍼런스가 열립니다.' },
    trends:    { id: 'trends', label: '2027 트렌드', desc: '2027 공식 리포트와 지속 흐름 · 12월 11일 확인' },
    'trends-2026': { id: 'trends-2026', label: '2026 트렌드', desc: '2026 공식 리포트와 그해의 지속 흐름 · 2026년 목록 그대로' },
    glossary:  { id: 'glossary', label: '용어 사전', desc: '디자인 · 편집/인쇄 · UI/UX 구축 시 자주 쓰는 용어' },
    articles:  { id: 'articles', label: '읽을거리', desc: '디자인하면서 생각한 것들' },
  };
  const INSIGHT_PAGES = ['articles', 'styles', 'trends', 'trends-2026', 'glossary'];
  // js/articles.js 가 없어도 화면이 깨지지 않게 둡니다
  // (const 로 선언된 전역은 window 에 붙지 않으므로 typeof 로 확인합니다)
  const POSTS = typeof ARTICLES !== 'undefined' ? ARTICLES : [];
  /* 영문판이면 data.js 의 한국어 내용을 data.en.js 의 영어로 바꿔 둡니다.
     원래 한국어 이름은 ko 에 남겨 두고, 번역이 없는 항목은 한국어 그대로 둡니다. */
  (function applyEnglish() {
    if (LANG !== 'en') return;
    CATEGORIES.forEach(c => Object.assign(c, EN.categories[c.id] || {}));
    SITES.forEach(s => {
      const e = SITES_EN[s.url];
      if (!e) return;
      s.ko = s.name;
      if (e[0]) s.name = e[0];
      s.desc = e[1];
    });
    STYLES.forEach(x => {
      const e = STYLES_EN[x.en];
      if (!e) return;
      x.ko = x.name;
      x.name = x.en;
      [x.era, x.desc, x.traits, x.people] = e;
    });
    [[TRENDS, TRENDS_EN], [TRENDS_2026, TRENDS_2026_EN]].forEach(([list, en]) => list.forEach(x => {
      const e = en[x.name];
      if (!e) return;
      x.ko = x.name;
      [x.name, x.area, x.desc] = e;
    }));
    GLOSSARY.forEach(x => {
      const e = GLOSSARY_EN[x.term];
      if (!e) return;
      x.ko = x.term;
      [x.term, x.desc] = e;
    });
    GLOSSARY_GROUPS.forEach(g => { g.label = EN.glossaryGroups[g.id] || g.label; });
    [...TREND_SOURCES, ...TREND_SOURCES_2026].forEach(t => { t.desc = EN.trendSources[t.name] || t.desc; });
  })();
  const pinUrl = q => 'https://www.pinterest.com/search/pins/?q=' + encodeURIComponent(q);
  const imgUrl = q => 'https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(q);

  /* ---------- 측정 (Google Analytics) ----------
     메인 화면은 한 페이지 안에서 화면만 바뀌어서, 그대로 두면 모두 '메인 조회 1회'로 잡힙니다.
     어떤 분야를 봤는지, 어떤 사이트를 눌렀는지, 무엇을 검색했는지를 이벤트로 따로 남깁니다.
       view_section  분야 화면을 열었을 때   (section_id, section_name)
       click_site    목록에서 사이트를 눌렀을 때 (site_name, site_category, link_domain)
       search        검색어를 입력하고 멈췄을 때 (search_term)  */
  function track(name, params) {
    try { if (typeof gtag === 'function') gtag('event', name, params); } catch { /* 측정 실패는 무시 */ }
  }
  const BASE_TITLE = document.title;
  let trackedSection = null;

  /* ---------- helpers ---------- */
  function hostOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); }
    catch { return url; }
  }
  function faviconUrl(url) {
    return 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(hostOf(url)) + '&sz=64';
  }
  /* 사이트 스크린샷 (무료 캡처 서비스, 서버 불필요)
     mShots 는 첫 요청 시 '생성 중' 이미지를 캐시 가능한 응답으로 돌려주므로
     세션 salt + 재시도 번호를 붙여 브라우저 캐시를 우회한다. */
  const SHOT_SALT = Date.now().toString(36);
  function shotUrl(url, fallback, n = 0) {
    return fallback
      ? 'https://image.thum.io/get/width/640/crop/400/noanimate/' + url
      : 'https://s0.wp.com/mshots/v1/' + encodeURIComponent(url) + '?w=640&h=400&r=' + SHOT_SALT + '-' + n;
  }
  const SHOT_RETRY_MS = [2500, 5000, 9000];
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function highlight(text, q) {
    const safe = escapeHtml(text);
    const words = (q || '').split(/\s+/).filter(Boolean);
    if (!words.length) return safe;
    const re = new RegExp('(' + words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    return safe.replace(re, '<mark>$1</mark>');
  }
  function setHash(id) {
    // file:// 로 열었을 때 replaceState 가 SecurityError 를 던지므로 안전하게 처리
    try { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search); }
    catch { try { location.hash = id; } catch { /* ignore */ } }
  }
  function catById(id) {
    return PSEUDO[id] || CATEGORIES.find(c => c.id === id);
  }

  /* ---------- storage ---------- */
  function load(key) { try { return localStorage.getItem(key); } catch { return null; } }
  function save(key, val) { try { localStorage.setItem(key, val); } catch { /* ignore */ } }
  function loadBookmarks() {
    try { const raw = load(STORAGE_BOOKMARKS); if (raw) state.bookmarks = new Set(JSON.parse(raw)); }
    catch { /* ignore */ }
  }
  function saveBookmarks() { save(STORAGE_BOOKMARKS, JSON.stringify([...state.bookmarks])); }

  /* ---------- theme / view ---------- */
  function applyTheme(theme) {
    if (theme === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
  }
  function initTheme() {
    // 저장된 선택이 없으면 라이트로 시작합니다. 시스템 설정은 따르지 않습니다.
    applyTheme(load(STORAGE_THEME) || 'light');
  }
  function toggleTheme() {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    save(STORAGE_THEME, next);
  }
  function applyView(view) {
    state.view = view;
    document.body.classList.toggle('grid-view', view === 'grid');
    els.viewBtns.forEach(b => b.classList.toggle('is-active', b.dataset.view === view));
    document.querySelectorAll('.drawer__opt[data-view]').forEach(b =>
      b.classList.toggle('is-active', b.dataset.view === view));
  }

  /* ---------- filtering ---------- */
  function matches(site) {
    if (state.tag && !(site.tags || []).includes(state.tag)) return false;
    if (!state.query) return true;
    const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    const hay = [site.name, site.ko, site.desc, hostOf(site.url), ...(site.tags || []).map(tagLabel), (catById(site.cat) || {}).label || '']
      .join(' ').toLowerCase();
    return words.every(w => hay.includes(w));
  }
  function visibleSites() { return SITES.filter(matches); }
  function textMatches(fields) {
    if (!state.query) return true;
    const words = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    const hay = fields.filter(Boolean).join(' ').toLowerCase();
    return words.every(w => hay.includes(w));
  }
  function visibleStyles() { return STYLES.filter(x => textMatches([x.name, x.ko, x.en, x.era, x.desc, x.traits, x.people])); }
  function visibleTrends(list = TRENDS) { return list.filter(x => textMatches([x.name, x.ko, x.area, x.desc])); }
  function visibleArticles() { return POSTS.filter(x => textMatches([x.title, x.desc, x.tag])); }
  function visibleGlossary(ignoreGroup) {
    return GLOSSARY.filter(x => (ignoreGroup || !state.ggroup || x.group === state.ggroup) && textMatches([x.term, x.ko, x.en, x.desc]));
  }

  /* ---------- render: nav / filters / stats ---------- */
  function renderNav() {
    const counts = {};
    SITES.forEach(s => { counts[s.cat] = (counts[s.cat] || 0) + 1; });

    const item = (id, label, count, icon = '') => `
      <button class="nav__item ${state.cat === id ? 'is-active' : ''}" data-cat="${id}" type="button">
        ${icon}<span class="nav__label">${escapeHtml(label)}</span>
        <span class="nav__count">${count}</span>
      </button>`;

    const SEP = '<hr class="nav__sep" />';
    let html = item('all', PSEUDO.all.label, SITES.length);
    html += item('bookmarks', PSEUDO.bookmarks.label, state.bookmarks.size, STAR.replace('fill="none"', 'fill="currentColor"'));
    html += SEP;
    CATEGORIES.forEach(c => { html += item(c.id, c.label, counts[c.id] || 0); });
    html += SEP;
    if (POSTS.length) html += item('articles', PSEUDO.articles.label, POSTS.length);
    html += item('styles', PSEUDO.styles.label, STYLES.length);
    html += item('trends', PSEUDO.trends.label, TRENDS.length);
    html += item('trends-2026', PSEUDO['trends-2026'].label, TRENDS_2026.length);
    html += item('glossary', PSEUDO.glossary.label, GLOSSARY.length);
    // 디자인 잡담은 화면 전환이 아니라 별도 주소라서 링크로 둡니다 (영문판은 /en/talk/)
    html += SEP;
    if (LANG !== 'en') html += '<a class="nav__item nav__item--link" href="lab/"><span class="nav__label">스타일 현상소</span></a>';
    if (LANG !== 'en') html += '<a class="nav__item nav__item--link" href="skills/"><span class="nav__label">클로드 스킬</span></a>';
    html += '<a class="nav__item nav__item--link" href="talk/">'
          + `<span class="nav__label">${T('디자인 잡담', 'Design Talk')}</span></a>`;
    els.nav.innerHTML = html;
    if (els.drawerNav) els.drawerNav.innerHTML = html;
  }

  function renderFilters() {
    const html = TAG_FILTERS.map(t =>
      `<button class="pill ${state.tag === t.id ? 'is-active' : ''}" data-tag="${t.id}" type="button" role="tab" aria-selected="${state.tag === t.id}">${t.label}</button>`
    ).join('');
    els.tagFilters.innerHTML = html;
    if (els.drawerTags) els.drawerTags.innerHTML = html;
    // 필터가 걸려 있으면 햄버거 버튼에 표시를 남긴다
    if (els.menuDot) els.menuDot.hidden = !els.drawerTags || !state.tag;   // 필터가 메뉴 안에 있을 때만 표시
    document.querySelectorAll('.drawer__opt[data-view]').forEach(b =>
      b.classList.toggle('is-active', b.dataset.view === state.view));
  }

  function renderStats(shown) {
    const searching = !!state.query;
    if (searching) {
      els.stats.innerHTML = T(`"<b>${escapeHtml(state.query)}</b>" 검색 결과 <b>${shown}</b>개`,
        `<b>${shown}</b> results for "<b>${escapeHtml(state.query)}</b>"`);
    } else if (state.cat === 'all') {
      els.stats.innerHTML = '';
    } else if (state.cat === 'styles') {
      els.stats.innerHTML = T(`디자인 스타일 <b>${shown}</b>개 · 연대순`, `<b>${shown}</b> styles · chronological`);
    } else if (state.cat === 'trends' || state.cat === 'trends-2026') {
      els.stats.innerHTML = T(`트렌드 키워드 <b>${shown}</b>개`, `<b>${shown}</b> trends`);
    } else if (state.cat === 'glossary') {
      els.stats.innerHTML = T(`용어 <b>${shown}</b>개`, `<b>${shown}</b> terms`);
    } else if (state.cat === 'articles') {
      els.stats.innerHTML = T(`글 <b>${shown}</b>편`, `<b>${shown}</b> articles`);
    } else {
      els.stats.innerHTML = `<b>${escapeHtml(catById(state.cat).label)}</b> · <b>${shown}</b>${T('개', ' sites')}`;
    }
  }

  /* ---------- render: row / section ---------- */
  function renderRow(site, showCat) {
    const on = state.bookmarks.has(site.url);
    const host = hostOf(site.url);
    const cat = catById(site.cat) || PSEUDO.all;
    const initial = escapeHtml((site.name || '?').trim().charAt(0).toUpperCase());
    const parts = [];
    if (showCat) parts.push(`<b>${escapeHtml(cat.label)}</b>`);
    // 소분류는 묶음 제목으로 이미 보이므로, 묶지 않고 늘어놓는 목록(검색·즐겨찾기)에서만 붙입니다
    if (site.sub && showCat) parts.push(escapeHtml(subLabel(site.sub)));
    (site.tags || []).forEach(t => parts.push(escapeHtml(tagLabel(t))));
    return `
      <a class="row" href="${escapeHtml(site.url)}" target="_blank" rel="noopener noreferrer" data-url="${escapeHtml(site.url)}">
        <span class="row__fav" data-initial="${initial}">
          <img src="${faviconUrl(site.url)}" alt="" loading="lazy" onerror="this.parentNode.textContent=this.parentNode.dataset.initial" />
        </span>
        <span class="row__main">
          <span class="row__name">${highlight(site.name, state.query)}</span>
          <span class="row__domain">${highlight(host, state.query)}</span>
        </span>
        <p class="row__desc">${highlight(site.desc, state.query)}</p>
        <span class="row__tags">${parts.join(' · ')}</span>
        <button class="row__star ${on ? 'is-on' : ''}" type="button" aria-label="${on ? T('즐겨찾기 해제', 'Remove bookmark') : T('즐겨찾기 추가', 'Add bookmark')}" title="${T('즐겨찾기', 'Bookmark')}">${STAR}</button>
        <span class="row__arrow" aria-hidden="true">↗</span>
      </a>`;
  }

  function renderRows(sites, showCat) {
    // sub 필드가 있으면 소분류로 묶어서 표시 (AI 카테고리 등)
    const hasSub = sites.some(s => s.sub);
    if (!hasSub || showCat) return `<div class="list">${sites.map(s => renderRow(s, showCat)).join('')}</div>`;
    const order = [...(typeof AI_SUBS !== 'undefined' ? AI_SUBS : [])];
    sites.forEach(s => { const k = s.sub || '기타'; if (!order.includes(k)) order.push(k); });
    return order.map(k => {
      const items = sites.filter(s => (s.sub || '기타') === k);
      if (!items.length) return '';
      return `
        <div class="subgroup">
          <header class="section__head section__head--sub">
            <h3 class="section__title section__title--sub">${escapeHtml(subLabel(k))}</h3>
            <span class="section__count">${items.length}</span>
          </header>
          <div class="list">${items.map(s => renderRow(s, showCat)).join('')}</div>
        </div>`;
    }).join('');
  }

  // 분야별 정적 페이지 주소. 그 페이지에 '이 분야 안내'와 마지막으로 고친 날이 있습니다 (한국어판만)
  const CAT_PAGE = { uiux: 'ui-ux', graphic: 'graphic', color: 'color', typo: 'font', asset: 'assets', mockup: 'mockups',
    dev: 'dev', tool: 'tools', freelance: 'freelance', job: 'jobs', ai: 'ai', community: 'community', creator: 'creators' };

  function renderSection(cat, sites, showCat = false) {
    if (!sites.length) return '';
    const guide = !showCat && LANG !== 'en' && state.cat === cat.id && CAT_PAGE[cat.id]
      ? `<p class="section__guide"><a href="${CAT_PAGE[cat.id]}/#guide">이 분야는 이렇게 고릅니다</a></p>` : '';
    return `
      <section class="section" id="cat-${cat.id}">
        <header class="section__head">
          <h2 class="section__title">${escapeHtml(cat.label)}</h2>
          <span class="section__count">${sites.length}</span>
          ${cat.desc ? `<p class="section__desc">${escapeHtml(cat.desc)}</p>` : ''}
        </header>
        ${guide}
        ${renderRows(sites, showCat)}
      </section>`;
  }

  function styleThumb(x) {
    const en = escapeHtml(x.en || x.name);
    if (!x.img) {
      return `<a class="srow__thumbwrap is-text" href="${pinUrl(x.q)}" target="_blank" rel="noopener noreferrer" tabindex="-1" data-en="${en}"></a>`;
    }
    // 이미지 로드 실패 시: img 를 제거하고 래퍼에 is-text 를 붙여 CSS 로 텍스트 타일 표시
    return `
      <a class="srow__thumbwrap" href="${pinUrl(x.q)}" target="_blank" rel="noopener noreferrer" tabindex="-1" data-en="${en}" title="${escapeHtml(x.imgTitle || x.en)}">
        <img class="srow__thumb" src="${escapeHtml(x.img)}" alt="${T(en + ' — AI로 만든 예시 일러스트', en + ' — AI-generated illustration')}" loading="lazy" width="640" height="480"
             onerror="this.parentNode.classList.add('is-text'); this.remove();" />
      </a>`;
  }

  // 스타일 현상소(/lab/)에 있는 양식은 '내 사진으로 해 보기'. tools/build-pages.py 의 LAB_SLUGS 와 같아야 합니다
  const LAB_SLUGS = new Set(['risograph', 'pop-art', 'pixel-art', 'punk', 'constructivism', 'cyberpunk', 'vaporwave', 'psychedelic', 'memphis']);
  function labLink(x) {
    const slug = (x.img || '').split('/').pop().split('.')[0];
    return LANG !== 'en' && LAB_SLUGS.has(slug) ? `<a class="srow__try" href="/lab/#${slug}">내 사진으로 해 보기</a>` : '';
  }

  function renderStyleRow(x) {
    return `
      <div class="srow srow--style">
        ${styleThumb(x)}
        <span class="srow__main">
          <span class="srow__era">${escapeHtml(x.era)}</span>
          <a class="srow__name" href="${pinUrl(x.q)}" target="_blank" rel="noopener noreferrer">${highlight(x.name, state.query)}</a>
          <span class="srow__en">${highlight(LANG === 'en' ? x.ko || '' : x.en, state.query)}</span>
          ${labLink(x)}
        </span>
        <span class="srow__body">
          <p class="srow__desc">${highlight(x.desc, state.query)}</p>
          <span class="srow__traits">${highlight(x.traits, state.query)}${x.people ? ` <span class="srow__people">· ${highlight(x.people, state.query)}</span>` : ''}</span>
        </span>
        <span class="srow__links">
          <a href="${pinUrl(x.q)}" target="_blank" rel="noopener noreferrer">Pinterest</a>
          <a href="${imgUrl(x.en + ' graphic design')}" target="_blank" rel="noopener noreferrer">${T('이미지', 'Images')}</a>
          ${x.wiki ? `<a href="${escapeHtml(x.wiki)}" target="_blank" rel="noopener noreferrer">Wiki</a>` : ''}
        </span>
      </div>`;
  }

  function renderTrendRow(x, year = 2027) {
    const kind = x.kind === 'ongoing' ? T('지속 흐름', 'Continuing direction')
      : T(`${year} 리포트·발표`, `${year} report / announcement`);
    return `
      <div class="srow srow--trend">
        ${styleThumb(x)}
        <span class="srow__main">
          <a class="srow__name" href="${pinUrl(x.q)}" target="_blank" rel="noopener noreferrer">${highlight(x.name, state.query)}</a>
          <span class="srow__en">${escapeHtml(x.area)} · ${kind}</span>
        </span>
        <span class="srow__body"><p class="srow__desc">${highlight(x.desc, state.query)}</p></span>
        <span class="srow__links">
          <a href="${pinUrl(x.q)}" target="_blank" rel="noopener noreferrer">Pinterest</a>
          ${x.link ? `<a href="${escapeHtml(x.link)}" target="_blank" rel="noopener noreferrer">${T('자세히', 'More')}</a>` : ''}
        </span>
      </div>`;
  }

  function renderInsightSection(cat, rowsHtml, count, extra = '') {
    if (!count) return '';
    return `
      <section class="section" id="cat-${cat.id}">
        <header class="section__head">
          <h2 class="section__title">${escapeHtml(cat.label)}</h2>
          <span class="section__count">${count}</span>
          ${cat.desc ? `<p class="section__desc">${escapeHtml(cat.desc)}</p>` : ''}
        </header>
        <div class="list list--insight">${rowsHtml}</div>
        ${extra}
      </section>`;
  }

  function renderGlossaryRow(x) {
    return `
      <div class="grow">
        <span class="grow__main">
          <span class="grow__term">${highlight(x.term, state.query)}</span>
          <span class="grow__en">${highlight(LANG === 'en' ? x.ko || '' : x.en, state.query)}</span>
        </span>
        <p class="grow__desc">${highlight(x.desc, state.query)}</p>
      </div>`;
  }

  function renderGlossaryFilter() {
    const counts = {};
    GLOSSARY.forEach(g => { counts[g.group] = (counts[g.group] || 0) + 1; });
    const pill = (id, label, n) => `<button class="pill ${state.ggroup === id ? 'is-active' : ''}" data-ggroup="${id}" type="button">${escapeHtml(label)} <span class="pill__count">${n}</span></button>`;
    return `<div class="gfilter pills">${pill('', PSEUDO.all.label, GLOSSARY.length)}${GLOSSARY_GROUPS.map(g => pill(g.id, g.label, counts[g.id] || 0)).join('')}</div>`;
  }

  function renderGlossary(list, withFilter) {
    const groups = GLOSSARY_GROUPS.filter(g => !state.ggroup || g.id === state.ggroup);
    let html = withFilter ? renderGlossaryFilter() : '';
    groups.forEach(g => {
      const items = list.filter(x => x.group === g.id);
      if (!items.length) return;
      html += `
        <section class="section section--sub" id="g-${g.id}">
          <header class="section__head section__head--sub">
            <h3 class="section__title section__title--sub">${escapeHtml(g.label)}</h3>
            <span class="section__count">${items.length}</span>
          </header>
          <div class="list list--insight">${items.map(renderGlossaryRow).join('')}</div>
        </section>`;
    });
    return html;
  }

  function renderArticleRow(x) {
    const url = 'articles/' + x.slug + '/';
    const d = x.date.split('-');
    return `
      <a class="arow" href="${url}">
        <span class="arow__date">${d[0]}. ${d[1]}. ${d[2]}</span>
        <span class="arow__main">
          <span class="arow__title">${highlight(x.title, state.query)}</span>
          <p class="arow__desc">${highlight(x.desc, state.query)}</p>
        </span>
        <span class="arow__tag">${escapeHtml(x.tag || '')} · ${x.min}${T('분', ' min')}</span>
      </a>`;
  }

  function renderIllustrationNote() {
    return `<p class="insight-note">${T('썸네일은 각 양식과 흐름의 특징을 설명하기 위해 AI(GPT Image)로 만든 예시 일러스트입니다. 실제 작품이나 제품 화면이 아닙니다.', 'Thumbnails are AI-generated illustrations (GPT Image) made to explain visual characteristics, not historical artworks or product screenshots.')}</p>`;
  }

  function renderTrendSources(year = 2027) {
    const note = year === 2026
      ? T('2026년 한 해 동안 실었던 목록을 그대로 남겨 둔 것입니다. Adobe·Canva·Kittl × Savee·Pinterest의 2026 리포트와 팬톤·WGSN의 2026 색을 담았고, 설명은 당시 기준입니다. 인기 순위가 아니며, 적용 조언은 디자인 허브의 편집 의견입니다. 올해 목록은 <a href="#trends">2027 트렌드</a>에 있습니다.',
          'This is the list as it ran through 2026, kept unchanged: the 2026 reports from Adobe, Canva, Kittl × Savee and Pinterest, plus the 2026 colors from Pantone and WGSN. Descriptions reflect that year. This is not a popularity ranking; application advice is our editorial interpretation. The current list is under <a href="#trends">2027 Trends</a>.')
      : T('2027 리포트와 계속 쓰이는 표현을 함께 정리했습니다. Adobe의 2027 리포트는 아직 나오지 않았습니다. 인기 순위가 아니며, 적용 조언은 디자인 허브의 편집 의견입니다. 지난해 목록은 <a href="#trends-2026">2026 트렌드</a>에 따로 남겨 두었습니다.',
          '2027 forecasts sit alongside continuing design approaches. Adobe has not published its 2027 report yet. This is not a popularity ranking; application advice is our editorial interpretation. Last year’s list is kept separately under <a href="#trends-2026">2026 Trends</a>.');
    return `${renderIllustrationNote()}
      <p class="insight-note">${note}</p>
      <div class="sources">
        <span class="sources__label">${T('참고 리포트', 'Sources')}</span>
        ${(year === 2026 ? TREND_SOURCES_2026 : TREND_SOURCES).map(t => `<a class="sources__link" href="${escapeHtml(t.url)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(t.desc)}">${escapeHtml(t.name)} ↗</a>`).join('')}
      </div>`;
  }

  const NO_RESULTS = T('검색 결과가 없습니다', 'No results');
  /* 분야 화면 아래의 '관련 읽을거리' (글의 views 에 이 화면이 있는 것, 최신 글부터 4편) */
  function renderRelatedPosts(view) {
    if (state.query || !POSTS.length) return '';
    const list = POSTS.filter(p => (p.views || []).includes(view)).slice(0, 4);
    if (!list.length) return '';
    return renderInsightSection({ id: 'related', label: T('관련 읽을거리', 'Related articles'),
      desc: T('이 분야를 다룬 글', 'Articles on this topic') }, list.map(renderArticleRow).join(''), list.length);
  }

  /* 첫 화면 로고 아래의 '새 글' 한 줄 */
  function renderHeroNew() {
    const box = document.getElementById('hero-new');
    if (!box || !POSTS.length) return;
    const x = POSTS[0];
    box.innerHTML = `<b>${T('새 글', 'New')}</b><a href="articles/${escapeHtml(x.slug)}/">${escapeHtml(x.title)}</a>`;
    box.hidden = false;
  }

  function renderEmpty(title, desc) {
    return `<div class="empty"><p class="empty__title">${escapeHtml(title)}</p><p>${escapeHtml(desc)}</p></div>`;
  }

  /* ---------- render: content ---------- */
  function renderContent() {
    const sites = visibleSites();
    const searching = !!state.query;
    let html = '';
    let shown = 0;

    const isInsight = INSIGHT_PAGES.includes(state.cat);
    document.querySelector('.meta').hidden = isInsight;

    if (state.cat === 'bookmarks') {
      const list = sites.filter(s => state.bookmarks.has(s.url));
      shown = list.length;
      html = list.length
        ? renderSection(PSEUDO.bookmarks, list, true)
        : renderEmpty(T('아직 즐겨찾기가 없습니다', 'No bookmarks yet'), T('목록의 ☆ 버튼을 눌러 자주 쓰는 사이트를 모아보세요.', 'Tap ☆ on any site to keep the ones you use most.'));
    } else if (state.cat === 'styles') {
      const list = visibleStyles();
      shown = list.length;
      html = list.length
        ? renderInsightSection(PSEUDO.styles, list.map(renderStyleRow).join(''), list.length, renderIllustrationNote()) + renderRelatedPosts('styles')
        : renderEmpty(NO_RESULTS, T(`"${state.query}"에 해당하는 스타일이 없습니다.`, `No styles match "${state.query}".`));
    } else if (state.cat === 'trends') {
      const list = visibleTrends();
      shown = list.length;
      html = list.length
        ? renderInsightSection(PSEUDO.trends, list.map(x => renderTrendRow(x)).join(''), list.length, renderTrendSources())
        : renderEmpty(NO_RESULTS, T(`"${state.query}"에 해당하는 트렌드가 없습니다.`, `No trends match "${state.query}".`));
    } else if (state.cat === 'trends-2026') {
      const list = visibleTrends(TRENDS_2026);
      shown = list.length;
      html = list.length
        ? renderInsightSection(PSEUDO['trends-2026'], list.map(x => renderTrendRow(x, 2026)).join(''), list.length, renderTrendSources(2026))
        : renderEmpty(NO_RESULTS, T(`"${state.query}"에 해당하는 트렌드가 없습니다.`, `No trends match "${state.query}".`));
    } else if (state.cat === 'articles') {
      const list = visibleArticles();
      shown = list.length;
      html = list.length
        ? renderInsightSection(PSEUDO.articles, list.map(renderArticleRow).join(''), list.length)
        : renderEmpty(NO_RESULTS, T(`"${state.query}"에 해당하는 글이 없습니다.`, `No articles match "${state.query}".`));
    } else if (state.cat === 'glossary') {
      const list = visibleGlossary();
      shown = list.length;
      html = list.length
        ? renderInsightSection(PSEUDO.glossary, renderGlossary(list, true), list.length) + renderRelatedPosts('glossary')
        : renderInsightSection(PSEUDO.glossary, renderGlossaryFilter() + renderEmpty(NO_RESULTS, T(`"${state.query}"에 해당하는 용어가 없습니다.`, `No terms match "${state.query}".`)), 1);
    } else if (state.cat === 'all') {
      const starred = sites.filter(s => state.bookmarks.has(s.url));
      if (starred.length && !searching) html += renderSection(PSEUDO.bookmarks, starred, true);
      CATEGORIES.forEach(c => { html += renderSection(c, sites.filter(s => s.cat === c.id), searching); });
      shown = sites.length;
      if (searching && !state.tag) {
        const ar = visibleArticles();
        html += renderInsightSection(PSEUDO.articles, ar.map(renderArticleRow).join(''), ar.length);
        shown += ar.length;
        const st = visibleStyles(), tr = visibleTrends();
        html += renderInsightSection(PSEUDO.styles, st.map(renderStyleRow).join(''), st.length);
        html += renderInsightSection(PSEUDO.trends, tr.map(x => renderTrendRow(x)).join(''), tr.length);
        const tr26 = visibleTrends(TRENDS_2026).filter(x => !TRENDS.some(y => y.img === x.img));
        html += renderInsightSection(PSEUDO['trends-2026'], tr26.map(x => renderTrendRow(x, 2026)).join(''), tr26.length);
        shown += tr26.length;
        const gl = visibleGlossary(true);
        html += renderInsightSection(PSEUDO.glossary, gl.map(renderGlossaryRow).join(''), gl.length);
        shown += st.length + tr.length + gl.length;
      }
      if (!shown) html = renderEmpty(NO_RESULTS, T(`"${state.query}"에 해당하는 항목을 찾지 못했습니다.`, `Nothing matches "${state.query}".`));
    } else {
      const cat = catById(state.cat);
      const list = sites.filter(s => s.cat === state.cat);
      shown = list.length;
      html = list.length
        ? renderSection(cat, list) + renderRelatedPosts(state.cat)
        : renderEmpty(NO_RESULTS, searching ? T(`"${state.query}"에 해당하는 사이트가 이 카테고리에 없습니다.`, `No sites in this category match "${state.query}".`) : T('조건에 맞는 사이트가 없습니다.', 'No sites match these filters.'));
    }

    els.content.innerHTML = html;
    els.hero.style.display = (state.cat === 'all' && !searching) ? '' : 'none';
    renderStats(shown);
  }

  function renderAll() {
    renderNav();
    renderFilters();
    renderContent();
    // 분야가 바뀌었을 때만 한 번 기록합니다 (필터·즐겨찾기로 다시 그릴 때는 빼고)
    if (trackedSection !== state.cat) {
      trackedSection = state.cat;
      const label = (catById(state.cat) || PSEUDO.all).label;
      document.title = state.cat === 'all' ? BASE_TITLE : label + T(' | 디자인 허브', ' | Design Hub');
      if (state.cat !== 'all') track('view_section', { section_id: state.cat, section_name: label });
    }
  }

  /* ---------- events ---------- */
  function bindEvents() {
    els.nav.addEventListener('click', e => {
      const btn = e.target.closest('.nav__item');
      if (!btn || !btn.dataset.cat) return;   // 링크형 항목은 그냥 이동
      state.cat = btn.dataset.cat;
      setHash(state.cat === 'all' ? '' : state.cat);
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('hashchange', () => {
      const id = location.hash.slice(1);
      if (id && catById(id) && id !== state.cat) { state.cat = id; renderAll(); window.scrollTo(0, 0); }
    });

    els.tagFilters.addEventListener('click', e => {
      const btn = e.target.closest('.pill');
      if (!btn) return;
      state.tag = btn.dataset.tag;
      renderAll();
    });

    els.viewBtns.forEach(b => b.addEventListener('click', () => {
      applyView(b.dataset.view);
      save(STORAGE_VIEW, b.dataset.view);
    }));

    let timer, searchTimer;
    els.search.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        state.query = els.search.value.trim();
        renderNav();
        renderContent();
      }, 120);
      // 입력을 멈춘 뒤 1.5초가 지나야 한 번 기록 (타자 하나하나를 남기지 않게)
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        const q = els.search.value.trim();
        if (q.length >= 2) track('search', { search_term: q });
      }, 1500);
    });

    els.content.addEventListener('click', e => {
      const a = e.target.closest('a.row');
      if (!a || e.target.closest('.row__star')) return;
      const site = SITES.find(s => s.url === a.dataset.url);
      if (site) track('click_site', {
        site_name: site.name,
        site_category: (catById(site.cat) || {}).label || site.cat,
        link_domain: hostOf(site.url),
      });
    });
    els.search.addEventListener('keydown', e => {
      if (e.key === 'Escape') { els.search.value = ''; state.query = ''; renderContent(); els.search.blur(); }
    });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && document.activeElement !== els.search && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        els.search.focus();
        els.search.select();
      }
    });

    els.content.addEventListener('click', e => {
      const gp = e.target.closest('[data-ggroup]');
      if (gp) { state.ggroup = gp.dataset.ggroup; renderContent(); return; }
      const star = e.target.closest('.row__star');
      if (!star) return;
      e.preventDefault();
      e.stopPropagation();
      const url = star.closest('.row').dataset.url;
      if (state.bookmarks.has(url)) state.bookmarks.delete(url);
      else state.bookmarks.add(url);
      saveBookmarks();
      if (state.cat === 'bookmarks' || (state.cat === 'all' && !state.query)) renderAll();
      else { star.classList.toggle('is-on'); renderNav(); }
    });

    els.themeToggle.addEventListener('click', toggleTheme);

    const goHome = e => {
      e.preventDefault();
      state.cat = 'all'; state.query = ''; state.tag = '';
      els.search.value = '';
      setHash('');
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    els.logo.addEventListener('click', goHome);

    if (els.toTop) {
      els.toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          els.toTop.classList.toggle('is-visible', window.scrollY > 700);
          ticking = false;
        });
      }, { passive: true });
    }
    els.footerTop.addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  }

  /* ---------- 모바일 전체 메뉴 ---------- */
  let lastFocus = null;
  function openDrawer() {
    if (!els.drawer) return;
    lastFocus = document.activeElement;
    els.drawer.hidden = false;
    // 다음 프레임에 클래스를 붙여야 열리는 애니메이션이 보인다
    requestAnimationFrame(() => els.drawer.classList.add('is-open'));
    document.body.classList.add('drawer-open');
    els.menuOpen.setAttribute('aria-expanded', 'true');
    els.menuClose.focus();
  }
  function closeDrawer() {
    if (!els.drawer || els.drawer.hidden) return;
    els.drawer.classList.remove('is-open');
    document.body.classList.remove('drawer-open');
    els.menuOpen.setAttribute('aria-expanded', 'false');
    const done = () => { els.drawer.hidden = true; };
    setTimeout(done, 260);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function bindDrawer() {
    if (!els.drawer) return;
    els.menuOpen.addEventListener('click', openDrawer);
    els.menuClose.addEventListener('click', closeDrawer);
    $('#drawer-backdrop').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

    // 메뉴 안에서 카테고리를 고르면 이동 후 닫기
    els.drawerNav.addEventListener('click', e => {
      const btn = e.target.closest('.nav__item');
      if (!btn || !btn.dataset.cat) return;   // 링크형 항목은 그냥 이동
      state.cat = btn.dataset.cat;
      setHash(state.cat === 'all' ? '' : state.cat);
      renderAll();
      closeDrawer();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    if (els.drawerTags) els.drawerTags.addEventListener('click', e => {
      const btn = e.target.closest('.pill');
      if (!btn) return;
      state.tag = btn.dataset.tag;
      renderAll();
    });
    els.drawerTheme.addEventListener('click', toggleTheme);
    document.querySelectorAll('.drawer__opt[data-view]').forEach(b =>
      b.addEventListener('click', () => { applyView(b.dataset.view); save(STORAGE_VIEW, b.dataset.view); }));

    // 데스크톱으로 넓어지면 열려 있던 메뉴를 닫는다
    window.matchMedia('(min-width: 961px)').addEventListener('change', ev => { if (ev.matches) closeDrawer(); });
  }

  /* ---------- hover preview ---------- */
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const shotState = new Map(); // url -> { tries, done, fallback }
  let hoverUrl = null;
  let hoverTimer = null;
  let retryTimer = null;

  function positionPreview(x, y) {
    const w = 320, h = els.preview.offsetHeight || 244, gap = 18;
    let left = x + gap;
    if (left + w > window.innerWidth - 12) left = x - w - gap;
    let top = y - h / 2;
    top = Math.max(12, Math.min(top, window.innerHeight - h - 12));
    els.preview.style.left = left + 'px';
    els.preview.style.top = top + 'px';
  }

  function loadShot(url) {
    const st = shotState.get(url) || { tries: 0, done: false, fallback: false };
    shotState.set(url, st);
    els.preview.classList.remove('is-loaded');
    els.previewImg.src = '';
    els.previewImg.src = shotUrl(url, st.fallback, st.tries);
  }

  let lastX = 0, lastY = 0;
  function showPreview(row) {
    const url = row.dataset.url;
    if (!url || url === hoverUrl) return;
    hoverUrl = url;
    clearTimeout(retryTimer);
    els.previewName.textContent = row.querySelector('.row__name').textContent;
    els.previewDomain.textContent = hostOf(url);
    els.preview.classList.add('is-visible');
    els.preview.setAttribute('aria-hidden', 'false');
    positionPreview(lastX, lastY);
    loadShot(url);
  }

  function hidePreview() {
    hoverUrl = null;
    clearTimeout(hoverTimer);
    clearTimeout(retryTimer);
    els.preview.classList.remove('is-visible');
    els.preview.setAttribute('aria-hidden', 'true');
  }

  function bindPreview() {
    if (!canHover) return;

    els.content.addEventListener('mouseover', e => {
      const row = e.target.closest('.row');
      if (!row) return;
      if (row.dataset.url === hoverUrl) return;
      clearTimeout(hoverTimer);
      lastX = e.clientX; lastY = e.clientY;
      hoverTimer = setTimeout(() => showPreview(row), 160);
    });
    els.content.addEventListener('mousemove', e => {
      lastX = e.clientX; lastY = e.clientY;
      if (hoverUrl) positionPreview(lastX, lastY);
    });
    els.content.addEventListener('mouseout', e => {
      const row = e.target.closest('.row');
      if (!row) return;
      if (e.relatedTarget && row.contains(e.relatedTarget)) return;
      hidePreview();
    });
    window.addEventListener('scroll', () => { if (hoverUrl) hidePreview(); }, { passive: true });

    els.previewImg.addEventListener('load', () => {
      const url = hoverUrl;
      if (!url) return;
      const st = shotState.get(url);
      if (!st) return;
      els.preview.classList.add('is-loaded');
      // mShots 는 첫 요청 시 '생성 중' 이미지를 먼저 돌려주므로 몇 차례 다시 받아 실제 캡처로 교체
      if (!st.done && !st.fallback && st.tries < SHOT_RETRY_MS.length) {
        const delay = SHOT_RETRY_MS[st.tries];
        st.tries += 1;
        clearTimeout(retryTimer);
        retryTimer = setTimeout(() => {
          if (hoverUrl !== url) return;
          els.previewImg.src = shotUrl(url, false, st.tries);
        }, delay);
      } else {
        st.done = true;
      }
    });
    els.previewImg.addEventListener('error', () => {
      const url = hoverUrl;
      if (!url) return;
      const st = shotState.get(url);
      if (!st || st.fallback) return;
      st.fallback = true;
      st.tries = 0;
      els.previewImg.src = shotUrl(url, true);
    });
  }

  /* ---------- init ---------- */
  (function initRoute() {
    const id = location.hash.slice(1);
    if (id && catById(id)) state.cat = id;
    // 다른 페이지의 메뉴에서 태그를 골라 들어온 경우 (?tag=무료)
    try {
      const params = new URLSearchParams(location.search);
      const tag = params.get('tag');
      if (tag && TAG_FILTERS.some(f => f.id === tag)) state.tag = tag;
      // 다른 페이지의 검색창에서 엔터를 친 경우 (?q=폰트)
      const q = (params.get('q') || '').trim();
      if (q) { state.query = q; els.search.value = q; }
    } catch { /* 무시 */ }
  })();
  initTheme();
  // 기본은 격자 보기. 목록을 고른 적이 있으면 그 선택을 따릅니다.
  applyView(load(STORAGE_VIEW) === 'list' ? 'list' : 'grid');
  loadBookmarks();
  bindEvents();
  bindDrawer();
  bindPreview();
  renderAll();
  renderHeroNew();
})();
