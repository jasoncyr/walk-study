// walk-study 專屬側欄索引與分頁導覽（獨立原創設計：藍圖檔案櫃風格）
(function () {
  const cfg = window.SITE_CONFIG;
  const walks = window.SITE_WALKS || [];
  const currentKey = document.documentElement.dataset.walkKey || "";
  const rootPath = document.documentElement.dataset.rootPath || "../../";

  const style = document.createElement("style");
  style.textContent = `
    :root {
      --ws-blue: #1b365d;
      --ws-blue-soft: #eaf0f8;
      --ws-vermilion: #c84b31;
      --ws-side-bg: #ffffff;
      --ws-side-ink: #1e293b;
      --ws-side-mute: #64748b;
      --ws-side-border: #dce2ec;
    }
    @media (prefers-color-scheme: dark) {
      :root:not([data-theme="light"]) {
        --ws-blue: #7aa7e0;
        --ws-blue-soft: #1b2838;
        --ws-side-bg: #131a22;
        --ws-side-ink: #e2e8f0;
        --ws-side-mute: #94a3b8;
        --ws-side-border: #253040;
      }
    }
    :root[data-theme="dark"] {
      --ws-blue: #7aa7e0;
      --ws-blue-soft: #1b2838;
      --ws-side-bg: #131a22;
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
      width: 272px;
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
    .ws-year-group {
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: var(--ws-side-mute);
      padding: 10px 8px 4px;
      text-transform: uppercase;
    }
    .ws-side-item a {
      display: block;
      padding: 9px 10px 9px 12px;
      margin-bottom: 4px;
      border-radius: 7px;
      border-left: 3px solid transparent;
      color: var(--ws-side-ink);
      text-decoration: none;
      font-size: 13.8px;
      line-height: 1.45;
      transition: background 0.14s, border-color 0.14s;
    }
    .ws-side-item a:hover {
      background: var(--ws-blue-soft);
    }
    .ws-side-item a[aria-current="page"] {
      background: var(--ws-blue-soft);
      border-left-color: var(--ws-vermilion);
      font-weight: 700;
      color: var(--ws-blue);
    }
    .ws-side-meta {
      display: flex;
      justify-content: space-between;
      font-size: 11.5px;
      color: var(--ws-side-mute);
      margin-bottom: 2px;
      font-family: ui-monospace, Consolas, monospace;
    }

    @media (min-width: 1180px) {
      .ws-mobile-bar, .ws-side-close, .ws-backdrop { display: none !important; }
      .ws-sidebar { transform: translateX(0); box-shadow: none; }
      body { margin-left: 272px !important; }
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
      transition: border-color 0.15s, transform 0.15s;
    }
    .ws-pager a:hover { border-color: var(--ws-vermilion); transform: translateY(-1px); }
    .ws-pager small { display: block; font-size: 12px; color: var(--ws-side-mute); margin-bottom: 3px; }
    .ws-pager .ws-next { text-align: right; }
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

  // Group by Year
  const byYear = {};
  walks.forEach((w) => {
    const yr = w.d.slice(0, 4);
    (byYear[yr] = byYear[yr] || []).push(w);
  });
  const years = Object.keys(byYear).sort().reverse();

  function renderSideItems(filterText) {
    const q = (filterText || "").trim().toLowerCase();
    let html = "";
    years.forEach((yr) => {
      const matched = byYear[yr].filter((w) => !q || (w.t + w.o + w.d).toLowerCase().includes(q));
      if (!matched.length) return;
      html += `<li class="ws-year-group">${yr} 年紀錄（${matched.length}）</li>`;
      matched.forEach((w) => {
        const href = `${rootPath}walks/${w.k}/index.html`;
        const cur = w.k === currentKey ? ' aria-current="page"' : "";
        html += `<li class="ws-side-item"><a href="${href}"${cur}><span class="ws-side-meta"><span>${w.d}</span><span>${w.n}站</span></span>${w.short || w.t}</a></li>`;
      });
    });
    return html || `<li style="padding:14px 10px;font-size:13px;color:var(--ws-side-mute);">查無符合篇目</li>`;
  }

  // Mobile bar
  const mBar = document.createElement("div");
  mBar.className = "ws-mobile-bar";
  mBar.innerHTML = `<a href="${homeUrl}">← ${cfg.title}</a><button type="button" class="ws-drawer-btn" id="wsOpenDrawer">☰ 篇目索引 (${walks.length})</button>`;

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
      <div class="ws-side-sub">共收錄 ${walks.length} 篇導覽備課資料</div>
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

  // Footer Pager
  const idx = walks.findIndex((w) => w.k === currentKey);
  if (idx !== -1) {
    const prev = idx > 0 ? walks[idx - 1] : null;
    const next = idx < walks.length - 1 ? walks[idx + 1] : null;
    const nav = document.createElement("nav");
    nav.className = "ws-pager";
    nav.setAttribute("aria-label", "篇目切換");
    let html = prev
      ? `<a href="${rootPath}walks/${prev.k}/index.html"><small>← 上一篇・${prev.d}</small>${prev.short || prev.t}</a>`
      : `<span></span>`;
    if (next) {
      html += `<a class="ws-next" href="${rootPath}walks/${next.k}/index.html"><small>下一篇・${next.d} →</small>${next.short || next.t}</a>`;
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
