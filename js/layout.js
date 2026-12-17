/* =========================================================
   全ページ共通のヘッダー・ストアナビ・パンくず・フッター
   1か所で管理して全ページ同じ表示にする（＝一貫性の確保）
   body の属性：
     data-page    … 現在のページ（home / new / sale / category / games / game / news ...）
     data-section … "store" のときストアナビを表示
   ========================================================= */

const NAV = [
  { key: "store",      href: "store.html",      label: "ストア" },
  { key: "news",       href: "news.html",       label: "ニュース" },
  { key: "support",    href: "support.html",    label: "サポート" },
  { key: "developers", href: "developers.html", label: "開発者の方へ" },
  { key: "company",    href: "company.html",    label: "会社概要・採用" }
];

const COMPANY_GROUPS = [
  { key: "company", label: "会社情報", href: "company.html", items: [
    ["会社概要", "company.html#h-profile"],
    ["事業内容", "company.html#h-business"],
    ["アクセス", "company.html#h-access"]
  ] },
  { key: "jobs", label: "仕事と環境", href: "jobs.html", items: [
    ["職種紹介", "jobs.html"],
    ["社員インタビュー", "interview.html"],
    ["働く環境", "workstyle.html"]
  ] },
  { key: "recruit", label: "採用情報", href: "recruit.html", items: [
    ["採用トップ", "recruit.html"],
    ["説明会・イベント", "seminar.html"],
    ["選考の流れ・FAQ", "recruit-faq.html"]
  ] },
  { key: "internship", label: "インターンシップ", href: "internship.html", items: [
    ["コース一覧", "internship.html#courses"],
    ["応募の流れ", "internship.html#flow"],
    ["応募フォーム", "apply.html"]
  ] }
];

const COMPANY_NAV = COMPANY_GROUPS.flatMap(group => [
  group,
  ...group.items.filter(([, href]) => !href.includes("#") && href !== group.href)
    .map(([label, href]) => ({ label, href }))
]);

const STORE_NAV = [
  { key: "home",     href: "store.html",    label: "ストアホーム" },
  { key: "daily",    href: "daily.html",    label: "本日のおすすめ" },
  { key: "new",      href: "new.html",      label: "新作・発売予定" },
  { key: "sale",     href: "sale.html",     label: "限定セール", cls: "sale-link" },
  { key: "category", href: "category.html", label: "カテゴリ" },
  { key: "games",    href: "games.html",    label: "すべてのゲーム" }
];

(function renderLayout() {
  const body = document.body;
  const page = body.dataset.page;
  const isStore = body.dataset.section === "store";
  const isCompany = body.dataset.section === "company";
  const isPortal = page === "portal";
  const shortcuts = {
    store: STORE_NAV.map(n => [n.label, n.href]),
    news: ["新作", "セール", "お知らせ", "採用"].map(cat => [cat, "news.html?cat=" + encodeURIComponent(cat)]),
    support: [
      ["アカウント", "support.html#faq-account"],
      ["購入・支払い・返金", "support.html#faq-purchase"],
      ["ダウンロード・動作", "support.html#faq-download"],
      ["サポート窓口", "contact.html?type=support"]
    ],
    developers: [
      ["配信条件", "developers.html#h-terms"],
      ["配信開始までの流れ", "developers.html#h-flow"],
      ["申請に必要なもの", "developers.html#h-docs"],
      ["配信を申請する", "contact.html?type=developer"]
    ]
  };
  const navKey = isStore ? "store" : isCompany ? "company" : page;
  const currentFile = location.pathname.split("/").pop();
  function quickLinks(items) {
    return items.map(([label, href]) =>
      `<a href="${href}"${href === currentFile ? ' aria-current="page"' : ""}>${label}</a>`
    ).join("");
  }
  function branch(item, local = false) {
    const id = (local ? "local-" : "main-") + item.key;
    const grouped = !local && item.key === "company";
    const active = local
      ? item.href === currentFile || item.items.some(([, href]) => href === currentFile)
      : item.key === navKey;
    const contents = grouped ? COMPANY_GROUPS.map(group => `
      <div class="shortcut-group">
        <a class="group-title" href="${group.href}">${group.label}</a>
        ${quickLinks(group.items)}
      </div>`).join("") : quickLinks(item.items || shortcuts[item.key]);
    return `<div class="branch${active ? " current" : ""}">
      <a class="branch-label" href="${item.href}"${item.href === currentFile ? ' aria-current="page"' : ""}>${item.label}</a>
      <button class="branch-toggle" type="button" aria-label="${item.label}のメニュー" aria-expanded="false" aria-controls="${id}"></button>
      <div class="flyout${grouped ? " grouped" : ""}" id="${id}" hidden>${contents}</div>
    </div>`;
  }

  const header = document.getElementById("site-header");
  if (header) {
    header.outerHTML = `
<a class="skip-link" href="#main">本文へスキップ</a>
<header>
  <div class="topbar">
    <div class="container topbar-inner">
      <a class="logo" href="index.html" aria-label="ジョウキ株式会社 トップへ">
        <span class="symbol" aria-hidden="true"><i></i></span>JOUKI
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="global-nav">メニュー</button>
      <nav class="global-nav" id="global-nav" aria-label="メインメニュー">
        ${NAV.map(item => branch(item)).join("")}
      </nav>
      <div class="topbar-right">
        <a href="contact.html"${page === "contact" ? ' aria-current="page"' : ""}>お問い合わせ</a>
      </div>
    </div>
  </div>
  ${isStore ? `
  <div class="container store-nav-wrap">
    <nav class="store-nav" aria-label="ストアメニュー">
      ${STORE_NAV.map(n => `<a href="${n.href}"${n.cls ? ` class="${n.cls}"` : ""}${n.key === page ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}
      <form class="store-search" action="games.html" method="get" role="search">
        <label for="store-q" class="sr-only">ゲームを検索</label>
        <input id="store-q" name="q" type="search" placeholder="ゲームを検索">
        <button type="submit" aria-label="検索">🔍</button>
      </form>
    </nav>
  </div>` : ""}
  ${isCompany && page !== "apply" ? `
  <div class="container store-nav-wrap">
    <nav class="store-nav company-nav" aria-label="会社概要・採用メニュー">
      ${COMPANY_GROUPS.map(item => branch(item, true)).join("")}
      ${page === "internship"
        ? '<a class="entry-link" href="#courses">コースを選ぶ</a>'
        : '<a class="entry-link" href="contact.html?type=recruit">本選考に応募</a>'}
    </nav>
  </div>` : ""}
</header>`;
  }

  /* パンくず：<nav id="breadcrumb" data-trail="カテゴリ|category.html;アクション"> */
  const bc = document.getElementById("breadcrumb");
  if (bc) {
    const items = [{ label: isStore ? "ストア" : "トップ", href: isStore ? "store.html" : "index.html" }];
    if (isCompany && page !== "company") items.push({ label: "会社概要・採用", href: "company.html" });
    (bc.dataset.trail || "").split(";").filter(Boolean).forEach(seg => {
      const [label, href] = seg.split("|");
      items.push({ label, href });
    });
    bc.className = "breadcrumb container";
    bc.setAttribute("aria-label", "現在位置");
    bc.innerHTML = "<ol>" + items.map((it, i) =>
      i === items.length - 1 || !it.href
        ? `<li aria-current="page">${esc(it.label)}</li>`
        : `<li><a href="${it.href}">${esc(it.label)}</a></li>`
    ).join("") + "</ol>";
  }

  const footer = document.getElementById("site-footer");
  if (footer && isPortal) {
    footer.outerHTML = `<footer class="portal-foot container"><span>© JOUKI Inc.</span><span>東海大学の授業で制作した架空の企業サイトです。購入や応募は体験用です。</span></footer>`;
  } else if (footer) {
    footer.outerHTML = `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <h2><a href="index.html">JOUKI Inc.</a></h2>
        <p style="margin:0">PCゲーム配信プラットフォーム「${COMPANY.store}」は、${COMPANY.name}が運営しています。</p>
      </div>
      <div>
        <h2>ストア</h2>
        <ul>${STORE_NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h2>ヘルプ</h2>
        <ul>
          <li><a href="support.html">サポート・よくある質問</a></li>
          <li><a href="news.html">ニュース</a></li>
          <li><a href="contact.html">お問い合わせ</a></li>
        </ul>
      </div>
      <div>
        <h2>会社概要・採用</h2>
        <ul>${COMPANY_NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}
          <li><a href="developers.html">開発者の方へ</a></li>
        </ul>
      </div>
    </div>
    <p class="copyright">© ${COMPANY.name} ／ 本サイトは授業（メディアコンテンツ応用実習）用の架空企業サイトです。掲載のゲーム・価格はすべて架空です。</p>
  </div>
</footer>`;
  }

  const btn = document.querySelector(".nav-toggle");
  const bar = document.querySelector(".topbar");
  const mobile = matchMedia("(max-width: 900px)");
  let opened = null;
  let hoverOnly = false;
  let timer;

  function setBranch(next, hover = false) {
    clearTimeout(timer);
    if (opened === next) return;
    if (opened) {
      opened.querySelector(".branch-toggle").setAttribute("aria-expanded", "false");
      opened.querySelector(".flyout").hidden = true;
    }
    opened = next;
    hoverOnly = hover;
    if (!next) return;
    next.querySelector(".branch-toggle").setAttribute("aria-expanded", "true");
    const panel = next.querySelector(".flyout");
    panel.hidden = false;
    panel.style.left = "";
    if (!mobile.matches) {
      const rect = panel.getBoundingClientRect();
      const shift = Math.max(12 - rect.left, Math.min(0, innerWidth - 16 - rect.right));
      panel.style.left = shift + "px";
    }
  }

  function setMobile(open) {
    setBranch(null);
    bar.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "閉じる" : "メニュー";
  }

  btn.addEventListener("click", () => setMobile(!bar.classList.contains("open")));
  document.querySelectorAll(".branch").forEach(branch => {
    const toggle = branch.querySelector(".branch-toggle");
    branch.addEventListener("pointerenter", event => {
      if (!mobile.matches && event.pointerType === "mouse") setBranch(branch, true);
    });
    branch.addEventListener("pointerleave", event => {
      if (event.pointerType !== "mouse" || mobile.matches || opened !== branch) return;
      if (!branch.querySelector(".flyout").contains(document.activeElement)) {
        timer = setTimeout(() => setBranch(null), 180);
      }
    });
    toggle.addEventListener("click", event => {
      if (hoverOnly && opened === branch && event.detail > 0) {
        hoverOnly = false;
        return;
      }
      setBranch(opened === branch ? null : branch);
    });
    branch.addEventListener("keydown", event => {
      if (event.key === "ArrowDown" && !event.target.closest(".flyout")) {
        event.preventDefault();
        setBranch(branch);
        branch.querySelector(".flyout a").focus();
      }
    });
  });
  document.addEventListener("focusin", event => {
    if (opened && !opened.contains(event.target) && !event.target.matches(".branch-toggle")) setBranch(null);
  });
  document.addEventListener("click", event => {
    if (event.target.closest("header a") || !event.target.closest("header")) setMobile(false);
    else if (!event.target.closest(".branch")) setBranch(null);
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    if (opened) {
      opened.querySelector(".branch-toggle").focus();
      setBranch(null);
    } else if (bar.classList.contains("open")) {
      setMobile(false);
      btn.focus();
    }
  });
  mobile.addEventListener("change", () => setMobile(false));
  window.addEventListener("resize", () => {
    if (!mobile.matches) setBranch(null);
  });
  window.addEventListener("pageshow", () => setMobile(false));
})();
