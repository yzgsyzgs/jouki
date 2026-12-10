/* =========================================================
   全ページ共通のヘッダー・ストアナビ・パンくず・フッター
   1か所で管理して全ページ同じ表示にする（＝一貫性の確保）
   body の属性：
     data-page    … 現在のページ（home / new / sale / category / games / game / news ...）
     data-section … "store" のときストアナビを表示
   ========================================================= */

const NAV = [
  { key: "store",      href: "index.html",      label: "ストア" },
  { key: "news",       href: "news.html",       label: "ニュース" },
  { key: "support",    href: "support.html",    label: "サポート" },
  { key: "developers", href: "developers.html", label: "開発者の方へ" },
  { key: "company",    href: "company.html",    label: "会社概要・採用" }
];

/* 会社概要セクション（会社情報＋応募者向けページ）のサブメニュー */
const COMPANY_NAV = [
  { key: "company",     href: "company.html",     label: "会社概要" },
  { key: "recruit",     href: "recruit.html",     label: "採用トップ" },
  { key: "jobs",        href: "jobs.html",        label: "職種紹介" },
  { key: "interview",   href: "interview.html",   label: "社員インタビュー" },
  { key: "workstyle",   href: "workstyle.html",   label: "働く環境" },
  { key: "internship",  href: "internship.html",  label: "インターンシップ" },
  { key: "seminar",     href: "seminar.html",     label: "説明会・イベント" },
  { key: "recruitfaq",  href: "recruit-faq.html", label: "選考の流れ・FAQ" }
];

const STORE_NAV = [
  { key: "home",     href: "index.html",    label: "ホーム" },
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
  const navKey = isStore ? "store" : isCompany ? "company" : page;

  const header = document.getElementById("site-header");
  if (header) {
    header.outerHTML = `
<a class="skip-link" href="#main">本文へスキップ</a>
<header>
  <div class="topbar">
    <div class="container topbar-inner">
      <a class="logo" href="index.html" aria-label="${COMPANY.store}（${COMPANY.name}）トップへ">
        <span class="logo-mark" aria-hidden="true">蒸</span>
        <span>${COMPANY.store.toUpperCase()}<small>運営：${COMPANY.name}</small></span>
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="global-nav">メニュー</button>
      <nav class="global-nav" id="global-nav" aria-label="メインメニュー">
        <ul>${NAV.map(n => `<li><a href="${n.href}"${n.key === navKey ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("")}</ul>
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
  ${isCompany ? `
  <div class="container store-nav-wrap">
    <nav class="store-nav company-nav" aria-label="会社概要・採用メニュー">
      ${COMPANY_NAV.map(n => `<a href="${n.href}"${n.key === page ? ' aria-current="page"' : ""}>${n.label}</a>`).join("")}
      <a class="entry-link" href="contact.html?type=recruit">エントリー</a>
    </nav>
  </div>` : ""}
</header>`;
  }

  /* パンくず：<nav id="breadcrumb" data-trail="カテゴリ|category.html;アクション"> */
  const bc = document.getElementById("breadcrumb");
  if (bc) {
    const items = [{ label: isStore ? "ストア" : "トップ", href: "index.html" }];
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
  if (footer) {
    footer.outerHTML = `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <h2>${COMPANY.store.toUpperCase()}</h2>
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
  if (btn && bar) {
    btn.addEventListener("click", () => {
      const open = bar.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "閉じる" : "メニュー";
    });
  }
})();
