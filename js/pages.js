/* =========================================================
   各ページの描画（body の data-page で切り替え）
   ========================================================= */

/* ---------- 部品 ---------- */
function capsule(g, size = "", { index = 0, describe = false, sizes = "", priority = false } = {}) {
  const description = g.art?.[index];
  let art = "";
  if (description) {
    const name = index === 0 ? "cover" : `scene-${String(index).padStart(2, "0")}`;
    const path = `assets/games/${g.id}/${name}`;
    const small = `${path}-480.webp`;
    const source = sizes
      ? `src="${path}.webp" srcset="${small} 480w, ${path}.webp 1600w" sizes="${sizes}" width="1600" height="900"`
      : `src="${small}" width="480" height="270"`;
    const loading = priority ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
    art = `<img class="capsule-art" ${source} ${loading} decoding="async" alt="${describe ? esc(description) : ""}">`;
  }
  return `<div class="capsule ${size}${art ? " has-art" : ""}" style="--c1:${g.colors[0]};--c2:${g.colors[1]}" data-icon="${g.icon}" ${describe ? "" : 'aria-hidden="true"'}>${art}<span class="capsule-title">${esc(g.title)}</span></div>`;
}

function priceBlock(g, big = false) {
  const s = currentSale(g);
  if (s) {
    return `<span class="price-block${big ? " big" : ""}" aria-label="${s.pct}%オフ、通常${yen(g.price)}がセール価格${yen(salePrice(g))}">
      <span class="disc-pct">-${s.pct}%</span>
      <span class="disc-prices"><s>${yen(g.price)}</s><b>${yen(salePrice(g))}</b></span></span>`;
  }
  return `<span class="price-block${big ? " big" : ""}"><span class="price-plain">${isFree(g) ? "基本プレイ無料" : yen(g.price)}</span></span>`;
}

function badges(g) {
  const s = currentSale(g);
  let b = "";
  if (!isReleased(g)) b += `<span class="badge badge-soon">${fmtShort(g.release)} 発売予定</span> `;
  else if (isNew(g)) b += `<span class="badge badge-new">NEW</span> `;
  if (isFree(g)) b += `<span class="badge badge-free">無料</span> `;
  if (s) b += s.daily ? `<span class="badge badge-daily">本日限定</span>` : `<span class="badge badge-sale">セール中</span>`;
  return b;
}

function hoursToMidnight() {
  const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0);
  const m = Math.ceil((end - now) / 60000);
  return `${Math.floor(m / 60)}時間${m % 60}分`;
}

function saleLeft(g) {
  const s = currentSale(g);
  if (!s) return "";
  if (s.daily) return `本日限定・あと${hoursToMidnight()}`;
  const d = daysLeft(s.ends);
  return d <= 0 ? "本日まで！" : `${fmtShort(s.ends)}まで・あと${d}日`;
}

function gcard(g, opt = {}) {
  return `
<a class="gcard" href="game.html?id=${g.id}">
  ${capsule(g)}
  <div class="gcard-body">
    <h3>${esc(g.title)}</h3>
    <div class="gcard-meta">${esc(g.genre)} ／ ${isReleased(g) ? "発売日" : "発売予定日"} ${fmtDate(g.release)}</div>
    <div>${badges(g)}</div>
    ${opt.countdown && onSale(g) ? `<div class="countdown">⏱ ${saleLeft(g)}</div>` : ""}
    ${opt.reason ? `<div class="pick-reason">💡 ${esc(opt.reason)}</div>` : ""}
    <div class="gcard-foot">${priceBlock(g)}</div>
  </div>
</a>`;
}

function row(g) {
  return `
<li><a class="row" href="game.html?id=${g.id}" data-id="${g.id}">
  ${capsule(g, "sm")}
  <div>
    <h3>${esc(g.title)}</h3>
    <div class="row-meta">${esc(g.genre)} ／ ${isReleased(g) ? "" : "発売予定 "}${fmtDate(g.release)}</div>
    <div>${g.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
  </div>
  <div class="row-price">${priceBlock(g)}</div>
</a></li>`;
}

function newsItem(n) {
  return `<li><time datetime="${n.date}">${n.date.replace(/-/g, ".")}</time><span class="badge ${n.category === "セール" ? "badge-sale" : n.category === "新作" ? "badge-new" : "tag"}">${esc(n.category)}</span><span>${esc(n.title)}</span></li>`;
}

/* 【未定】の部分を黄色の目印にして表示 */
function ph(s) { return esc(s).replace(/【[^】]*】/g, m => `<span class="placeholder">${m}</span>`); }
function leftLabel(dateStr) { const n = daysLeft(dateStr); return n === 0 ? "本日締切" : `あと${n}日`; }

/* 説明会・イベントの1行 */
const SEM_STATUS = { open: ["受付中", "st-open"], full: ["満席", "st-full"], today: ["本日開催", "st-today"], ended: ["終了", "st-ended"] };
function seminarRow(s) {
  const st = seminarStatus(s);
  const [label, cls] = SEM_STATUS[st];
  const [, m, d] = s.date.split("-");
  const left = daysLeft(s.date);
  const act = st === "open"
    ? `<a class="btn btn-primary btn-sm" href="contact.html?type=seminar&amp;seminar=${s.id}">予約する<span class="sr-only">：${esc(s.title)}</span></a>`
    : `<span class="muted">${st === "full" ? "満席のため<br>受付を終了しました" : st === "today" ? "本日開催<br>（受付終了）" : "終了しました"}</span>`;
  return `<li class="event${st === "ended" ? " is-ended" : ""}">
    <div class="event-date" aria-hidden="true"><span>${Number(m)}月</span><b>${Number(d)}</b><span>（${weekday(s.date)}）</span></div>
    <div class="event-body">
      <p class="event-meta"><span class="badge ${cls}">${label}</span> <span class="tag">${esc(s.type)}</span><span class="tag">${esc(s.format)}</span>${st === "open" && left <= 7 ? `<span class="badge badge-soon">あと${left}日</span>` : ""}</p>
      <h3><span class="sr-only">${fmtDate(s.date)}（${weekday(s.date)}）</span>${esc(s.title)}</h3>
      <p>${esc(s.desc)}</p>
      <p class="event-info">🕑 ${s.time}　📍 ${ph(s.place)}　👥 定員${s.seats}名</p>
    </div>
    <div class="event-act">${act}</div>
  </li>`;
}

/* インターンシップのコースカード */
function internPeriod(c) {
  const a = `${fmtDate(c.start)}（${weekday(c.start)}）`;
  return c.start === c.end ? a : `${a}〜${fmtShort(c.end)}（${weekday(c.end)}）`;
}
function internCard(c) {
  const st = internStatus(c);
  const label = { open: "受付中", closed: "受付終了", done: "終了" }[st];
  return `<article class="intern" id="${c.id}" aria-labelledby="h-${c.id}">
    <div class="intern-head"><span class="intern-icon" aria-hidden="true">${c.icon}</span>
      <div><h3 id="h-${c.id}">${esc(c.course)}</h3>
      <p class="event-meta"><span class="badge ${st === "open" ? "st-open" : "st-ended"}">${label}</span> <span class="tag">${c.days}</span><span class="tag">定員${c.seats}名</span></p></div></div>
    <p>${esc(c.desc)}</p>
    <table class="data compact"><tbody>
      <tr><th scope="row">日程</th><td>${internPeriod(c)}<br>${c.time}</td></tr>
      <tr><th scope="row">場所</th><td>${ph(c.place)}</td></tr>
      <tr><th scope="row">応募締切</th><td>${fmtDate(c.deadline)}（${weekday(c.deadline)}）${st === "open" ? ` <strong class="left">${leftLabel(c.deadline)}</strong>` : ""}</td></tr>
      <tr><th scope="row">対象</th><td>${esc(c.need)}</td></tr>
    </tbody></table>
    <h4>このコースで学べること</h4>
    <ul>${c.learn.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    ${st === "open" ? `<a class="btn btn-primary" href="apply.html?course=${c.id}">このコースに応募する</a>` : `<p class="muted">受付は終了しました。</p>`}
  </article>`;
}

/* カテゴリタイルの淡い背景色（ライトテーマ用） */
const GENRE_COLORS = [["#fde3e0", "#fff7f6"], ["#ece3fb", "#faf7ff"], ["#ddf3e6", "#f6fcf8"], ["#dde9f8", "#f6f9fe"],
  ["#f6efd2", "#fefcf3"], ["#d9f1f1", "#f5fbfb"], ["#fbe6d4", "#fffaf5"], ["#d8ecf9", "#f5fafe"], ["#f8e0ee", "#fff7fb"]];

function catTile(gn, i) {
  const n = GAMES.filter(g => g.genre === gn.name).length;
  const [c1, c2] = GENRE_COLORS[i % GENRE_COLORS.length];
  return `<a class="cat-tile" href="category.html?g=${encodeURIComponent(gn.name)}" style="--c1:${c1};--c2:${c2}">
    <span class="cat-icon" aria-hidden="true">${gn.icon}</span><strong>${esc(gn.name)}</strong><span>${esc(gn.desc)}（${n}本）</span></a>`;
}

function demoAlert(msg) { alert(msg + "\n\n（実習用デモサイトのため、実際の購入は行われません）"); }

/* おすすめ理由（ゲームの特徴から自動で作る） */
function reasonFor(g) {
  if (g.score >= 4.6) return `ユーザー評価 ★${g.score.toFixed(1)} の高評価作`;
  if (isNew(g)) return "発売されたばかりの新作";
  if (onSale(g)) return `いまなら${currentSale(g).pct}%OFFでお得`;
  if (g.popular >= 80) return "多くの人に遊ばれている人気作";
  return `${g.genre}が好きな人におすすめ`;
}

/* 本日のおすすめブロック（トップ・本日のおすすめページで共用） */
function dailyBlock(d) {
  const g = d.deal;
  return `
<div class="daily">
  <a class="daily-main" href="game.html?id=${g.id}">
    ${capsule(g)}
    <div class="daily-main-body">
      <div><span class="badge badge-daily">本日限定セール</span> <span class="tag">${esc(g.genre)}</span></div>
      <h3>${esc(g.title)}</h3>
      <p>${esc(g.summary)}</p>
      <div class="daily-foot"><span class="countdown">⏱ ${saleLeft(g) || "本日限定"}</span>${priceBlock(g, true)}</div>
    </div>
  </a>
  <div class="daily-side">
    ${d.picks.map(p => `
    <a class="daily-pick" href="game.html?id=${p.id}">
      ${capsule(p, "sm")}
      <div>
        <h3>${esc(p.title)}</h3>
        <div class="pick-reason">💡 ${esc(reasonFor(p))}</div>
        ${priceBlock(p)}
      </div>
    </a>`).join("")}
  </div>
</div>`;
}

/* タブ付きリスト＋右側プレビュー */
function tabList(rootId, tabs) {
  const root = document.getElementById(rootId);
  root.innerHTML = `
    <div class="tabs" role="tablist">${tabs.map((t, i) => `<button role="tab" type="button" aria-selected="${i === 0}" data-i="${i}">${t.label}</button>`).join("")}</div>
    <div class="tablist-wrap"><ul class="rowlist" role="tabpanel"></ul><div class="preview" aria-hidden="true"></div></div>`;
  const list = root.querySelector(".rowlist");
  const prev = root.querySelector(".preview");
  const showPrev = g => {
    root.querySelectorAll(".row").forEach(r => r.classList.toggle("active", r.dataset.id === g.id));
    prev.innerHTML = `<h3>${esc(g.title)}</h3><div>${g.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      ${capsule(g)}<p>${esc(g.summary)}</p><p><b>${isReleased(g) ? "発売日" : "発売予定日"}：</b>${fmtDate(g.release)}</p>`;
  };
  const show = i => {
    root.querySelectorAll("[role=tab]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.i == i)));
    const items = tabs[i].items();
    list.innerHTML = items.map(row).join("") || `<li class="empty">該当するゲームはありません。</li>`;
    list.querySelectorAll(".row").forEach(r => {
      const g = GAMES.find(x => x.id === r.dataset.id);
      r.addEventListener("mouseenter", () => showPrev(g));
      r.addEventListener("focus", () => showPrev(g));
    });
    if (items[0]) showPrev(items[0]);
  };
  root.querySelectorAll("[role=tab]").forEach(b => b.addEventListener("click", () => show(+b.dataset.i)));
  show(0);
}

const byNew = (a, b) => b.release.localeCompare(a.release);
const bySoon = (a, b) => a.release.localeCompare(b.release);
const byPopular = (a, b) => b.popular - a.popular;
const byPct = (a, b) => currentSale(b).pct - currentSale(a).pct;

/* =========================================================
   ページごとの処理
   ========================================================= */
const PAGES = {
  portal() {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    document.querySelectorAll(".gate").forEach(gate => {
      gate.addEventListener("pointermove", event => {
        const rect = gate.getBoundingClientRect();
        gate.style.setProperty("--x", (event.clientX - rect.left) + "px");
        gate.style.setProperty("--y", (event.clientY - rect.top) + "px");
      });
    });
  },

  /* ---------- ストアトップ ---------- */
  home() {
    /* おすすめカルーセル（自動では切り替えない＝注意をそらさない） */
    const feats = GAMES.filter(g => g.featured);
    const box = document.getElementById("featured");
    let cur = 0;
    const reason = g => !isReleased(g) ? `${fmtDate(g.release)} 発売予定・予約受付中`
      : onSale(g) ? `期間限定 ${currentSale(g).pct}%OFF ／ ${saleLeft(g)}`
      : isNew(g) ? "新作・好評発売中" : `人気タイトル（評価 ★${g.score}）`;
    const draw = () => {
      const g = feats[cur];
      box.querySelector(".feat-slide").innerHTML = `
        <a href="game.html?id=${g.id}" tabindex="-1" aria-label="${esc(g.title)}の詳細">${capsule(g, "", { sizes: "(max-width: 780px) calc(100vw - 32px), 700px", priority: true })}</a>
        <div class="feat-info">
          <h3><a href="game.html?id=${g.id}">${esc(g.title)}</a></h3>
          <div>${g.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          <p>${esc(g.summary)}</p>
          <div class="reason">${reason(g)}</div>
          <div class="bottom"><span>${badges(g)}</span>${priceBlock(g)}</div>
        </div>`;
      box.querySelectorAll(".car-dots button").forEach((d, i) => d.setAttribute("aria-current", String(i === cur)));
      box.querySelector(".car-status").textContent = `おすすめ ${cur + 1} / ${feats.length}：${g.title}`;
    };
    box.querySelector(".car-dots").innerHTML = feats.map((g, i) => `<button type="button" aria-label="${i + 1}件目：${esc(g.title)}"></button>`).join("");
    box.querySelectorAll(".car-dots button").forEach((d, i) => d.addEventListener("click", () => { cur = i; draw(); }));
    box.querySelector(".car-prev").addEventListener("click", () => { cur = (cur - 1 + feats.length) % feats.length; draw(); });
    box.querySelector(".car-next").addEventListener("click", () => { cur = (cur + 1) % feats.length; draw(); });
    draw();

    /* 本日のおすすめ */
    const d = dailyPicks();
    document.getElementById("daily-date").textContent = `${fmtDate(d.date)}`;
    document.getElementById("daily").innerHTML = dailyBlock(d);
    const tick = () => document.getElementById("daily-next").textContent = `次の入れ替えまで あと${hoursToMidnight()}`;
    tick(); setInterval(tick, 60000);

    /* 期間限定セール（本日限定の1本は除いて割引率順に4本） */
    const sales = GAMES.filter(onSale).sort(byPct);
    document.getElementById("sale-spot").innerHTML = sales.filter(g => !currentSale(g).daily).slice(0, 4).map(g => gcard(g, { countdown: true })).join("");
    document.getElementById("sale-count").textContent = `セール対象 ${sales.length}本を見る`;

    tabList("tab-home", [
      { label: "新作", items: () => GAMES.filter(isReleased).sort(byNew).slice(0, 8) },
      { label: "人気", items: () => GAMES.filter(g => isReleased(g)).sort(byPopular).slice(0, 8) },
      { label: "発売予定", items: () => GAMES.filter(g => !isReleased(g)).sort(bySoon).slice(0, 8) },
      { label: "無料", items: () => GAMES.filter(g => isFree(g) && isReleased(g)) }
    ]);

    document.getElementById("cat-tiles").innerHTML = GENRES.map(catTile).join("");
    document.getElementById("top-news").innerHTML = NEWS.slice(0, 4).map(newsItem).join("");
  },

  /* ---------- 本日のおすすめ ---------- */
  daily() {
    const today = todayStr();
    const d = dailyPicks(today);
    document.getElementById("daily-date").textContent = fmtDate(today);
    document.getElementById("daily").innerHTML = dailyBlock(d);
    const tick = () => document.getElementById("daily-next").textContent = `次の入れ替えまで あと${hoursToMidnight()}（毎日0時に更新）`;
    tick(); setInterval(tick, 60000);

    /* 過去6日分のおすすめ（日付から同じ方法で再計算） */
    let html = "";
    for (let i = 1; i <= 6; i++) {
      const date = addDays(today, -i);
      const p = dailyPicks(date);
      html += `<h3 class="h-line mt-16">${fmtDate(date)}${i === 1 ? "（昨日）" : ""}</h3>
        <p class="muted" style="margin:0 0 6px;font-size:.85rem">本日限定セール：${esc(p.deal.title)}（${p.dealPct}%OFF・終了しました）</p>
        <ul class="rowlist">${[p.deal, ...p.picks].map(row).join("")}</ul>`;
    }
    document.getElementById("history").innerHTML = html;
  },

  /* ---------- 新作・発売予定 ---------- */
  new() {
    const fresh = GAMES.filter(isNew).sort(byNew);
    document.getElementById("new-grid").innerHTML = fresh.map(g => gcard(g)).join("")
      || `<p class="empty">直近60日以内に発売されたゲームはありません。</p>`;

    const soon = GAMES.filter(g => !isReleased(g)).sort(bySoon);
    const months = {};
    soon.forEach(g => { const m = g.release.slice(0, 7); (months[m] = months[m] || []).push(g); });
    document.getElementById("calendar").innerHTML = Object.keys(months).map(m => {
      const [y, mo] = m.split("-");
      return `<h3 class="h-line mt-16">${y}年${Number(mo)}月</h3><ul class="rowlist">${months[m].map(row).join("")}</ul>`;
    }).join("") || `<p class="empty">現在、発売予定のゲームはありません。</p>`;

    document.getElementById("recent").innerHTML = GAMES.filter(g => isReleased(g) && !isNew(g)).sort(byNew).slice(0, 6).map(row).join("");
  },

  /* ---------- 限定セール ---------- */
  sale() {
    const all = GAMES.filter(onSale);
    const max = Math.max(0, ...all.map(g => currentSale(g).pct));
    document.getElementById("max-pct").textContent = `最大${max}%OFF`;
    const daily = all.find(g => currentSale(g).daily);
    document.getElementById("daily-deal").innerHTML = daily
      ? `<a class="row" href="game.html?id=${daily.id}">${capsule(daily, "sm")}<div><h3>本日限定：${esc(daily.title)}</h3><div class="row-meta">⏱ ${saleLeft(daily)}</div></div><div class="row-price">${priceBlock(daily)}</div></a>` : "";

    const tabs = document.querySelectorAll("#sale-sort button");
    const minSel = document.getElementById("sale-min");
    let mode = "pct";
    const render = () => {
      const min = +minSel.value;
      const list = all.filter(g => currentSale(g).pct >= min).sort(
        mode === "pct" ? byPct :
        mode === "ends" ? (a, b) => currentSale(a).ends.localeCompare(currentSale(b).ends) :
        (a, b) => salePrice(a) - salePrice(b));
      tabs.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
      document.getElementById("sale-count").textContent = `${list.length}本のゲームがセール中です`;
      document.getElementById("sale-grid").innerHTML = list.map(g => gcard(g, { countdown: true })).join("")
        || `<p class="empty">条件に合うセール中のゲームはありません。</p>`;
    };
    tabs.forEach(b => b.addEventListener("click", () => { mode = b.dataset.mode; render(); }));
    minSel.addEventListener("change", render);
    render();

    const ending = all.filter(g => !currentSale(g).daily && daysLeft(currentSale(g).ends) <= 7)
      .sort((a, b) => currentSale(a).ends.localeCompare(currentSale(b).ends));
    document.getElementById("ending").innerHTML = ending.map(row).join("") || `<li class="empty">まもなく終了するセールはありません。</li>`;
  },

  /* ---------- カテゴリ ---------- */
  category() {
    const gName = new URLSearchParams(location.search).get("g");
    const info = gName && GENRES.find(x => x.name === gName);
    const top = document.getElementById("cat-index");
    const one = document.getElementById("cat-one");

    if (!info) {
      one.hidden = true;
      document.getElementById("cat-tiles").innerHTML = GENRES.map(catTile).join("");
      const tags = [...new Set(GAMES.flatMap(g => g.tags))].sort((a, b) => a.localeCompare(b, "ja"));
      document.getElementById("tag-cloud").innerHTML = tags.map(t => `<a class="tag" href="games.html?tag=${encodeURIComponent(t)}">${esc(t)}</a>`).join("");
      return;
    }

    top.hidden = true;
    document.title = `${info.name}｜カテゴリ｜${COMPANY.store}`;
    document.getElementById("cat-h1").textContent = `${info.icon} ${info.name}`;
    document.getElementById("cat-desc").textContent = info.desc;
    const last = document.querySelector(".breadcrumb li:last-child");
    if (last) last.outerHTML = `<li><a href="category.html">カテゴリ</a></li><li aria-current="page">${esc(info.name)}</li>`;

    const games = GAMES.filter(g => g.genre === info.name);
    const tabs = document.querySelectorAll("#cat-sort button");
    let mode = "popular";
    const render = () => {
      const list = [...games].sort(mode === "popular" ? byPopular : mode === "new" ? byNew : (a, b) => salePrice(a) - salePrice(b));
      tabs.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
      document.getElementById("cat-count").textContent = `${list.length}本のゲーム`;
      document.getElementById("cat-grid").innerHTML = list.map(g => gcard(g)).join("");
    };
    tabs.forEach(b => b.addEventListener("click", () => { mode = b.dataset.mode; render(); }));
    render();
    document.getElementById("other-cats").innerHTML = GENRES.filter(x => x.name !== info.name)
      .map(x => `<a class="tag" href="category.html?g=${encodeURIComponent(x.name)}">${x.icon} ${esc(x.name)}</a>`).join("");
  },

  /* ---------- すべてのゲーム（検索） ---------- */
  games() {
    const p = new URLSearchParams(location.search);
    const el = id => document.getElementById(id);
    const q = el("f-q"), genre = el("f-genre"), status = el("f-status"), price = el("f-price"), saleOnly = el("f-sale"), sort = el("f-sort");
    GENRES.forEach(gn => genre.insertAdjacentHTML("beforeend", `<option>${esc(gn.name)}</option>`));
    q.value = p.get("q") || "";
    if (p.get("genre")) genre.value = p.get("genre");
    if (p.get("sale")) saleOnly.checked = true;
    let tag = p.get("tag") || "";

    const render = () => {
      const kw = q.value.trim().toLowerCase();
      const max = price.value;
      let list = GAMES.filter(g =>
        (!kw || (g.title + g.genre + g.developer + g.tags.join("")).toLowerCase().includes(kw)) &&
        (!genre.value || g.genre === genre.value) &&
        (!tag || g.tags.includes(tag)) &&
        (!status.value || (status.value === "out") === isReleased(g)) &&
        (max === "" || (max === "free" ? isFree(g) : salePrice(g) <= +max)) &&
        (!saleOnly.checked || onSale(g)));
      const s = sort.value;
      list.sort(s === "new" ? byNew : s === "popular" ? byPopular :
        s === "price-asc" ? (a, b) => salePrice(a) - salePrice(b) :
        s === "price-desc" ? (a, b) => salePrice(b) - salePrice(a) : (a, b) => a.title.localeCompare(b.title, "ja"));
      el("tag-chip").innerHTML = tag ? `タグ：<span class="tag">${esc(tag)}</span> <button type="button" class="btn btn-secondary" style="padding:2px 10px;font-size:.8rem" id="tag-x">タグを解除</button>` : "";
      if (tag) el("tag-x").onclick = () => { tag = ""; render(); };
      el("count").textContent = `${list.length}件のゲームが見つかりました（全${GAMES.length}件）`;
      el("result").innerHTML = list.map(row).join("")
        || `<li class="empty">条件に合うゲームが見つかりませんでした。キーワードを変えるか、「条件をクリア」を押してください。</li>`;
    };
    [q, genre, status, price, saleOnly, sort].forEach(x => x.addEventListener("input", render));
    el("f-reset").addEventListener("click", () => { q.value = ""; genre.value = ""; status.value = ""; price.value = ""; saleOnly.checked = false; sort.value = "popular"; tag = ""; render(); });
    render();
  },

  /* ---------- ゲーム詳細 ---------- */
  game() {
    const id = new URLSearchParams(location.search).get("id");
    const g = GAMES.find(x => x.id === id);
    const box = document.getElementById("game-detail");
    if (!g) { box.innerHTML = `<p class="empty">ゲームが見つかりませんでした。<a href="games.html">すべてのゲームへ</a></p>`; return; }

    const out = isReleased(g);
    const s = currentSale(g);
    const spec = specOf(g);
    document.title = `${g.title}｜${COMPANY.store}`;
    const bc = document.querySelector(".breadcrumb ol");
    if (bc) bc.innerHTML = `<li><a href="store.html">ストア</a></li><li><a href="category.html">カテゴリ</a></li>
      <li><a href="category.html?g=${encodeURIComponent(g.genre)}">${esc(g.genre)}</a></li><li aria-current="page">${esc(g.title)}</li>`;

    const art = g.art || [];
    const mainArt = index => capsule(g, "", { index, describe: true, sizes: "(max-width: 860px) calc(100vw - 58px), 670px", priority: true });
    const thumbs = art.length > 1 ? `<div class="thumbs" role="group" aria-label="表示する画像を選択">
      ${art.map((description, index) => `<button type="button" aria-pressed="${index === 0}" aria-label="${esc(description)}を表示" data-index="${index}">${capsule(g, "sm", { index })}</button>`).join("")}
    </div>` : "";
    const scoreTxt = out ? (g.score ? `★ ${g.score.toFixed(1)} / 5.0` : "評価はまだありません") : "発売前";
    const verb = !out ? "予約" : isFree(g) ? "プレイ" : "購入";
    const btnTxt = !out ? "予約する" : isFree(g) ? "無料でプレイ" : "カートに入れる";
    const note = s ? `<div class="ends">⏱ ${s.daily ? "本日のおすすめ・本日限定セール" : "期間限定セール"}：${saleLeft(g)}</div>`
      : !out ? `<div class="ends">${fmtDate(g.release)} 発売予定。予約すると発売日0時からプレイできます。</div>`
      : isFree(g) ? `<div class="ends">基本プレイ無料。ゲーム内で追加アイテムを購入できます。</div>` : "";

    box.innerHTML = `
<h1 class="game-title">${esc(g.title)}</h1>
<div class="detail-top">
  <div class="media-main">
    <div id="main-shot">${mainArt(0)}</div>
    ${thumbs}
    ${art.length ? '<p class="art-caption">コンセプトアート</p>' : ""}
  </div>
  <div class="side-info">
    <p>${esc(g.summary)}</p>
    <dl class="kv">
      <dt>ユーザー評価</dt><dd class="score">${scoreTxt}</dd>
      <dt>${out ? "発売日" : "発売予定日"}</dt><dd>${fmtDate(g.release)}</dd>
      <dt>開発元</dt><dd>${esc(g.developer)}</dd>
      <dt>ジャンル</dt><dd><a href="category.html?g=${encodeURIComponent(g.genre)}">${esc(g.genre)}</a></dd>
      <dt>年齢区分</dt><dd>${esc(g.rating)}</dd>
    </dl>
    <div>${g.tags.map(t => `<a class="tag" href="games.html?tag=${encodeURIComponent(t)}">${esc(t)}</a>`).join("")}</div>
  </div>
</div>

<div class="buy-bar">
  <h2>${esc(g.title)} を${verb}する</h2>
  ${note}
  <div class="buy-action">${s ? priceBlock(g, true) : `<span class="price-plain">${isFree(g) ? "無料" : yen(g.price)}</span>`}
    <button class="btn-buy" id="buy-btn">${btnTxt}</button></div>
</div>

<div class="two-col">
  <div>
    <h2 class="h-line">このゲームについて</h2>
    <p>${esc(g.summary)}</p>
    <h2 class="h-line mt-16">動作環境（必要スペック）</h2>
    <table class="spec-table">
      <tr><th>OS</th><td>${esc(spec.os)}</td></tr>
      <tr><th>プロセッサー</th><td>${esc(spec.cpu)}</td></tr>
      <tr><th>メモリ</th><td>${esc(spec.memory)}</td></tr>
      <tr><th>グラフィック</th><td>${esc(spec.gpu)}</td></tr>
      <tr><th>ストレージ</th><td>${esc(spec.storage)} の空き容量</td></tr>
    </table>
  </div>
  <aside>
    <h2 class="h-line">購入について</h2>
    <p class="muted" style="font-size:.88rem">返金条件や支払い方法は<a href="support.html#faq-purchase">サポート・よくある質問</a>をご覧ください。</p>
    <h2 class="h-line mt-16">同じカテゴリのゲーム</h2>
    <ul class="rowlist" id="related"></ul>
  </aside>
</div>`;

    box.querySelectorAll(".thumbs button").forEach(b => b.addEventListener("click", () => {
      box.querySelectorAll(".thumbs button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      document.getElementById("main-shot").innerHTML = mainArt(Number(b.dataset.index));
    }));
    document.getElementById("buy-btn").addEventListener("click", () =>
      demoAlert(`「${g.title}」を${!out ? "予約" : isFree(g) ? "ライブラリに追加" : "カートに追加"}しました。\n価格：${yen(salePrice(g))}`));
    const rel = GAMES.filter(x => x.genre === g.genre && x.id !== g.id).sort(byPopular).slice(0, 3);
    document.getElementById("related").innerHTML = rel.map(x =>
      `<li><a class="row" href="game.html?id=${x.id}" style="grid-template-columns:110px 1fr">${capsule(x, "sm")}<div><h3 style="font-size:.88rem">${esc(x.title)}</h3>${priceBlock(x)}</div></a></li>`
    ).join("") || `<li class="muted">ほかのゲームはまだありません。</li>`;
  },

  /* ---------- ニュース ---------- */
  news() {
    const tabs = document.querySelectorAll("#news-tabs button");
    const list = document.getElementById("news-list");
    const show = cat => {
      tabs.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
      list.innerHTML = NEWS.filter(n => !cat || n.category === cat).map(newsItem).join("");
    };
    tabs.forEach(b => b.addEventListener("click", () => show(b.dataset.cat)));
    const category = new URLSearchParams(location.search).get("cat");
    show([...tabs].some(tab => tab.dataset.cat === category) ? category : "");
  },

  /* ---------- サポート（FAQ 絞り込み） ---------- */
  support() {
    const input = document.getElementById("faq-q");
    const items = document.querySelectorAll(".faq details");
    const msg = document.getElementById("faq-none");
    input.addEventListener("input", () => {
      const kw = input.value.trim();
      let hit = 0;
      items.forEach(d => {
        const ok = !kw || d.textContent.includes(kw);
        d.hidden = !ok; d.open = !!kw && ok;
        if (ok) hit++;
      });
      document.querySelectorAll(".faq").forEach(sec => { sec.hidden = ![...sec.querySelectorAll("details")].some(d => !d.hidden); });
      msg.hidden = hit > 0;
    });
    document.getElementById("hours").textContent = COMPANY.supportHours;
  },

  /* ---------- 会社概要 ---------- */
  company() {
    const rows = [
      ["会社名", `${COMPANY.name}（${COMPANY.nameEn}）`], ["代表者", COMPANY.ceo], ["設立", COMPANY.founded],
      ["資本金", COMPANY.capital], ["売上高（年商）", COMPANY.sales], ["従業員数", COMPANY.employees],
      ["事業内容", `PCゲーム配信プラットフォーム「${COMPANY.store}」の運営、ゲームの宣伝・プロモーション、ストアサイトの運営管理`],
      ["所在地", COMPANY.address]
    ];
    document.getElementById("profile").innerHTML = rows.map(([k, v]) =>
      `<tr><th scope="row">${k}</th><td>${v.includes("【") ? `<span class="placeholder">${esc(v)}</span>` : esc(v)}</td></tr>`).join("");
    document.getElementById("addr").textContent = COMPANY.address;
    document.getElementById("station").textContent = COMPANY.station;
    document.getElementById("stat-games").textContent = GAMES.length;
  },

  /* ---------- 社員インタビュー（タブ切り替え） ---------- */
  interview() {
    const tabs = document.querySelectorAll("#iv-tabs button");
    const show = id => {
      tabs.forEach(b => b.setAttribute("aria-selected", String(b.dataset.id === id)));
      document.querySelectorAll(".iv").forEach(s => s.hidden = s.id !== id);
    };
    tabs.forEach(b => b.addEventListener("click", () => { show(b.dataset.id); history.replaceState(null, "", "#" + b.dataset.id); }));
    show(location.hash.slice(1) && document.getElementById(location.hash.slice(1)) ? location.hash.slice(1) : tabs[0].dataset.id);
  },

  /* ---------- 採用FAQ ---------- */
  recruitfaq() {},

  /* ---------- 採用トップ：インターン・説明会のお知らせ ---------- */
  recruit() {
    const next = SEMINARS.filter(s => seminarStatus(s) !== "ended").slice(0, 3);
    document.getElementById("recruit-events").innerHTML =
      next.map(seminarRow).join("") || `<li class="muted">現在予定されているイベントはありません。</li>`;
    const open = INTERNSHIPS.filter(c => internStatus(c) === "open");
    const box = document.getElementById("recruit-intern");
    box.innerHTML = open.length
      ? `<p><strong>冬季インターンシップ 参加者募集中</strong>（12月21日〜開催）</p>
         <ul>${open.map(c => `<li><a href="internship.html#${c.id}">${esc(c.course)}</a>（${c.days}・締切 ${fmtShort(c.deadline)}）</li>`).join("")}</ul>
         <a class="btn btn-primary" href="internship.html">インターンシップの詳細</a>`
      : `<p>冬季インターンシップの受付は終了しました。</p><a class="btn btn-secondary" href="internship.html">開催内容を見る</a>`;
  },

  /* ---------- インターンシップ ---------- */
  internship() {
    document.getElementById("intern-courses").innerHTML = INTERNSHIPS.map(internCard).join("");
    document.getElementById("intern-schedule").innerHTML = INTERN_SCHEDULE.map(d =>
      `<li><strong>${d.title}</strong>　<span class="muted">${d.day}</span><br>${esc(d.text)}</li>`).join("");
    const open = INTERNSHIPS.filter(c => internStatus(c) === "open");
    document.getElementById("intern-status").innerHTML = open.length
      ? `<strong>参加者募集中</strong>　応募締切　${[...new Set(open.map(c => c.days + "コース " + fmtShort(c.deadline)))].join("　／　")}`
      : `<strong>冬季インターンシップの受付は終了しました。</strong>次回の募集は<a href="news.html">ニュース</a>でお知らせします。`;
  },

  /* ---------- 会社説明会・イベント ---------- */
  seminar() {
    const tabs = document.querySelectorAll("#sem-tabs button");
    const list = document.getElementById("sem-list");
    const count = document.getElementById("sem-count");
    const upcoming = SEMINARS.filter(s => seminarStatus(s) !== "ended");
    const show = fmt => {
      tabs.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.fmt === fmt)));
      const rows = upcoming.filter(s => !fmt || s.format === fmt);
      const open = rows.filter(s => seminarStatus(s) === "open").length;
      count.textContent = `${rows.length}件（うち予約受付中 ${open}件）`;
      list.innerHTML = rows.map(seminarRow).join("") || `<li class="muted">該当するイベントはありません。</li>`;
    };
    tabs.forEach(b => b.addEventListener("click", () => show(b.dataset.fmt)));
    show("");
    const past = SEMINARS.filter(s => seminarStatus(s) === "ended").reverse();
    document.getElementById("sem-past-n").textContent = past.length;
    document.getElementById("sem-past").innerHTML = past.map(seminarRow).join("");
    document.getElementById("sem-past-wrap").hidden = !past.length;
  },

  /* ---------- お問い合わせ・エントリー ---------- */
  apply() {
    PAGES.contact();
  },

  contact() {
    const form = document.getElementById("contact-form");
    const p = new URLSearchParams(location.search);
    const el = form.elements;
    if (pageName === "contact" && p.get("type") === "intern") {
      location.replace("apply.html" + location.search);
      return;
    }

    /* 予約できる説明会・応募できるコースだけを選択肢にする */
    if (el.seminar) SEMINARS.filter(s => seminarStatus(s) === "open").forEach(s =>
      el.seminar.add(new Option(`${fmtShort(s.date)}（${weekday(s.date)}）${s.time}　${s.title}`, s.id)));
    INTERNSHIPS.filter(c => internStatus(c) === "open").forEach(c =>
      el.course.add(new Option(c.course, c.id)));

    if (pageName !== "apply" && p.get("type")) el.type.value = p.get("type");
    if (el.job && p.get("job")) el.job.value = p.get("job");
    if (el.seminar && p.get("seminar")) el.seminar.value = p.get("seminar");
    if (p.get("course")) el.course.value = p.get("course");

    /* 種類に応じて、必要な入力欄だけを表示する */
    const WRAPS = { recruit: ["job-wrap"], intern: ["course-wrap", "student-wrap"], seminar: ["seminar-wrap", "student-wrap"] };
    const OPTIONAL_MSG = ["intern", "seminar"];
    const sync = () => {
      const t = el.type.value;
      const show = WRAPS[t] || [];
      ["job-wrap", "course-wrap", "seminar-wrap", "student-wrap"].forEach(id => {
        const box = document.getElementById(id);
        if (!box) return;
        box.hidden = !show.includes(id);
        box.querySelectorAll("[data-req]").forEach(x => { x.required = !box.hidden; });
      });
      const optional = OPTIONAL_MSG.includes(t);
      el.message.required = !optional;
      const mark = document.getElementById("message-req");
      mark.textContent = optional ? "任意" : "必須";
      mark.classList.toggle("opt", optional);
      el.message.placeholder = t === "intern" ? "志望動機や、インターンで挑戦したいことがあればご記入ください。"
        : t === "seminar" ? "事前に聞きたいことがあればご記入ください。"
        : "購入したゲーム名、症状などをできるだけ具体的にご記入ください。";
    };
    if (pageName === "apply") {
      const summary = document.getElementById("course-summary");
      function describeCourse() {
        const course = INTERNSHIPS.find(c => c.id === el.course.value);
        summary.textContent = course
          ? [course.days, internPeriod(course), course.time, course.place].join("　")
          : "参加するコースを選んでください。";
      }
      el.course.addEventListener("change", describeCourse);
      describeCourse();
    }
    el.type.addEventListener("change", () => {
      if (el.type.value === "intern") {
        el.type.value = "";
        location.href = "apply.html";
      }
      else sync();
    });
    sync();

    const DONE = {
      intern: "インターンシップへのご応募ありがとうございます。書類選考の結果は、応募締切から3日以内にメールでお知らせします。",
      seminar: "ご予約を受け付けました。開催日の前日までに、参加方法（オンラインの場合はURL）をメールでお送りします。",
      recruit: "エントリーありがとうございます。今後の選考のご案内をメールでお送りします。"
    };
    form.addEventListener("input", e => {
      const field = e.target;
      if (field.getAttribute("aria-invalid") === "true" && field.value.trim() && field.checkValidity()) {
        field.removeAttribute("aria-invalid");
        const error = document.getElementById(field.id + "-err");
        if (error) error.hidden = true;
      }
    });
    form.addEventListener("submit", e => {
      e.preventDefault();
      let first = null;
      form.querySelectorAll("[required]").forEach(el => {
        const err = document.getElementById(el.id + "-err");
        const bad = !el.value.trim() || (el.type === "email" && !el.checkValidity());
        el.setAttribute("aria-invalid", String(bad));
        if (err) {
          err.hidden = !bad;
          if (bad) el.setAttribute("aria-errormessage", err.id);
        }
        if (bad && !first) first = el;
      });
      if (first) { first.focus(); return; }
      form.hidden = true;
      const msg = DONE[form.elements.type.value];
      document.getElementById("done-title").textContent = { intern: "応募が完了しました", seminar: "予約が完了しました", recruit: "エントリーが完了しました" }[form.elements.type.value] || "送信が完了しました";
      if (msg) document.getElementById("done-msg").textContent = msg;
      const done = document.getElementById("done");
      done.hidden = false; done.focus();
    });
  }
};

document.addEventListener("error", event => {
  const art = event.target;
  if (art instanceof HTMLImageElement && art.classList.contains("capsule-art")) {
    art.parentElement.classList.remove("has-art");
    art.remove();
  }
}, true);

const pageName = document.body.dataset.page;
if (PAGES[pageName]) PAGES[pageName]();
