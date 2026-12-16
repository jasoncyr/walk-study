// 自動渲染全站共用側欄（桌機 yr-side）、手機下拉目錄（yr-top）與文末上下場導覽（yr-pn）
(function () {
  const cfg = window.SITE_CONFIG;
  const walks = window.SITE_WALKS || [];
  const currentKey = document.documentElement.dataset.walkKey || "";
  const rootPath = document.documentElement.dataset.rootPath || "../../";

  const SE_NAME = ["春", "夏", "秋", "冬"];
  function seasonKey(d) {
    let y = +d.slice(0, 4), m = +d.slice(5, 7);
    if (m <= 2) y--;
    const i = m >= 3 && m <= 5 ? 0 : m >= 6 && m <= 8 ? 1 : m >= 9 && m <= 11 ? 2 : 3;
    return `${y}${i}`;
  }
  function seasonLabel(sk) {
    const y = +sk.slice(0, 4);
    const i = +sk.slice(-1);
    const name = SE_NAME[i];
    return name === "冬" ? `${y}–${String(y + 1).slice(2)} 冬` : `${y} ${name}`;
  }

  // Group walks by season descending
  const groups = {};
  walks.forEach((w) => {
    const sk = seasonKey(w.d);
    (groups[sk] = groups[sk] || []).push(w);
  });
  const sortedKeys = Object.keys(groups).sort().reverse();

  function buildListHtml() {
    return sortedKeys.map((sk) => {
      const header = `<li class="yr-se">${seasonLabel(sk)}</li>`;
      const items = groups[sk].map((w) => {
        const href = `${rootPath}walks/${w.k}/index.html`;
        const cur = w.k === currentKey ? ' aria-current="page"' : "";
        const dateStr = w.d.replace(/-/g, "/");
        return `<li><a href="${href}"${cur}><small>${dateStr}</small>${w.short || w.t}</a></li>`;
      }).join("");
      return header + items;
    }).join("");
  }

  // Inject CSS matching reference site (yr-side, yr-top, yr-pn)
  const style = document.createElement("style");
  style.textContent = `
    .yr-top{display:flex;align-items:center;gap:10px;padding:8px max(4vw,14px);background:#17262a;color:#e9efec;font:500 14px/1.4 "Noto Sans TC",system-ui,sans-serif;position:relative;z-index:50}
    .yr-top a{color:#fff;text-decoration:none;display:inline-flex;align-items:center;gap:6px;min-height:36px}
    .yr-top a:hover{text-decoration:underline}
    .yr-top span.yr-dt{margin-left:auto;opacity:.7;white-space:nowrap}
    .yr-side{display:none}
    .yr-se{font:700 12.5px/1 "Noto Sans TC",sans-serif;color:#9fd8ca;padding:14px 12px 6px 18px;letter-spacing:.05em;position:sticky;top:var(--yr-hh,0px);z-index:2;background:#17262a;margin:0 -6px}
    .yr-side,.yr-dd ul{font:14.5px/1.45 "Noto Sans TC",system-ui,sans-serif}
    .yr-side ul,.yr-dd ul{list-style:none;margin:0;padding:0}
    .yr-side li a,.yr-dd li a{display:block;padding:9px 12px;border-radius:8px;color:#dfe7e4;text-decoration:none}
    .yr-side li a:hover,.yr-dd li a:hover{background:rgba(255,255,255,.08)}
    .yr-side li a[aria-current],.yr-dd li a[aria-current]{background:#2c6e63;color:#fff}
    .yr-side small,.yr-dd small{display:block;font-size:12.5px;opacity:.7}
    .yr-head{position:sticky;top:0;z-index:3;background:#17262a;padding:18px 12px 8px;margin:0 -12px;border-bottom:1px solid rgba(255,255,255,.08)}
    @media(min-width:1180px){
      .yr-side{display:block;position:fixed;left:0;top:0;bottom:0;width:260px;z-index:50;overflow-y:auto;background:#17262a;color:#e9efec;padding:0 12px 30px}
      .yr-side .yr-home{display:block;color:#fff;text-decoration:none;font:800 19px/1.3 "Noto Serif TC",serif;padding:4px 12px 2px}
      .yr-side .yr-home:hover{text-decoration:underline}
      .yr-side p{margin:4px 12px 8px;font-size:13px;opacity:.65}
      body{margin-left:260px!important}
      .yr-top{display:none!important}
    }
    .yr-dd{position:static}
    .yr-dd summary{cursor:pointer;list-style:none;display:inline-flex;align-items:center;min-height:36px;padding:0 12px;border:1px solid rgba(255,255,255,.3);border-radius:999px;white-space:nowrap}
    .yr-dd summary::-webkit-details-marker{display:none}
    .yr-dd ul{position:absolute;left:max(4vw,14px);top:calc(100% - 2px);z-index:60;width:min(320px,calc(100vw - 28px));max-height:70vh;overflow-y:auto;background:#17262a;border-radius:10px;padding:6px;box-shadow:0 12px 30px rgba(0,0,0,.35)}
    .yr-dd .yr-se{top:-6px}
    .yr-pn{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;max-width:1040px;margin:10px auto 40px;padding:0 max(4vw,14px);font:15px/1.5 "Noto Sans TC",system-ui,sans-serif}
    .yr-pn a{display:block;padding:14px 16px;border:1px solid rgba(127,127,127,.35);border-radius:10px;color:inherit;text-decoration:none}
    .yr-pn a:hover{border-color:#2c6e63}
    .yr-pn small{display:block;opacity:.65;font-size:13px}
    .yr-pn .nx{text-align:right}
    .yr-pn .home{text-align:center;grid-column:1/-1}
    @media(max-width:600px){.yr-pn{grid-template-columns:minmax(0,1fr)}.yr-pn .nx{text-align:left}}
    @media print{.yr-side,.yr-top,.yr-pn{display:none!important}body{margin-left:0!important}}
  `;
  document.head.appendChild(style);

  const listHtml = buildListHtml();
  const homeUrl = `${rootPath}index.html`;
  const curWalk = walks.find((w) => w.k === currentKey);
  const curDate = curWalk ? curWalk.d.replace(/-/g, "/") : "";

  // Desktop Sidebar
  const aside = document.createElement("aside");
  aside.className = "yr-side";
  aside.setAttribute("aria-label", "全部走讀");
  aside.innerHTML = `<div class="yr-head"><a class="yr-home" href="${homeUrl}">‹ ${cfg.title}</a><p>全部篇目・${walks.length} 篇</p></div><ul>${listHtml}</ul>`;

  // Mobile Top Bar
  const top = document.createElement("div");
  top.className = "yr-top";
  top.innerHTML = `<a href="${homeUrl}">‹ ${cfg.title}</a><details class="yr-dd"><summary>全部篇目 ▾</summary><ul>${listHtml}</ul></details><span class="yr-dt">${curDate}</span>`;

  document.body.insertBefore(top, document.body.firstChild);
  document.body.insertBefore(aside, document.body.firstChild);

  const h = aside.querySelector(".yr-head");
  const syncHead = () => { if (h) aside.style.setProperty("--yr-hh", h.offsetHeight + "px"); };
  syncHead();
  window.addEventListener("resize", syncHead);
  try { aside.querySelector("[aria-current]").scrollIntoView({ block: "center" }); } catch (e) {}

  // Prev / Next footer navigation
  const idx = walks.findIndex((w) => w.k === currentKey);
  if (idx !== -1) {
    const prev = idx > 0 ? walks[idx - 1] : null;
    const next = idx < walks.length - 1 ? walks[idx + 1] : null;
    const nav = document.createElement("nav");
    nav.className = "yr-pn";
    nav.setAttribute("aria-label", "其他走讀");
    let pnHtml = "";
    if (prev) {
      pnHtml += `<a href="${rootPath}walks/${prev.k}/index.html"><small>‹ 上一篇・${prev.d.replace(/-/g, "/")}</small>${prev.short || prev.t}</a>`;
    } else {
      pnHtml += `<span></span>`;
    }
    if (next) {
      pnHtml += `<a class="nx" href="${rootPath}walks/${next.k}/index.html"><small>下一篇・${next.d.replace(/-/g, "/")} ›</small>${next.short || next.t}</a>`;
    }
    pnHtml += `<a class="home" href="${homeUrl}">回到首頁・全部走讀筆記</a>`;
    nav.innerHTML = pnHtml;
    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(nav, footer.nextSibling);
    } else {
      document.body.appendChild(nav);
    }
  }
})();
