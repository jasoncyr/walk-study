// walk-study 專屬側欄索引與分頁導覽（獨立原創設計：藍圖檔案櫃風格・同組影片版本分組）
(function () {
  const cfg = window.SITE_CONFIG;
  const seriesList = window.SITE_SERIES || [];
  const walks = window.SITE_WALKS || [];
  const currentKey = document.documentElement.dataset.walkKey || "";
  const rootPath = document.documentElement.dataset.rootPath || "../../";

  const style = document.createElement("style");
  style.textContent = `
    :root {
      --ws-blue: #1b365d;
      --ws-blue-soft: #eaf0f8;
      --ws-vermilion: #c84b31;
      --ws-vermilion-soft: #faeae6;
      --ws-side-bg: #ffffff;
      --ws-side-sub: #f8fafc;
      --ws-side-ink: #1e293b;
      --ws-side-mute: #64748b;
      --ws-side-border: #dce2ec;
    }
    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --ws-blue: #7aa7e0;
        --ws-blue-soft: #1b2838;
        --ws-vermilion: #e87a61;
        --ws-vermilion-soft: #2e1d19;
        --ws-side-bg: #131a22;
        --ws-side-sub: #17202b;
        --ws-side-ink: #e2e8f0;
        --ws-side-mute: #94a3b8;
        --ws-side-border: #253040;
      }
    }
    :root[data-theme="dark"] {
      --ws-blue: #7aa7e0;
      --ws-blue-soft: #1b2838;
      --ws-vermilion: #e87a61;
      --ws-vermilion-soft: #2e1d19;
      --ws-side-bg: #131a22;
      --ws-side-sub: #17202b;
      --ws-side-ink: #e2e8f0;
      --ws-side-mute: #94a3b8;
      --ws-side-border: #253040;
    }

    /* Mobile top bar */
    .ws-mobile-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 16px;
      background: #1b365d;
      color: #fff;
      font: 500 14px/1.4 "Noto Sans TC", system-ui, sans-serif;
      position: sticky;
      top: 0;
      z-index: 60;
    }
    .ws-mobile-bar a { color: #fff; text-decoration: none; font-weight: 700; }
    .ws-drawer-btn {
      background: rgba(255,255,255,0.14);
      color: #fff;
      border: 1px solid rgba(255,255,255,0.28);
      border-radius: 6px;
      padding: 5px 12px;
      font-size: 13px;
      cursor: pointer;
      font-family: inherit;
    }

    /* Sidebar Drawer / Desktop Rail */
    .ws-sidebar {
      position: fixed;
      left: 0;
      top: 0;
      bottom: 0;
      width: 280px;
      background: var(--ws-side-bg);
      color: var(--ws-side-ink);
      border-right: 1px solid var(--ws-side-border);
      z-index: 70;
      display: flex;
      flex-direction: column;
      transform: translateX(-100%);
      transition: transform 0.22s ease;
      font-family: "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", system-ui, sans-serif;
    }
    .ws-sidebar.open { transform: translateX(0); box-shadow: 8px 0 30px rgba(0,0,0,0.18); }
    .ws-backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.45);
      z-index: 65;
    }
    .ws-backdrop.open { display: block; }

    .ws-side-top {
      padding: 18px 16px 14px;
      border-top: 4px solid #1b365d;
      border-bottom: 1px solid var(--ws-side-border);
    }
    .ws-side-brand {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .ws-side-brand a {
      color: var(--ws-blue);
      text-decoration: none;
      font-weight: 800;
      font-size: 17px;
      letter-spacing: 0.02em;
    }
    .ws-side-brand a:hover { text-decoration: underline; }
    .ws-side-close {
      background: none;
      border: none;
      color: var(--ws-side-mute);
      font-size: 18px;
      cursor: pointer;
      padding: 2px 6px;
    }
    .ws-side-sub {
      margin: 4px 0 10px;
      font-size: 12.5px;
      color: var(--ws-side-mute);
    }
    .ws-side-filter {
      width: 100%;
      padding: 7px 10px;
      border: 1px solid var(--ws-side-border);
      border-radius: 6px;
      background: transparent;
      color: var(--ws-side-ink);
      font-size: 13px;
      outline: none;
    }
    .ws-side-filter:focus { border-color: var(--ws-blue); }

    .ws-side-list {
      flex: 1;
      overflow-y: auto;
      padding: 10px 10px 24px;
      list-style: none;
      margin: 0;
    }
    .ws-topic-group {
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.04em;
      color: var(--ws-blue);
      padding: 12px 8px 6px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
    }
    .ws-topic-group span {
      font-size: 11px;
      color: var(--ws-side-mute);
      font-family: ui-monospace, Consolas, monospace;
      font-weight: 600;
    }
    .ws-series-group {
      margin-bottom: 10px;
      padding: 9px 10px 10px;
      border: 1px solid var(--ws-side-border);
      border-radius: 9px;
      background: var(--ws-side-sub);
    }
    .ws-series-group.is-active {
      border-color: var(--ws-blue);
    }
    .ws-series-head {
      margin-bottom: 7px;
    }
    .ws-side-meta {
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      color: var(--ws-side-mute);
      margin-bottom: 2px;
      font-family: ui-monospace, Consolas, monospace;
    }
    .ws-series-name {
      font-size: 13.5px;
      font-weight: 700;
      line-height: 1.4;
      color: var(--ws-side-ink);
    }
    .ws-side-versions {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .ws-side-ver {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 6px 8px 6px 9px;
      border-radius: 6px;
      border: 1px solid var(--ws-side-border);
      border-left: 3px solid var(--ws-blue);
      background: var(--ws-side-bg);
      color: var(--ws-side-ink);
      text-decoration: none;
      font-size: 12.5px;
      line-height: 1.35;
      transition: background 0.14s, border-color 0.14s;
    }
    .ws-side-ver--archive {
      border-left-color: var(--ws-vermilion);
    }
    .ws-side-ver:hover {
      background: var(--ws-blue-soft);
      border-color: var(--ws-blue);
    }
    .ws-side-ver--archive:hover {
      background: var(--ws-vermilion-soft);
      border-color: var(--ws-vermilion);
    }
    .ws-side-ver[aria-current="page"] {
      background: var(--ws-blue-soft);
      border-color: var(--ws-blue);
      font-weight: 700;
      color: var(--ws-blue);
    }
    .ws-side-ver--archive[aria-current="page"] {
      background: var(--ws-vermilion-soft);
      border-color: var(--ws-vermilion);
      color: var(--ws-vermilion);
    }
    .ws-side-ver-count {
      font-size: 11px;
      color: var(--ws-side-mute);
      font-family: ui-monospace, Consolas, monospace;
      flex-shrink: 0;
    }

    @media (min-width: 1180px) {
      .ws-mobile-bar, .ws-side-close, .ws-backdrop { display: none !important; }
      .ws-sidebar { transform: translateX(0); box-shadow: none; }
      body { margin-left: 280px !important; }
    }

    /* Footer Pager */
    .ws-pager {
      max-width: 1080px;
      margin: 12px auto 44px;
      padding: 0 max(4vw, 18px);
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
      font-family: "Noto Sans TC", system-ui, sans-serif;
    }
    .ws-pager a {
      display: block;
      padding: 14px 16px;
      border: 1px solid var(--ws-side-border);
      border-radius: 10px;
      background: var(--ws-side-bg);
      color: var(--ws-side-ink);
      text-decoration: none;
      font-size: 14.5px;
      transition: border-color 0.15s, transform 0.15s, background 0.15s;
    }
    .ws-pager a:hover { border-color: var(--ws-vermilion); transform: translateY(-1px); }
    .ws-pager small { display: block; font-size: 12px; color: var(--ws-side-mute); margin-bottom: 3px; }
    .ws-pager .ws-next { text-align: right; }
    .ws-pager .ws-sibling-link {
      grid-column: 1 / -1;
      border-left: 4px solid var(--ws-vermilion);
      background: var(--ws-side-sub);
    }
    .ws-pager .ws-sibling-link strong {
      color: var(--ws-vermilion);
    }
    .ws-pager .ws-home-link { grid-column: 1 / -1; text-align: center; font-weight: 700; color: var(--ws-blue); }
    @media (max-width: 640px) {
      .ws-pager { grid-template-columns: 1fr; }
      .ws-pager .ws-next { text-align: left; }
    }
    @media print {
      .ws-sidebar, .ws-mobile-bar, .ws-backdrop, .ws-pager { display: none !important; }
      body { margin-left: 0 !important; }
    }
  `;
  document.head.appendChild(style);

  const homeUrl = `${rootPath}index.html`;

  // Group series by single primary topic (in SITE_CONFIG.categories order)
  const cats = (cfg && cfg.categories) || [];
  const catMap = Object.fromEntries(cats);
  const getCat = (s) => s.cat || (s.c && s.c[0]) || "other";
  const byTopic = {};
  seriesList.forEach((s) => {
    const cid = getCat(s);
    (byTopic[cid] = byTopic[cid] || []).push(s);
  });
  const topicOrder = cats.map(([id]) => id).filter((id) => byTopic[id] && byTopic[id].length);
  Object.keys(byTopic).forEach((id) => {
    if (!topicOrder.includes(id)) topicOrder.push(id);
  });
  topicOrder.forEach((cid) => {
    byTopic[cid].sort((a, b) => (b.d || "").localeCompare(a.d || ""));
  });
  const orderedSeries = topicOrder.flatMap((cid) => byTopic[cid]);

  function renderSideItems(filterText) {
    const q = (filterText || "").trim().toLowerCase();
    let html = "";
    topicOrder.forEach((cid) => {
      const label = catMap[cid] || "其他主題";
      const matched = byTopic[cid].filter((s) => {
        if (!q) return true;
        const verText = (s.versions || []).map((v) => `${v.badge} ${v.title}`).join(" ");
        return `${s.title} ${s.short} ${s.org} ${s.d} ${label} ${verText}`.toLowerCase().includes(q);
      });
      if (!matched.length) return;
      html += `<li class="ws-topic-group">${label}<span>${matched.length} 組</span></li>`;
      matched.forEach((s) => {
        const hasCurrent = s.versions.some((v) => v.k === currentKey);
        html += `
          <li class="ws-series-group${hasCurrent ? " is-active" : ""}">
            <div class="ws-series-head">
              <div class="ws-side-meta"><span>${s.d}</span><span>${s.versions.length} 版本</span></div>
              <div class="ws-series-name">${s.short || s.title}</div>
            </div>
            <div class="ws-side-versions">
              ${s.versions.map((v) => {
                const href = `${rootPath}walks/${v.k}/index.html`;
                const cur = v.k === currentKey ? ' aria-current="page"' : "";
                return `<a class="ws-side-ver ws-side-ver--${v.type || "narrative"}" href="${href}"${cur}><span>${v.badge}</span><span class="ws-side-ver-count">${v.n} 站</span></a>`;
              }).join("")}
            </div>
          </li>
        `;
      });
    });
    return html || `<li style="padding:14px 10px;font-size:13px;color:var(--ws-side-mute);">查無符合篇目</li>`;
  }

  // Mobile bar
  const mBar = document.createElement("div");
  mBar.className = "ws-mobile-bar";
  mBar.innerHTML = `<a href="${homeUrl}">← ${cfg.title}</a><button type="button" class="ws-drawer-btn" id="wsOpenDrawer">☰ 篇目索引 (${seriesList.length} 組)</button>`;

  // Backdrop
  const backdrop = document.createElement("div");
  backdrop.className = "ws-backdrop";

  // Sidebar
  const aside = document.createElement("aside");
  aside.className = "ws-sidebar";
  aside.setAttribute("aria-label", "全站篇目索引");
  aside.innerHTML = `
    <div class="ws-side-top">
      <div class="ws-side-brand">
        <a href="${homeUrl}">← ${cfg.title}</a>
        <button type="button" class="ws-side-close" id="wsCloseDrawer" aria-label="關閉索引">✕</button>
      </div>
      <div class="ws-side-sub">共收錄 ${seriesList.length} 組走讀影片（${walks.length} 份版本）</div>
      <input type="search" class="ws-side-filter" id="wsSideFilter" placeholder="快速篩選側欄篇目..." aria-label="篩選側欄篇目">
    </div>
    <ul class="ws-side-list" id="wsSideList">${renderSideItems("")}</ul>
  `;

  document.body.insertBefore(mBar, document.body.firstChild);
  document.body.insertBefore(backdrop, document.body.firstChild);
  document.body.insertBefore(aside, document.body.firstChild);

  const toggleDrawer = (open) => {
    aside.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
  };
  document.getElementById("wsOpenDrawer").addEventListener("click", () => toggleDrawer(true));
  document.getElementById("wsCloseDrawer").addEventListener("click", () => toggleDrawer(false));
  backdrop.addEventListener("click", () => toggleDrawer(false));

  const filterInput = document.getElementById("wsSideFilter");
  const sideList = document.getElementById("wsSideList");
  filterInput.addEventListener("input", () => {
    sideList.innerHTML = renderSideItems(filterInput.value);
  });

  // Footer Pager (sibling version switcher + prev/next series in topic order)
  const sIdx = orderedSeries.findIndex((s) => s.versions.some((v) => v.k === currentKey));
  if (sIdx !== -1) {
    const curSeries = orderedSeries[sIdx];
    const siblings = curSeries.versions.filter((v) => v.k !== currentKey);
    const prevSeries = sIdx > 0 ? orderedSeries[sIdx - 1] : null;
    const nextSeries = sIdx < orderedSeries.length - 1 ? orderedSeries[sIdx + 1] : null;

    const nav = document.createElement("nav");
    nav.className = "ws-pager";
    nav.setAttribute("aria-label", "版本與篇目切換");
    let html = "";
    siblings.forEach((sib) => {
      html += `<a class="ws-sibling-link" href="${rootPath}walks/${sib.k}/index.html"><small>同組影片另一版本・${curSeries.short}</small>切換至「<strong>${sib.badge}</strong>」：${sib.title}（${sib.n} 站・${sib.p} 張圖）→</a>`;
    });
    if (prevSeries) {
      const pTarget = prevSeries.versions[0];
      const pCat = catMap[getCat(prevSeries)] || "";
      html += `<a href="${rootPath}walks/${pTarget.k}/index.html"><small>← 上一組影片・${pCat}</small>${prevSeries.short || prevSeries.title}</a>`;
    } else if (nextSeries) {
      html += `<span></span>`;
    }
    if (nextSeries) {
      const nTarget = nextSeries.versions[0];
      const nCat = catMap[getCat(nextSeries)] || "";
      html += `<a class="ws-next" href="${rootPath}walks/${nTarget.k}/index.html"><small>下一組影片・${nCat} →</small>${nextSeries.short || nextSeries.title}</a>`;
    }
    html += `<a class="ws-home-link" href="${homeUrl}">返回「${cfg.title}」首頁目錄</a>`;
    nav.innerHTML = html;
    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(nav, footer.nextSibling);
    } else {
      document.body.appendChild(nav);
    }
  }
})();
