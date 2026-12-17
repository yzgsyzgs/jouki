/* =========================================================
   サイト全体で使うデータ（ここを書き換えると全ページに反映）
   ※ ゲームタイトル・ニュース・セール・社員はすべて実習用の架空データ
   ========================================================= */

const COMPANY = {
  name: "ジョウキ株式会社",
  nameEn: "JOUKI Inc.",
  store: "ジョウキストア",
  ceo: "代表取締役社長　澤井 北斗",
  founded: "【未定】",
  capital: "600万円",
  sales: "12億円",
  employees: "70名",
  address: "神奈川県平塚市",
  station: "JR東海道線「平塚駅」",
  tel: "【未定】",
  supportHours: "平日 10:00〜18:00（土日祝・年末年始を除く）"
};

/* ジャンル（カテゴリ）：表示順・アイコン・説明 */
const GENRES = [
  { name: "アクション",       icon: "⚡", desc: "反射神経とテクニックで勝負" },
  { name: "RPG",              icon: "⚔️", desc: "物語と成長を楽しむ冒険" },
  { name: "アドベンチャー",   icon: "🧭", desc: "探索と謎解きの旅" },
  { name: "シューティング",   icon: "🎯", desc: "狙って撃つ爽快感" },
  { name: "格闘",             icon: "🥋", desc: "1対1の真剣勝負" },
  { name: "ホラー",           icon: "🕯️", desc: "恐怖と緊張を味わう" },
  { name: "サバイバル",       icon: "🏕️", desc: "集めて、つくって、生き延びる" },
  { name: "シミュレーション", icon: "🏗️", desc: "つくる・育てる・経営する" },
  { name: "ストラテジー",     icon: "♟️", desc: "戦略で勝利をつかむ" },
  { name: "スポーツ",         icon: "⚽", desc: "チームで、ひとりで、競い合う" },
  { name: "レース",           icon: "🏁", desc: "スピードの頂点を目指す" },
  { name: "パズル",           icon: "🧩", desc: "ひらめきで解き明かす" },
  { name: "カード・ボード",   icon: "🃏", desc: "デッキ構築から将棋まで" },
  { name: "リズム",           icon: "🎵", desc: "音楽に乗って遊ぶ" },
  { name: "ノベル",           icon: "📖", desc: "読んで味わう物語" }
];

/* 必要スペックの目安（ゲームの spec に low / mid / high を指定） */
const SPECS = {
  low:  { cpu: "Core i3 以上", memory: "4GB",  gpu: "内蔵GPU可" },
  mid:  { cpu: "Core i5 以上", memory: "8GB",  gpu: "GeForce GTX 1060 以上" },
  high: { cpu: "Core i7 以上", memory: "16GB", gpu: "GeForce RTX 2060 以上" }
};

/*
  price   : 0 なら「無料」
  release : "YYYY-MM-DD"。今日より後なら自動で「発売予定」
  sale    : { pct: 割引率, ends: 終了日 }。終了日を過ぎると自動で通常価格
  colors  : カプセル画像（ゲームの看板）のグラデーション2色 ／ icon：透かしアイコン
  art     : コンセプト画像の説明（cover.webp、scene-01.webp、scene-02.webp の順）
  featured: トップの「おすすめ」カルーセルに表示
  score   : ユーザー評価（5点満点、0＝評価なし） ／ popular：人気度
  spec    : low / mid / high ／ size：容量 ／ mac：macOS 対応
*/
const GAMES = [
  /* ---- アクション ---- */
  { id: "sky-rail", title: "SKY RAIL 2088", genre: "アクション", tags: ["ハイスピード", "SF", "シューティング"], price: 2200, release: "2027-01-22",
    developer: "Studio Vector", rating: "12才以上", colors: ["#0f2027", "#2c7a8c"], icon: "🚄", score: 0, popular: 80, spec: "mid", size: "18GB",
    summary: "空中レールを高速で滑走しながら敵を撃ち落とすハイスピードアクション。",
    art: ["未来都市の上空に延びる軌道を滑走するライダー"] },
  { id: "storm-breaker", title: "STORM BREAKER", genre: "アクション", tags: ["ハクスラ", "協力プレイ", "ボス戦"], price: 3980, release: "2027-03-19",
    developer: "ブラックフォージ", rating: "15才以上", colors: ["#1a1a2e", "#4a4e9a"], icon: "🌩️", score: 0, popular: 82, spec: "high", size: "50GB",
    summary: "嵐の中に浮かぶ要塞に挑む、最大4人協力プレイのハックアンドスラッシュ。",
    art: ["紫の稲妻が走る空に浮かぶ要塞と、向かっていく四人"] },
  { id: "ninja-run", title: "ニンジャ・ラン", genre: "アクション", tags: ["2Dアクション", "高難易度", "ランゲーム"], price: 1280, release: "2026-11-12",
    developer: "IRON FIST Lab", rating: "全年齢", colors: ["#101010", "#3a5a8a"], icon: "🥷", score: 4.4, popular: 74, spec: "low", size: "2GB", mac: true,
    summary: "屋根から屋根へ駆け抜ける高速2Dアクション。ワンミスで最初からの緊張感がクセになる。",
    art: ["月明かりの下で瓦屋根から瓦屋根へ跳ぶ忍者"] },

  /* ---- RPG ---- */
  { id: "haijin", title: "灰燼の騎士団", genre: "RPG", tags: ["ダークファンタジー", "ターン制", "ストーリー重視"], price: 5280, release: "2026-05-21",
    developer: "ブラックフォージ", rating: "15才以上", colors: ["#2a0b0b", "#8a2a1f"], icon: "⚔️", sale: { pct: 25, ends: "2026-12-17" }, featured: true,
    score: 4.6, popular: 87, spec: "high", size: "40GB",
    summary: "滅びかけた王国を舞台に、残された騎士たちの戦いを描くターン制RPG。選択によって物語の結末が変わる。",
    art: ["崩れた城門で灰にかすむ王都を見つめる騎士たち","たき火のそばの木の卓で、地図を囲んで話し合う騎士たち","火の粉が舞う石の通路を、たいまつを手に進む騎士たち"] },
  { id: "dungeon-bento", title: "ダンジョン弁当", genre: "RPG", tags: ["ローグライト", "料理", "コミカル"], price: 1980, release: "2026-10-23",
    developer: "まんぷく堂", rating: "全年齢", colors: ["#5b3a1a", "#c0782c"], icon: "🍱", score: 4.3, popular: 78, spec: "low", size: "3GB",
    summary: "ダンジョンで集めた食材で弁当をつくり、仲間を強化して深層を目指すローグライトRPG。",
    art: ["地下迷宮のたき火のそばに並ぶ弁当箱と食材"] },
  { id: "kotonoha", title: "ことのは旅団", genre: "RPG", tags: ["JRPG", "ほのぼの", "長編"], price: 4400, release: "2026-12-25",
    developer: "ひだまりノベルズ", rating: "全年齢", colors: ["#3a6a8a", "#e8c070"], icon: "🗺️", featured: true, score: 0, popular: 81, spec: "mid", size: "22GB", mac: true,
    summary: "言葉を集めて魔法にする、旅と出会いのJRPG。クリアまで約40時間の大ボリューム。",
    art: ["金色の草原を歩く旅団のまわりに舞う光る葉","川にかかる石橋の上で、光る葉を集める旅人たち","村の広場で、光る葉が輪を作り魔法が広がる"] },

  /* ---- アドベンチャー ---- */
  { id: "kiri-no-mori", title: "霧の森とちいさな灯", genre: "アドベンチャー", tags: ["手描き", "雰囲気", "探索"], price: 1980, release: "2027-02-14",
    developer: "ルミナ工房", rating: "全年齢", colors: ["#2c3e2d", "#7a9d6a"], icon: "🏮", score: 0, popular: 65, spec: "low", size: "4GB", mac: true,
    summary: "ランタンひとつを頼りに霧の森を進む、手描き風グラフィックのアドベンチャー。",
    art: ["深い霧の森の小道を、ランタンを手に進む旅人"] },
  { id: "far-signal", title: "FAR SIGNAL", genre: "アドベンチャー", tags: ["SF", "ミステリー", "一人称"], price: 2480, release: "2026-10-03",
    developer: "Echo Field", rating: "12才以上", colors: ["#0d1b2a", "#2a6f97"], icon: "📡", sale: { pct: 20, ends: "2026-12-31" },
    score: 4.4, popular: 73, spec: "mid", size: "10GB",
    summary: "辺境の観測基地に届いた謎の信号。その発信源を一人称視点で探るSFミステリー。",
    art: ["荒野の観測基地で天を向く大型アンテナと、空に伸びる青い光"] },
  { id: "umibe-no-tegami", title: "海辺の手紙", genre: "アドベンチャー", tags: ["感動", "探索", "短編"], price: 1200, release: "2026-04-17",
    developer: "ルミナ工房", rating: "全年齢", colors: ["#2a5a7a", "#e8d0a0"], icon: "✉️", score: 4.6, popular: 61, spec: "low", size: "3GB", mac: true,
    summary: "砂浜に流れ着く手紙を手がかりに、小さな島の思い出をたどる短編アドベンチャー。",
    art: ["小島を望む砂浜に、浅い波が一通の手紙を運ぶ"] },

  /* ---- シューティング ---- */
  { id: "star-lancer", title: "STAR LANCER", genre: "シューティング", tags: ["弾幕", "縦スクロール", "レトロ"], price: 1480, release: "2026-03-27",
    developer: "Studio Vector", rating: "全年齢", colors: ["#0a0a2a", "#5a2a8a"], icon: "🚀", sale: { pct: 40, ends: "2026-12-10" },
    score: 4.3, popular: 71, spec: "low", size: "1GB",
    summary: "画面を埋め尽くす弾幕をかいくぐる縦スクロールシューティング。懐かしくて新しい。",
    art: ["紫の星空で幾何学模様の弾幕をくぐり抜ける宇宙船"] },
  { id: "neo-tokyo-break", title: "ネオ・トーキョー・ブレイク", genre: "シューティング", tags: ["FPS", "サイバーパンク", "オンライン対戦"], price: 0, release: "2026-09-05",
    developer: "Studio Vector", rating: "15才以上", colors: ["#1a0a2a", "#e0307a"], icon: "🔫", score: 3.9, popular: 95, spec: "high", size: "35GB",
    summary: "近未来の東京を舞台にした5対5のチーム対戦FPS。基本プレイ無料。",
    art: ["近未来の東京の駅前通りで、両側に分かれた二つのチーム"] },
  { id: "arrow-of-dawn", title: "ARROW OF DAWN", genre: "シューティング", tags: ["TPS", "協力プレイ", "ファンタジー"], price: 3520, release: "2027-04-16",
    developer: "IRON FIST Lab", rating: "12才以上", colors: ["#3a2a0a", "#e8b04a"], icon: "🏹", score: 0, popular: 76, spec: "high", size: "45GB",
    summary: "弓と魔法で巨獣に挑む、三人称視点の協力型シューティング。",
    art: ["朝霧の谷で仲間と並び、巨獣を見上げる弓使い"] },

  /* ---- 格闘 ---- */
  { id: "kenbu", title: "拳舞 KENBU", genre: "格闘", tags: ["対戦格闘", "オンライン対戦", "eスポーツ"], price: 4800, release: "2026-07-10",
    developer: "IRON FIST Lab", rating: "12才以上", colors: ["#4a0f0f", "#d4542a"], icon: "🥋", featured: true, sale: { pct: 30, ends: "2027-01-07" },
    score: 4.5, popular: 89, spec: "mid", size: "30GB",
    summary: "24人の武術家が技を競う本格対戦格闘。初心者向けのかんたん操作モードも搭載。",
    art: ["赤い照明の下で向かい合う二人の武術家","木の床の道場で向かい合って稽古する二人の武術家","スポットライトを浴びる競技場で組み合う二人の武術家"] },
  { id: "poko-poko", title: "ポコポコ大乱闘", genre: "格闘", tags: ["パーティー", "4人対戦", "コミカル"], price: 1980, release: "2026-12-19",
    developer: "まんぷく堂", rating: "全年齢", colors: ["#6a3a9a", "#f0a04b"], icon: "🥊", score: 0, popular: 72, spec: "low", size: "4GB",
    summary: "ふわふわのキャラクターたちが場外を目指して押し合う、4人対戦パーティー格闘。",
    art: ["パステル色の浮島で押し合う四匹の丸い毛玉のキャラクター"] },

  /* ---- ホラー ---- */
  { id: "byoto-7", title: "廃病院 第七病棟", genre: "ホラー", tags: ["サイコホラー", "探索", "一人称"], price: 2480, release: "2026-10-30",
    developer: "夜鷹スタジオ", rating: "15才以上", colors: ["#0d0d0d", "#4a1f2b"], icon: "🕯️", sale: { pct: 30, ends: "2026-12-20" },
    score: 4.3, popular: 79, spec: "mid", size: "15GB",
    summary: "取り壊し寸前の病院に残された記録を調べる一人称ホラー。音に気をつけて進め。",
    art: ["懐中電灯が、古いカルテと空の病床が残る廃病院の廊下を照らす"] },
  { id: "noroi-no-ie", title: "ノロイノイエ", genre: "ホラー", tags: ["和風", "謎解き", "短編"], price: 1280, release: "2027-01-15",
    developer: "夜鷹スタジオ", rating: "12才以上", colors: ["#1a1410", "#5a3a2a"], icon: "🏚️", score: 0, popular: 63, spec: "low", size: "3GB",
    summary: "古い日本家屋に閉じ込められた主人公が、家に残る言い伝えを解き明かす和風ホラー。",
    art: ["古い日本家屋の畳の廊下で、半開きの障子から漏れる薄明かり"] },
  { id: "deep-static", title: "DEEP STATIC", genre: "ホラー", tags: ["SF", "サバイバルホラー", "宇宙"], price: 3300, release: "2026-04-08",
    developer: "Echo Field", rating: "15才以上", colors: ["#050a14", "#1f3a4a"], icon: "🛰️", score: 4.0, popular: 66, spec: "high", size: "28GB",
    summary: "通信が途絶えた宇宙ステーションで、限られた酸素と弾薬で生き残るサバイバルホラー。",
    art: ["静電ノイズの走る端末と、舷窓の外に浮かぶ青い惑星"] },

  /* ---- サバイバル ---- */
  { id: "last-island", title: "ラストアイランド", genre: "サバイバル", tags: ["無人島", "クラフト", "協力プレイ"], price: 2980, release: "2026-01-22",
    developer: "Tiny Star", rating: "12才以上", colors: ["#1f4a3a", "#c9b37a"], icon: "🏝️", sale: { pct: 50, ends: "2026-12-14" },
    score: 4.4, popular: 86, spec: "mid", size: "12GB",
    summary: "無人島に流れ着いた仲間と、資源を集めて拠点をつくり島からの脱出を目指す。最大4人協力。",
    art: ["緑豊かな島の入江で、漂着物を集めて木の小屋を建てる仲間たち"] },
  { id: "hyogen", title: "氷原の灯火", genre: "サバイバル", tags: ["極寒", "拠点づくり", "一人用"], price: 2640, release: "2026-11-21",
    developer: "グランドギア", rating: "全年齢", colors: ["#1c2e4a", "#9ec5e8"], icon: "❄️", score: 4.6, popular: 77, spec: "mid", size: "9GB",
    summary: "吹雪の中で火を絶やさず、村人たちと冬を越える拠点づくりサバイバル。",
    art: ["吹雪に包まれた集落で、一軒の家から漏れる暖炉の明かり"] },
  { id: "zombie-route", title: "ZOMBIE ROUTE 66", genre: "サバイバル", tags: ["ゾンビ", "ドライブ", "ローグライト"], price: 1980, release: "2027-03-05",
    developer: "ブラックフォージ", rating: "15才以上", colors: ["#2a2a14", "#7a6a1f"], icon: "🧟", score: 0, popular: 70, spec: "mid", size: "8GB",
    summary: "ゾンビだらけの大陸を車で横断する、毎回ルートが変わるローグライトサバイバル。",
    art: ["砂ぼこりが舞う一本道を走る車と、路肩に立つゾンビの影"] },

  /* ---- シミュレーション ---- */
  { id: "hoshifuru", title: "星降る港の工房", genre: "シミュレーション", tags: ["スローライフ", "クラフト", "かわいい"], price: 2980, release: "2026-09-18",
    developer: "ルミナ工房", rating: "全年齢", colors: ["#1e3c72", "#4a7bd0"], icon: "⚓", sale: { pct: 30, ends: "2026-12-17" }, featured: true,
    score: 4.6, popular: 88, spec: "low", size: "6GB",
    summary: "港町で小さな工房を営み、星のかけらから道具を作るスローライフ・シミュレーション。季節ごとに訪れる客の依頼をこなし、港町を少しずつにぎやかにしていこう。",
    art: ["流れ星が降る夜の港に、窓明かりをともす木造の工房","工房の作業台で、職人が光る星のかけらを磨く","朝の港の桟橋で、職人が客に真鍮の道具を手渡す"] },
  { id: "hakoniwa", title: "ハコニワ王国", genre: "シミュレーション", tags: ["建設", "箱庭", "サンドボックス"], price: 2640, release: "2025-08-08",
    developer: "グランドギア", rating: "全年齢", colors: ["#6b5416", "#c9a23b"], icon: "🏰", sale: { pct: 35, ends: "2027-01-07" },
    score: 4.5, popular: 90, spec: "low", size: "8GB",
    summary: "ブロックを積み上げて自分だけの王国をつくる箱庭建設シミュレーション。",
    art: ["積み木でできた城と畑、水路のある小さな王国"] },
  { id: "pocket-orbit", title: "Pocket Orbit", genre: "シミュレーション", tags: ["宇宙", "物理", "リラックス"], price: 1200, release: "2026-02-14",
    developer: "Tiny Star", rating: "全年齢", colors: ["#0b0f2b", "#4b3f9a"], icon: "🪐", score: 4.1, popular: 58, spec: "low", size: "1GB", mac: true,
    summary: "小さな惑星を軌道に乗せて、自分だけの太陽系をつくる物理シミュレーション。",
    art: ["小さな恒星を回る色とりどりの惑星と光の軌道"] },

  /* ---- ストラテジー ---- */
  { id: "iron-pioneer", title: "鋼鉄の開拓者", genre: "ストラテジー", tags: ["経営", "鉄道", "スチームパンク"], price: 4400, release: "2026-03-12",
    developer: "グランドギア", rating: "12才以上", colors: ["#2b2b2b", "#7a6650"], icon: "🚂", sale: { pct: 40, ends: "2027-01-07" }, featured: true,
    score: 4.7, popular: 85, spec: "mid", size: "12GB",
    summary: "蒸気機関の時代を舞台に、鉄道を敷き都市を発展させる経営ストラテジー。資源・物流・人口のバランスを取りながら大陸横断鉄道の完成を目指す。",
    art: ["山あいの峡谷に架かる鉄橋を渡る蒸気機関車","蒸気機関車のそばで木箱や資材を積み込む貨物駅","いくつもの町と川を結ぶ線路を、上空から見下ろした風景"] },
  { id: "tenbin", title: "王国の天秤", genre: "ストラテジー", tags: ["ターン制", "内政", "中世"], price: 2980, release: "2026-09-30",
    developer: "グランドギア", rating: "12才以上", colors: ["#2a2a1a", "#8a7a4a"], icon: "⚖️", score: 4.2, popular: 69, spec: "mid", size: "7GB",
    summary: "貴族・民衆・教会のバランスを取りながら王国を治める、ターン制の内政ストラテジー。",
    art: ["中世の議場で印章、麦穂、ろうそくに囲まれた青銅の天秤"] },

  /* ---- スポーツ ---- */
  { id: "strikers", title: "ストライカーズ・リーグ", genre: "スポーツ", tags: ["サッカー", "オンライン対戦", "監督"], price: 3980, release: "2026-08-20",
    developer: "Kickoff Works", rating: "全年齢", colors: ["#0f3d1e", "#2e8b57"], icon: "⚽", sale: { pct: 40, ends: "2027-01-07" },
    score: 4.2, popular: 84, spec: "mid", size: "25GB",
    summary: "選手として、監督として。2つの視点でクラブを頂点に導くサッカーゲーム。",
    art: ["ナイターのサッカー場で、監督が見守るなかシュートする選手"] },
  { id: "one-pitch", title: "ONE PITCH", genre: "スポーツ", tags: ["野球", "一球勝負", "カジュアル"], price: 980, release: "2026-11-14",
    developer: "Kickoff Works", rating: "全年齢", colors: ["#1b3a5c", "#c94f4f"], icon: "⚾", score: 4.1, popular: 62, spec: "low", size: "2GB", mac: true,
    summary: "ピッチャー対バッターの一球勝負だけを切り取った、手軽に遊べる野球ゲーム。",
    art: ["マウンドから放たれた白球を、本塁で打者が待ち受ける"] },
  { id: "snowline", title: "スノーライン", genre: "スポーツ", tags: ["スノーボード", "爽快", "トリック"], price: 2200, release: "2027-02-05",
    developer: "Wave Note", rating: "全年齢", colors: ["#3a6a9a", "#cfe3f2"], icon: "🏂", score: 0, popular: 67, spec: "mid", size: "10GB",
    summary: "雪山を自由に滑り、トリックを決めてスコアを競うスノーボードゲーム。",
    art: ["滑走中に雪の稜線から飛び、粉雪を巻き上げるスノーボーダー"] },

  /* ---- レース ---- */
  { id: "neon-drifters", title: "NEON DRIFTERS", genre: "レース", tags: ["オンライン対戦", "サイバーパンク", "スピード"], price: 3520, release: "2026-11-07",
    developer: "Studio Vector", rating: "全年齢", colors: ["#3a1c71", "#d76d77"], icon: "🏎️", featured: true, score: 4.4, popular: 92, spec: "high", size: "25GB",
    summary: "ネオンに彩られた未来都市を駆け抜けるアーケードレース。ドリフトでエネルギーをためて一気に加速。オンライン対戦は最大8人まで。",
    art: ["雨にぬれた高架道路を青いレーシングカーがドリフトする","雨上がりのトンネル出口を並んで駆け抜ける二台の車","ネオンが雨の路面に反射するコースで加速する青い車"] },
  { id: "chibikko-kart", title: "ちびっこカート", genre: "レース", tags: ["カート", "パーティー", "4人対戦"], price: 2640, release: "2026-06-12",
    developer: "まんぷく堂", rating: "全年齢", colors: ["#2a6a2a", "#f0d04a"], icon: "🛞", score: 4.2, popular: 75, spec: "low", size: "6GB",
    summary: "アイテムを使って逆転を狙う、家族や友達と遊べるカートレース。",
    art: ["おもちゃのような四台のカートが、カラフルなコーナーを曲がる"] },

  /* ---- パズル ---- */
  { id: "meikyu-library", title: "迷宮図書館", genre: "パズル", tags: ["謎解き", "脱出", "ミステリー"], price: 1480, release: "2026-06-25",
    developer: "しおり舎", rating: "全年齢", colors: ["#42275a", "#8e5a8a"], icon: "📚", sale: { pct: 50, ends: "2026-12-10" },
    score: 4.2, popular: 70, spec: "low", size: "2GB", mac: true,
    summary: "本棚が組み替わる不思議な図書館を、本の並びを手がかりに脱出するパズルゲーム。全60部屋。",
    art: ["組み替わる本棚の迷路で、光る本の列が隠し通路を指し示す"] },
  { id: "neko-toudai", title: "ネコと灯台", genre: "パズル", tags: ["かわいい", "短時間", "リラックス"], price: 780, release: "2026-11-28",
    developer: "しおり舎", rating: "全年齢", colors: ["#1d4e6b", "#e0904e"], icon: "🐈", score: 4.5, popular: 68, spec: "low", size: "500MB", mac: true,
    summary: "灯台の光を反射させてネコを家に帰してあげる、ひと休みにぴったりのパズル。",
    art: ["鏡に反射した灯台の光が、岩場を歩く茶トラ猫の道を照らす"] },

  /* ---- カード・ボード ---- */
  { id: "deck-tower", title: "デッキと魔法の塔", genre: "カード・ボード", tags: ["デッキ構築", "ローグライク", "ファンタジー"], price: 1650, release: "2026-05-15",
    developer: "しおり舎", rating: "全年齢", colors: ["#2a1a4a", "#8a5ac9"], icon: "🃏", sale: { pct: 35, ends: "2026-12-17" },
    score: 4.7, popular: 83, spec: "low", size: "1GB", mac: true,
    summary: "カードを集めてデッキを強化し、毎回形の変わる魔法の塔を登るデッキ構築ローグライク。",
    art: ["光るカードに囲まれて、空中で形を組み替える魔法の塔"] },
  { id: "shogi-ten", title: "将棋道場 天", genre: "カード・ボード", tags: ["将棋", "AI対戦", "初心者向け"], price: 1100, release: "2025-10-10",
    developer: "ことり盤", rating: "全年齢", colors: ["#5a4220", "#c99a5a"], icon: "☗", score: 4.4, popular: 57, spec: "low", size: "800MB", mac: true,
    summary: "初心者から有段者まで、10段階の強さのAIと対局できる将棋ソフト。解説付きの練習問題300問。",
    art: ["静かな木造の道場で、手が将棋盤に駒を置く"] },
  { id: "cafe-domino", title: "カフェ・ドミノ", genre: "カード・ボード", tags: ["ボードゲーム", "リラックス", "短時間"], price: 680, release: "2026-11-26",
    developer: "Tiny Star", rating: "全年齢", colors: ["#4a2f1f", "#d9a066"], icon: "☕", score: 4.2, popular: 55, spec: "low", size: "300MB", mac: true,
    summary: "カフェのテーブルでのんびり遊ぶ、1回5分のドミノゲーム。",
    art: ["午後の窓辺で、コーヒーの横に並ぶドミノ牌"] },

  /* ---- リズム ---- */
  { id: "rhythm-tides", title: "Rhythm of Tides", genre: "リズム", tags: ["音楽", "海", "爽快"], price: 1650, release: "2026-12-12",
    developer: "Wave Note", rating: "全年齢", colors: ["#134e5e", "#71b280"], icon: "🌊", featured: true, score: 0, popular: 75, spec: "low", size: "5GB",
    summary: "潮の満ち引きに合わせてリズムを刻む、海がテーマのリズムアクション。全40曲収録、難易度は4段階。",
    art: ["翡翠色の波が、ゆるやかな音の波形を描きながら立ち上がる","引き潮の浜で、波打ち際に沿って連なる光の粒","水中から見上げた水面に、光の波紋が広がる"] },
  { id: "beat-kitchen", title: "BEAT KITCHEN", genre: "リズム", tags: ["料理", "音楽", "パーティー"], price: 1980, release: "2027-01-29",
    developer: "Wave Note", rating: "全年齢", colors: ["#6a1a3a", "#f0884a"], icon: "🥁", score: 0, popular: 66, spec: "low", size: "4GB",
    summary: "リズムに合わせて切る・焼く・盛り付ける、料理×音楽のパーティーゲーム。",
    art: ["食材を切る台、フライパン、盛り付けた皿がリズムよく並ぶキッチン"] },

  /* ---- ノベル ---- */
  { id: "kotodama", title: "ことだま食堂", genre: "ノベル", tags: ["泣ける", "料理", "短編"], price: 980, release: "2025-12-19",
    developer: "ひだまりノベルズ", rating: "全年齢", colors: ["#8e4a1f", "#d39a4b"], icon: "🍙", sale: { pct: 60, ends: "2026-12-10" },
    score: 4.8, popular: 60, spec: "low", size: "3GB", mac: true,
    summary: "言葉にできない想いを料理で伝える、小さな食堂を舞台にしたビジュアルノベル。プレイ時間は約4時間。",
    art: ["雨の夜の小さな食堂で、店主が湯気の立つ料理を客に差し出す"] },
  { id: "houkago-radio", title: "放課後ラジオ", genre: "ノベル", tags: ["青春", "学園", "選択肢"], price: 1480, release: "2026-08-01",
    developer: "ひだまりノベルズ", rating: "全年齢", colors: ["#3a4a8a", "#f08a8a"], icon: "📻", score: 4.5, popular: 64, spec: "low", size: "4GB", mac: true,
    summary: "廃部寸前の放送部を立て直す、選択肢で結末が変わる青春ノベル。",
    art: ["夕暮れの放送室で、点灯したマイクを囲む生徒たち"] }
];

/* category: 新作 / セール / お知らせ / 採用 */
const NEWS = [
  { date: "2026-12-08", category: "採用", title: "冬季インターンシップ（12月下旬開始）の参加者を募集しています" },
  { date: "2026-12-03", category: "採用", title: "2028年卒業予定の方向け 会社説明会・社員座談会の日程を公開しました" },
  { date: "2026-12-01", category: "セール", title: "期間限定セール開催中。人気タイトルが最大60%OFF" },
  { date: "2026-12-01", category: "お知らせ", title: "毎日おすすめが変わる「本日のおすすめ」を開始しました" },
  { date: "2026-11-28", category: "新作", title: "「ネコと灯台」を配信開始しました" },
  { date: "2026-11-25", category: "新作", title: "「Rhythm of Tides」の発売日が12月12日に決定しました" },
  { date: "2026-11-21", category: "新作", title: "「氷原の灯火」を配信開始しました" },
  { date: "2026-11-20", category: "新作", title: "「SKY RAIL 2088」の予約受付を開始しました" },
  { date: "2026-11-07", category: "新作", title: "「NEON DRIFTERS」を配信開始しました" },
  { date: "2026-11-01", category: "採用", title: "2028年度 新卒採用エントリーの受付を開始しました" },
  { date: "2026-10-15", category: "お知らせ", title: "年末年始のサポート窓口休業のお知らせ" },
  { date: "2026-10-01", category: "お知らせ", title: "支払い方法にコンビニ払いを追加しました" }
];

/* ---------- 冬季インターンシップ（12月下旬開始） ----------
   deadline を過ぎると自動で「受付終了」になる */
const INTERNSHIPS = [
  { id: "engineer", course: "エンジニアコース", icon: "💻", days: "5日間",
    start: "2026-12-21", end: "2026-12-25", deadline: "2026-12-14", time: "10:00〜17:00",
    place: "平塚本社（対面）", seats: 6, job: "engineer",
    desc: "ストアの「検索」と「おすすめ」を題材に、3人1組のチームで小さな機能を企画・開発し、最終日に発表します。",
    learn: ["Webサービス開発の進め方（企画→設計→実装→テスト）", "現場エンジニアによるコードレビュー", "大量のゲームデータを扱う工夫"],
    need: "プログラミング経験は問いません（授業で少し触った程度でOK）" },
  { id: "promotion", course: "プロモーションコース", icon: "📣", days: "5日間",
    start: "2026-12-21", end: "2026-12-25", deadline: "2026-12-14", time: "10:00〜17:00",
    place: "平塚本社（対面）", seats: 6, job: "promotion",
    desc: "配信中のタイトルを1本選び、セール企画・ニュース記事・SNS投稿までを考えて、プロモーション担当者に提案します。",
    learn: ["セール・本日のおすすめの企画の立て方", "読まれるニュース記事の書き方", "数字（アクセス・売上）で効果を確かめる方法"],
    need: "ゲームが好きな方、文章を書くのが好きな方" },
  { id: "store", course: "ストア運営・サポート 1day仕事体験", icon: "🛒", days: "1日",
    start: "2026-12-23", end: "2026-12-23", deadline: "2026-12-18", time: "13:00〜17:00",
    place: "平塚本社（対面）", seats: 12, job: "store",
    desc: "配信タイトルの審査と、ユーザーからの問い合わせ対応を、実際に近い題材で体験します。",
    learn: ["ストアページの審査で見るポイント", "わかりやすい返信メールの書き方"],
    need: "特になし（1日だけ参加したい方におすすめ）" }
];

/* 5日間コースの共通スケジュール */
const INTERN_SCHEDULE = [
  { day: "12月21日（月）", title: "1日目：オリエンテーション", text: "会社とストアの仕組み、チーム分け、テーマ発表" },
  { day: "12月22日（火）", title: "2日目：調査・企画", text: "ユーザーの行動データやレビューを見て、課題を見つける" },
  { day: "12月23日（水）", title: "3日目：制作①", text: "社員メンターと一緒に、機能・企画をつくる" },
  { day: "12月24日（木）", title: "4日目：制作②・中間レビュー", text: "社員からのフィードバックをもとに改善" },
  { day: "12月25日（金）", title: "5日目：最終発表・懇親会", text: "代表・社員の前で発表、フィードバック、懇親会" }
];

/* ---------- 新卒向け 会社説明会・イベント ----------
   date が今日より前なら自動で「終了」、full:true は「満席」 */
const SEMINARS = [
  { id: "s01", date: "2026-11-20", time: "18:00〜19:00", type: "説明会", title: "オンライン会社説明会（第1回）",
    format: "オンライン", place: "Zoom", seats: 100, full: false,
    desc: "事業内容・職種・選考の流れを人事担当がご説明します。" },
  { id: "s02", date: "2026-12-05", time: "14:00〜16:00", type: "セミナー", title: "業界研究セミナー「ゲーム配信の仕事」",
    format: "オンライン", place: "Zoom", seats: 200, full: false,
    desc: "ゲームが遊ぶ人に届くまでの流れと、そこで働く人の仕事を紹介します。" },
  { id: "s03", date: "2026-12-12", time: "14:00〜15:30", type: "説明会", title: "オンライン会社説明会（第2回）",
    format: "オンライン", place: "Zoom（お申し込み後にURLをお送りします）", seats: 100, full: false,
    desc: "事業内容・職種・選考の流れのご説明と、質疑応答の時間があります。" },
  { id: "s04", date: "2026-12-17", time: "15:00〜17:00", type: "説明会", title: "本社見学つき会社説明会",
    format: "対面", place: "平塚本社（神奈川県平塚市）", seats: 20, full: true,
    desc: "オフィスを見学しながら、実際の働く様子をご覧いただけます。" },
  { id: "s05", date: "2027-01-16", time: "14:00〜15:30", type: "座談会", title: "社員座談会（エンジニア編）",
    format: "オンライン", place: "Zoom", seats: 40, full: false,
    desc: "入社1〜3年目のエンジニアに、仕事内容や入社の決め手を気軽に質問できます。" },
  { id: "s06", date: "2027-01-23", time: "14:00〜15:30", type: "座談会", title: "社員座談会（プロモーション・ストア運営編）",
    format: "オンライン", place: "Zoom", seats: 40, full: false,
    desc: "セールやおすすめ企画を担当する社員が、仕事のやりがいをお話しします。" },
  { id: "s07", date: "2027-02-06", time: "14:00〜15:30", type: "説明会", title: "オンライン会社説明会（第3回）",
    format: "オンライン", place: "Zoom", seats: 100, full: false,
    desc: "第1回・第2回と同じ内容です。参加できなかった方はこちらへどうぞ。" },
  { id: "s08", date: "2027-03-03", time: "13:00〜16:00", type: "説明会", title: "会社説明会＋選考案内（対面）",
    format: "対面", place: "平塚本社（神奈川県平塚市）", seats: 30, full: false,
    desc: "本選考の詳しいご案内と、希望者には当日そのまま書類提出も受け付けます。" }
];

/* ---------- 日付・価格ユーティリティ ---------- */
function toDateStr(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
/* ★ ユーザビリティテスト用：サイト上の「今日」を固定する
   テスト期間中は全員が同じ画面を見られるよう、日付を固定しています。
   実際の日付に戻すときは null にしてください（例：const FIXED_TODAY = null;） */
const FIXED_TODAY = "2026-12-10";
function todayStr() { return FIXED_TODAY || toDateStr(new Date()); }
function addDays(dateStr, n) { const d = new Date(dateStr + "T00:00:00"); d.setDate(d.getDate() + n); return toDateStr(d); }
/* on：判定する日付（省略時は今日）。filter(isReleased) のように使っても動くよう文字列以外は無視 */
function isReleased(g, on) { return g.release <= (typeof on === "string" ? on : todayStr()); }
function isFree(g) { return g.price === 0; }
function isNew(g) {   /* 発売から60日以内 */
  if (!isReleased(g)) return false;
  return (new Date(todayStr()) - new Date(g.release)) / 86400000 <= 60;
}
function daysLeft(dateStr) { return Math.round((new Date(dateStr) - new Date(todayStr())) / 86400000); }
function fmtDate(s) { const [y, m, d] = s.split("-"); return `${y}年${Number(m)}月${Number(d)}日`; }
function weekday(s) { return "日月火水木金土"[new Date(s + "T00:00:00").getDay()]; }
/* 説明会の状態：ended（終了）/ today（本日開催）/ full（満席）/ open（受付中） */
function seminarStatus(s, on = todayStr()) {
  if (s.date < on) return "ended";
  if (s.date === on) return "today";
  return s.full ? "full" : "open";
}
/* インターンの状態：open（受付中）/ closed（受付終了）/ done（終了） */
function internStatus(c, on = todayStr()) {
  if (c.end < on) return "done";
  return c.deadline < on ? "closed" : "open";
}
function fmtShort(s) { const [, m, d] = s.split("-"); return `${Number(m)}月${Number(d)}日`; }
function yen(n) { return n === 0 ? "無料" : "¥" + n.toLocaleString("ja-JP"); }
function genreInfo(name) { return GENRES.find(x => x.name === name) || { name, icon: "🎮", desc: "" }; }
function specOf(g) {
  return { os: "Windows 10/11" + (g.mac ? " / macOS 13 以上" : ""), ...SPECS[g.spec], storage: g.size };
}
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

/* =========================================================
   本日のおすすめ（毎日自動で入れ替わる）
   日付から決まる乱数で選ぶので、同じ日なら誰が見ても同じ内容になる
   ========================================================= */
function seededRandom(seed) {             /* 日付ごとに同じ並びを返す乱数 */
  return function () {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const _dailyCache = {};
function dailyPicks(dateStr = todayStr()) {
  if (_dailyCache[dateStr]) return _dailyCache[dateStr];
  const rand = seededRandom(Math.floor(new Date(dateStr + "T00:00:00").getTime() / 86400000));
  const pool = GAMES.filter(g => isReleased(g, dateStr) && !isFree(g))
    .map(g => ({ g, r: rand() })).sort((a, b) => a.r - b.r).map(x => x.g);
  const deal = pool[0];                                   /* 本日限定セールの対象 */
  const dealPct = [40, 50, 60, 70][Math.floor(rand() * 4)];
  const picks = [];                                       /* ジャンルが重ならないよう3本 */
  for (const g of pool.slice(1)) {
    if (picks.length === 3) break;
    if (g.genre !== deal.genre && !picks.some(p => p.genre === g.genre)) picks.push(g);
  }
  return (_dailyCache[dateStr] = { date: dateStr, deal, dealPct, picks });
}

/* 現在のセール情報（通常セール＋本日限定セール）を返す。なければ null */
function currentSale(g) {
  if (!isReleased(g) || isFree(g)) return null;
  const today = todayStr();
  let s = g.sale && g.sale.ends >= today ? { pct: g.sale.pct, ends: g.sale.ends, daily: false } : null;
  const d = dailyPicks(today);
  if (d.deal.id === g.id && (!s || d.dealPct > s.pct)) s = { pct: d.dealPct, ends: today, daily: true };
  return s;
}
function onSale(g) { return !!currentSale(g); }
function salePrice(g) {
  const s = currentSale(g);
  return s ? Math.round(g.price * (100 - s.pct) / 100 / 10) * 10 : g.price;
}
