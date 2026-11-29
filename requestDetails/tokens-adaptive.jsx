import React from "react";
import SidebarNav from "./sidebar-nav";
import { SummaryCard, Hl, NoData, PageLink, TagLink, RefList, PageToc, hasRow, markNeg } from "./page-parts";

/**
 * トークン/ファウンデーションレイヤー「レスポンシブデザイン」ページ(2026-11 ⑦本人レビューNo.014で「アダプティブ/レスポンシブデザイン」から改名。URLは変えていない)。
 *
 * このページの発見: Apple・Googleはどちらも「端末の種類ではなく、使える広さで見せ方を変える」が、
 * 変える対象を具体的に決めているのはGoogleで、ウィンドウサイズクラスごとにナビゲーションの部品
 * (タブバー → ナビゲーションレール)とペインの数(1ペイン → 2ペイン)を切り替える
 * 「カノニカルレイアウト」を3種類用意している。Appleは境界値を示さず、「機能は変えず、見える量と
 * ナビゲーションの形(タブバー → サイドバー)だけを変える」という原則を示す。W3Cは広さそのものではなく、
 * 狭くしても(320px)・向きを変えても情報と機能が失われないことを求め、NN groupはWebの
 * ブレークポイントの目安(500/1200/1400px)と、切り替えで起きる典型的な変化を示す。
 * 余白の値は「レイアウト・スペーシング」ページで扱う。切り替える幅の境界の比較図は、2026-11-29にレイアウト・スペーシングからこのページへ移した。
 *
 * Apple(HIG Layout・Tab bars・Split views)はHIGのページデータ(JSON)を直接取得して確認(2026-10)。
 * Google(Canonical layouts・Build adaptive navigation)はAndroid Developersの本文を直接確認(2026-10)。
 * m3.material.ioのAdaptive design・Canonical examplesのページはSPAのため本文は未確認。
 * W3C(1.4.10・1.3.4)・NN group(Breakpoints in Responsive Design)は本文を直接取得して確認(2026-10)。
 */

const SOURCES = [
  {
    key: "hig",
    name: "Apple",
    doc: "Human Interface Guidelines ― Layout(Adaptability・Size classes)/ Tab bars / Split views",
    color: "#C2542A",
    position: <>端末の種類や向きではなく<Hl>サイズクラス(compact/regular)</Hl>で見せ方を変える。<Hl>機能は変えない</Hl></>,
    size: "サイズクラスは横・縦それぞれcompact/regularの2つで、境界値は公開されていない。画面の大きさ・向き・ウィンドウのリサイズ・文字サイズ・地域の設定などの変化に対応する。",
    colorInfo: "広い画面では、タブバーをサイドバーに切り替え、隠していた機能を表に出してよい。iPadOSのスプリットビューは2〜3列で、compact(iPhoneの縦向きなど)では使わない。",
    stance: "回転・リサイズ・別の端末への切り替えのどれでも、慣れた体験のままにする。セーフエリア・マージン・レイアウトガイドを守り、最大と最小のレイアウトから確かめる。",
    exceptions: "向きを固定するアプリ(横向き専用のゲームなど)でも、ウィンドウや端末の大きさの違いには対応する。",
    accessibility: "知覚可能 ― 文字を大きくしたら横並びを縦に積み直し、切れや重なりを防ぐ(WCAG 1.4.10・1.4.4と同じ目的)。",
    useCases: [
      "サイズクラスで切り替え、端末の種類で分けない",
      "最大・最小のレイアウトと、最大の文字サイズで確かめる",
    ],
    searchHint: "",
    url: "https://developer.apple.com/design/human-interface-guidelines/layout#Adaptability",
    refs: [
      { label: "Layout ― Adaptability", url: "https://developer.apple.com/design/human-interface-guidelines/layout#Adaptability" },
      { label: "Layout ― Size classes", url: "https://developer.apple.com/design/human-interface-guidelines/layout#Size-classes" },
      { label: "Tab bars ― iPadOS(サイドバーへの切り替え)", url: "https://developer.apple.com/design/human-interface-guidelines/tab-bars#iPadOS" },
      { label: "Split views ― iPadOS", url: "https://developer.apple.com/design/human-interface-guidelines/split-views#iPadOS" },
    ],
    confirmedNote: "HIGのページデータを直接取得し、本文・見出しアンカーを確認済み(2026-10)。",
  },
  {
    key: "material",
    name: "Google",
    doc: "Material Design 3 ― Adaptive design / Canonical layouts(Android Developers)",
    color: "#2F7D6E",
    position: <>ウィンドウサイズクラスごとに、<Hl>ナビゲーションとペインの数を切り替える</Hl>。よく使う形は3つのカノニカルレイアウト(下の節)</>,
    size: "幅か高さがCompactならタブバー、それ以外はナビゲーションレール(Jetpack Composeの既定)。リスト・詳細は、Expanded幅で2ペイン、Medium・Compact幅で1ペイン。境界の幅(600・840・1200・1600dp)は上の比較図。",
    colorInfo: "広さが変わっても状態を保つ。狭くなったら詳細を残してリストを隠し、広くなったらリストも並べて、表示中の項目を選択中にする。",
    stance: "カノニカルレイアウトは、スマートフォンから折りたたみ端末・ChromeOSまで実績のある汎用の形。広い画面でレールにするのは、両手で持ったとき左右の端に手が届きやすいため。",
    exceptions:
      <NoData>記載なし</NoData>,
    accessibility: "―(専用の基準はない)。狭い幅で1ペインにすると、WCAG 1.4.10(リフロー)を満たしやすい。",
    useCases: [
      "Compactはタブバー、それより広ければレール",
      "広さが変わっても、選択中の項目や開いている詳細を失わない",
    ],
    searchHint: "",
    url: "https://m3.material.io/foundations/layout/canonical-examples/overview",
    refs: [
      { label: "Canonical layouts", url: "https://m3.material.io/foundations/layout/canonical-examples/overview" },
      { label: "Android: Canonical layouts", url: "https://developer.android.com/develop/ui/compose/layouts/adaptive/canonical-layouts#list-detail" },
      { label: "Android: Build adaptive navigation", url: "https://developer.android.com/develop/ui/compose/layouts/adaptive/build-adaptive-navigation" },
      { label: "M3: Adaptive design", url: "https://m3.material.io/foundations/layout/layout-overview/adaptive-design" },
    ],
    confirmedNote: "m3.material.ioはSPAのため本文を直接確認できていない。切り替えのルールと比率は、Android Developersのカノニカルレイアウト・アダプティブナビゲーションのページ本文で直接確認(2026-10)。",
  },
  {
    key: "wcag",
    name: "W3C",
    doc: "WCAG 1.4.10 Reflow / 1.3.4 Orientation",
    color: "#A3821F",
    position: <>切り替え方は定めず、<Hl>狭くしても・向きを変えても、情報と機能が失われないこと</Hl>を求める</>,
    size: "1.4.10(AA): 幅320px相当(1280pxを400%に拡大した幅)、横にスクロールする内容は高さ256px相当で、2方向のスクロールなしに表示できる。1.3.4(AA): 縦・横のどちらかに固定しない。",
    colorInfo: "見た目の切り替え方は自由。拡大して狭くなったら1列に組み替わり、横スクロールせずに読めればよい。",
    glossary: [
      { term: "1.4.10 Reflow・レベルAA", desc: "幅320px相当まで狭めても、2方向のスクロールなしで読めること。2次元の配置が要る部分は例外。" },
      { term: "1.3.4 Orientation・レベルAA", desc: "表示と操作を縦・横のどちらかに固定しないこと。特定の向きが欠かせない場合は例外。" },
    ],
    stance: "大きな文字で読む人には、行ごとの横スクロールが難しいため。端末を固定して使う人は、回転させられないため。",
    exceptions: "1.4.10: 2次元の配置が必要な部分(図・地図・動画・ゲーム・データ表など)。1.3.4: 特定の向きが欠かせないもの(小切手・ピアノのアプリ・VRなど)。",
    accessibility: "知覚可能 ― 1.4.10・1.3.4はどちらも「知覚可能」。",
    useCases: [
      "幅320pxで、横スクロールや機能の欠けがないか確かめる",
      "縦・横どちらの向きでも使えるようにする",
    ],
    searchHint: "mounted in a fixed orientation",
    url: "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html",
    refs: [
      { kind: "sc", level: "AA", label: "1.4.10 リフロー", url: "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html" },
      { kind: "sc", level: "AA", label: "1.3.4 向き(orientation)", url: "https://www.w3.org/WAI/WCAG22/Understanding/orientation.html" },
    ],
    confirmedNote: "2つのUnderstandingページの本文を直接取得して確認済み(2026-10)。ページ内検索の語は1.3.4のページのもの。",
  },
  {
    key: "nn",
    name: "Nielsen Norman Group",
    doc: "Breakpoints in Responsive Design",
    color: "#7A4F7E",
    position: <>Webで、<Hl>ブレークポイント(レイアウトを切り替える幅)を4段階の目安</Hl>で考える(適合基準ではない)</>,
    size: "標準はないとしたうえで、目安を500pxまで・500〜1200px・1200〜1400px・1400px以上(グリッドは4・8・12・12列)とする。実際は2〜3個で足りることが多い。",
    colorInfo: "典型的な変化は3つ。ナビゲーションをハンバーガーに畳む、列を畳む(右の列を本文に入れる)、1行に並ぶ要素を減らす。",
    stance: "値は、利用者の端末を分析して開発チームと決める。列を縦に積んだとき、主な行動ボタンが埋もれないか確かめる。",
    exceptions: "重要な操作が埋もれるなら、前の内容をアコーディオンに畳むなど、積み方の例外を作ってよい。",
    accessibility: "根拠となる原則 ― 適合区分ではなく、Webのレイアウト設計の実務の指針。",
    useCases: [
      "ブレークポイントは、利用者の端末の分析から決める",
      "縦に積んだとき、主な操作が埋もれないか確かめる",
    ],
    searchHint: "Four Common Breakpoints",
    url: "https://www.nngroup.com/articles/breakpoints-in-responsive-design/#toc-four-common-breakpoints-3",
    refs: [
      { label: "Breakpoints in Responsive Design", url: "https://www.nngroup.com/articles/breakpoints-in-responsive-design/#toc-four-common-breakpoints-3" },
    ],
    confirmedNote: "記事本文を直接取得して確認済み(2026-10)。",
  },
];
markNeg(SOURCES);

/* 画像エリア: 同じ内容が、画面の広さで組み替わる */
function Wire({ w, h, nav, cols, accent = "#3C5A73", label }) {
  const font = "'Jost', 'Noto Sans JP', sans-serif";
  const pad = 4;
  let x = pad, y = pad, cw = w - pad * 2, ch = h - pad * 2;
  const parts = [];
  if (nav === "bottom") { parts.push(<rect key="n" x={pad} y={h - pad - 10} width={w - pad * 2} height="10" rx="2" fill={accent} opacity="0.85" />); ch -= 12; }
  if (nav === "rail") { parts.push(<rect key="n" x={pad} y={pad} width="10" height={h - pad * 2} rx="2" fill={accent} opacity="0.85" />); x += 12; cw -= 12; }
  if (nav === "side") { parts.push(<rect key="n" x={pad} y={pad} width="26" height={h - pad * 2} rx="2" fill={accent} opacity="0.55" />); x += 28; cw -= 28; }
  if (nav === "hamburger") {
    parts.push(<rect key="n" x={pad} y={pad} width={w - pad * 2} height="9" rx="2" fill="#E1E3F0" />);
    [0, 1, 2].forEach((i) => parts.push(<line key={`h${i}`} x1={pad + 3} x2={pad + 10} y1={pad + 2.5 + i * 2} y2={pad + 2.5 + i * 2} stroke={accent} strokeWidth="1" />));
    y += 11; ch -= 11;
  }
  const gap = 3;
  const colW = (cw - gap * (cols.length - 1)) / cols.reduce((a, b) => a + b, 0);
  let cx = x;
  cols.forEach((c, i) => {
    const ww = colW * c;
    parts.push(<rect key={`c${i}`} x={cx} y={y} width={ww} height={ch} rx="2" fill={i === 0 ? "#D9E4F2" : "#EEF1FA"} stroke="#C9CEE3" strokeWidth="0.6" />);
    [0, 1, 2].forEach((r) => parts.push(<rect key={`l${i}${r}`} x={cx + 3} y={y + 4 + r * 7} width={Math.max(ww - 6, 2)} height="3" rx="1.5" fill="#B7BCDA" />));
    cx += ww + gap;
  });
  return (
    <svg viewBox={`0 0 ${w} ${h + 14}`} width={w} height={h + 14} role="img" aria-label={label}>
      <rect x="0.5" y="0.5" width={w - 1} height={h - 1} rx="5" fill="#FFFFFF" stroke="#9EA4C4" />
      {parts}
      <text x={w / 2} y={h + 11} fontSize="8.5" fill="#565D8A" textAnchor="middle" fontFamily={font}>{label}</text>
    </svg>
  );
}

function ReflowSwatch() {
  return (
    <div style={{ display: "flex", gap: 18, justifyContent: "center", alignItems: "flex-end", flexWrap: "wrap" }}>
      <Wire w={52} h={86} nav="bottom" cols={[1]} label="狭い" />
      <Wire w={104} h={76} nav="rail" cols={[1]} label="中くらい" />
      <Wire w={170} h={96} nav="rail" cols={[1, 1.6]} label="広い" />
    </div>
  );
}

/* 四系列比較図: 画面の広さが変わると、何が変わるか */
const ADAPT_ROWS = [
  {
    key: "hig", name: "Apple", color: "#C2542A",
    cells: [
      { wire: { nav: "bottom", cols: [1] }, text: "compact: タブバーで行き先を切り替え。スプリットビューは使わない" },
      { wire: { nav: "side", cols: [1] }, text: "regular: タブバーをサイドバーに切り替えられる。スプリットビュー2列" },
      { wire: { nav: "side", cols: [0.8, 1.4] }, text: "regular(さらに広い): スプリットビュー3列も可。機能は同じで、見える量が増える" },
    ],
  },
  {
    key: "material", name: "Google", color: "#2F7D6E",
    cells: [
      { wire: { nav: "bottom", cols: [1] }, text: "Compact: タブバー+1ペイン(リストか詳細の一方)" },
      { wire: { nav: "rail", cols: [1, 1] }, text: "Medium: M3の指針ではタブバー(横型の項目)かナビゲーションレール(Jetpack ComposeのNavigationSuiteScaffoldの既定ではレール)。補助ペインは1:1で並べる(リスト・詳細は一方のみ)" },
      { wire: { nav: "rail", cols: [1, 1.6] }, text: "Expanded: レール+2ペイン(リストと詳細を並べる)。補助ペインは7:3" },
    ],
  },
  {
    key: "wcag", name: "W3C", color: "#A3821F",
    cells: [
      { wire: { nav: "none", cols: [1] }, text: "幅320px相当でも、横スクロールなしで情報・機能を失わない(1.4.10)" },
      { wire: null, text: "広さごとの見せ方の規定なし。縦・横どちらの向きにも固定しない(1.3.4)" },
      { wire: null, text: "広さごとの見せ方の規定なし" },
    ],
  },
  {
    key: "nn", name: "NN group", color: "#7A4F7E",
    cells: [
      { wire: { nav: "hamburger", cols: [1] }, text: "XS 〜500px(4列): 左のナビゲーションをハンバーガーに畳み、1列に" },
      { wire: { nav: "hamburger", cols: [1, 1] }, text: "S 500〜1200px(8列): 1行に並ぶ要素を減らす。地図などはボタンの奥へ" },
      { wire: { nav: "side", cols: [1, 1, 1] }, text: "M・L 1200px〜(12列): 左のナビゲーションを常に表示、右の列も並べる" },
    ],
  },
];
markNeg(ADAPT_ROWS);
const WIDTHS = [
  { label: "狭い", sub: "スマートフォン縦", w: 46, h: 74 },
  { label: "中くらい", sub: "タブレット縦・折りたたみ", w: 86, h: 64 },
  { label: "広い", sub: "タブレット横・デスクトップ", w: 128, h: 72 },
];

function AdaptiveChart() {
  return (
    <div style={styles.adScroll}>
      <div style={styles.adGrid}>
        <div style={styles.adHead} />
        {WIDTHS.map((w) => (<div key={w.label} style={styles.adHead}><strong>{w.label}</strong><span style={styles.adHeadSub}>{w.sub}</span></div>))}
        {ADAPT_ROWS.map((r) => (
          <React.Fragment key={r.key}>
            <div style={{ ...styles.adName, color: r.color }}>{r.name}</div>
            {r.cells.map((c, i) => (
              <div key={i} style={styles.adCell}>
                {c.wire ? <Wire w={WIDTHS[i].w} h={WIDTHS[i].h} nav={c.wire.nav} cols={c.wire.cols} accent={r.color} label="" /> : <div style={styles.adNone}>―</div>}
                <div style={styles.adText}>{c.text}</div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

/* 変えてよいもの・変えてはいけないもの */
const CHANGE_OK = [
  { t: "ナビゲーションの形", d: "下のバー → 横のレール・サイドバー(Apple・Google)、左のメニュー → ハンバーガー(NN group)", who: "Apple・Google・NN group" },
  { t: "ペイン・列の数", d: "1ペイン → 2ペイン(Google)、スプリットビュー2〜3列(Apple)、3列 → 1列(NN group)", who: "Apple・Google・NN group" },
  { t: "画面に見せる量", d: "広い画面では、オーバーフローメニューに入れていた機能を表に出す。1行に並ぶ要素の数を増やす", who: "Apple・NN group" },
  { t: "補助的な内容の置き場所", d: "補助ペインは、狭い画面では下に置くかボトムシートに。地図などはボタンの奥へ", who: "Google・NN group" },
];
const CHANGE_NG = [
  { t: "使える機能", d: "広さによって機能そのものを変えない(見える量だけを変える)", who: "Apple" },
  { t: "今の状態", d: "選択中の項目・開いている詳細を、広さが変わっても保つ", who: "Google" },
  { t: "情報と機能(拡大・狭い幅)", d: "320px相当でも、情報と機能を失わない", who: "W3C" },
  { t: "重要な情報・操作の見つけやすさ", d: "列を積み直しても、主な行動ボタンや必要な情報が埋もれない", who: "NN group" },
  { t: "プラットフォームらしさ", d: "リサイズしても、その端末で見慣れたレイアウトのままにする", who: "Apple" },
];

function ChangeRules() {
  const col = (title, items, color, mark) => (
    <div style={styles.crCol}>
      <div style={{ ...styles.crTitle, color }}>{mark} {title}</div>
      {items.map((x) => (
        <div key={x.t} style={styles.crItem}>
          <div style={styles.crItemTitle}>{x.t}<span style={styles.crWho}>{x.who}</span></div>
          <div style={styles.crItemText}>{x.d}</div>
        </div>
      ))}
    </div>
  );
  return (
    <div style={styles.crGrid}>
      {col("変えてよいもの(広さに合わせて組み替える)", CHANGE_OK, "#2E6B3A", "◯")}
      {col("変えてはいけないもの(どの広さでも保つ)", CHANGE_NG, "#A33A2E", "✕")}
    </div>
  );
}

/* Googleのカノニカルレイアウトと、Appleの対応する考え方 */
const CANONICAL = [
  {
    name: "リスト・詳細", en: "List-detail",
    narrow: { nav: "bottom", cols: [1] }, wide: { nav: "rail", cols: [1, 1.6] },
    rule: "Expandedで2ペインを並べ、Medium・Compactではリストか詳細の一方だけ。狭い画面で詳細を開いたら、戻るでリストに戻す",
    use: "メッセージ・連絡先・メディアの閲覧など",
    apple: "スプリットビュー(サイドバー → 一覧 → 詳細の2〜3列)が近い。各ペインで選択中の項目を強調し続ける",
  },
  {
    name: "フィード", en: "Feed",
    narrow: { nav: "bottom", cols: [1] }, wide: { nav: "rail", cols: [1, 1, 1] },
    rule: "同じ種類の内容をグリッドに並べ、画面の広さに合わせて1列から複数列に増やす。大きく表示した要素で注意を引く",
    use: "ニュース・SNS",
    apple: "専用の型はなし。サイズクラスに応じて列の数を変える",
  },
  {
    name: "補助ペイン", en: "Supporting pane",
    narrow: { nav: "bottom", cols: [1] }, wide: { nav: "rail", cols: [2.33, 1] },
    rule: "主の内容に約2/3、補助に残りを割り当てる(Expandedは7:3、Mediumは1:1)。Compactでは補助を下に置くかボトムシートに",
    use: "文書+コメント、動画+関連動画、編集ツール+パレット",
    apple: "スプリットビューで補助的な機能を並べる例(KeynoteのナビゲーターやインスペクターをmacOSのペインに置く)が近い",
  },
];

function CanonicalLayouts() {
  return (
    <div style={styles.canGrid}>
      {CANONICAL.map((c) => (
        <div key={c.name} style={styles.canCard}>
          <div style={styles.canName}>{c.name}<span style={styles.canEn}>{c.en}</span></div>
          <div style={styles.canWires}>
            <Wire w={44} h={70} nav={c.narrow.nav} cols={c.narrow.cols} accent="#2F7D6E" label="Compact" />
            <span style={styles.canArrow}>→</span>
            <Wire w={120} h={70} nav={c.wide.nav} cols={c.wide.cols} accent="#2F7D6E" label="Expanded" />
          </div>
          <div style={styles.canRule}>{c.rule}</div>
          <div style={styles.canUse}><strong>向くアプリ: </strong>{c.use}</div>
          <div style={styles.canApple}><strong style={{ color: "#C2542A" }}>Appleでは: </strong>{c.apple}</div>
        </div>
      ))}
    </div>
  );
}

/* 向き(縦・横) */
function OrientationDiagram() {
  const font = "'Jost', 'Noto Sans JP', sans-serif";
  return (
    <svg viewBox="0 0 520 120" width="100%" style={{ maxWidth: 620, display: "block", margin: "0 auto" }} role="img" aria-label="縦向きと横向きの両方に対応する図">
      <rect x="20" y="8" width="56" height="92" rx="8" fill="#FFFFFF" stroke="#9EA4C4" />
      <rect x="28" y="18" width="40" height="66" rx="3" fill="#D9E4F2" />
      <text x="48" y="114" fontSize="9.5" fill="#454C78" textAnchor="middle" fontFamily={font}>縦向き</text>
      <text x="100" y="58" fontSize="16" fill="#5A9629" textAnchor="middle" fontFamily={font}>⇄</text>
      <rect x="124" y="26" width="104" height="58" rx="8" fill="#FFFFFF" stroke="#9EA4C4" />
      <rect x="134" y="34" width="84" height="42" rx="3" fill="#D9E4F2" />
      <text x="176" y="114" fontSize="9.5" fill="#454C78" textAnchor="middle" fontFamily={font}>横向き</text>
      <text x="262" y="30" fontSize="10.5" fill="#171B36" fontWeight="600" fontFamily={font}>どちらの向きでも使えるようにする(W3C 1.3.4・AA)</text>
      <text x="262" y="48" fontSize="9.5" fill="#454C78" fontFamily={font}>車いすのアームなどに端末を固定して使う人は、</text>
      <text x="262" y="61" fontSize="9.5" fill="#454C78" fontFamily={font}>端末を回せない。</text>
      <text x="262" y="82" fontSize="10.5" fill="#171B36" fontWeight="600" fontFamily={font}>例外: 向きが欠かせないもの</text>
      <text x="262" y="99" fontSize="9.5" fill="#454C78" fontFamily={font}>小切手・ピアノのアプリ・スライド・VR(W3C)</text>
      <text x="262" y="113" fontSize="9.5" fill="#454C78" fontFamily={font}>向きを固定するゲームも、大きさの違いには対応(Apple)</text>
    </svg>
  );
}

/* No.014: 公式サイトにあって載せていなかった内容(GoogleはM3 Layoutの本文、AppleはHIGの各ページで確認) */
const MISSING = [
  { s: "Google", c: "#2F7D6E", t: "組み替え方の5つ", d: "広さが変わったら、要素を「見せる・分ける・大きさを変える・位置を変える・入れ替える」のどれにするかを決める。ペインを内容の上に浮かべる「重ねる(levitate)」もある", ref: { l: "Breakpoints", u: "https://m3.material.io/foundations/layout/breakpoints/overview" } },
  { s: "Google", c: "#2F7D6E", t: "画面の骨組み ― バー・レール・ペイン", d: "上下のバー(アプリバー・タブバー)、その内側や左右のレール(ツールバー・FAB・ナビゲーションレール)、内容を入れるペインの順に組み立てる。画面の上下端のシステムの領域には主な内容を置かない", ref: { l: "Scaffold ― Bars・Rails", u: "https://m3.material.io/foundations/layout/scaffold/bars" } },
  { s: "Apple", c: "#C2542A", t: "狭い画面ではポップオーバーを使わない", d: "compactではポップオーバーを出さず、シートなど画面全体を使う表示にする。ポップオーバーは広い画面のためのもの", ref: { l: "Popovers ― iOS, iPadOS", u: "https://developer.apple.com/design/human-interface-guidelines/popovers#iOS-iPadOS" } },
];

/* 画面の広さで大きく変わる部品 */
const BIG_CHANGES = [
  { k: "ナビゲーション", g: ["タブバー(縦型の項目)", "タブバー(横型の項目)またはレール", "ナビゲーションレール・標準のドロワー"], a: "タブバー → サイドバー(タブバーがサイドバーに変わる型を使える)", link: <><PageLink to="/components/navigation/nav-bar">タブバー</PageLink>・<PageLink to="/components/containment/drawer">ドロワー/サイドナビ</PageLink></> },
  { k: "タブの項目の並び", g: ["アイコンの下に文字", "アイコンの横に文字", "(レールに切り替え)"], a: "compactはアイコンの下に文字、regularはアイコンと文字を横に並べる", link: <PageLink to="/components/navigation/nav-bar">タブバー</PageLink> },
  { k: "ダイアログ", g: ["全画面ダイアログも使える", "基本のダイアログ", "基本のダイアログ(背景の幕の上)"], a: "広い画面のポップオーバーは、狭い画面ではシートにする", link: <><PageLink to="/components/containment/fullscreen-dialog">フルスクリーンダイアログ</PageLink>・<PageLink to="/components/containment/dialog">モーダルダイアログ</PageLink></> },
  { k: "シート", g: ["ボトムシート(画面の幅いっぱい)", "ボトムシート(最大幅あり)・標準のサイドシート", "標準のサイドシート"], a: "iPhoneのシートは高さの段階(medium・large)で止まる", link: <><PageLink to="/components/containment/bottom-sheet">ボトムシート</PageLink>・<PageLink to="/components/containment/side-sheet">サイドシート</PageLink></> },
  { k: "一覧と詳細", g: ["一覧か詳細のどちらか一方", "一覧か詳細のどちらか一方", "一覧と詳細を左右に並べる"], a: "compactでは分割ビューを使わず、regularで2〜3列", link: <NoData>専用ページなし(カノニカルレイアウトの節)</NoData> },
];


/* レスポンシブとアダプティブの違い(2026-11 ⑦本人レビューNo.014で追加。このページはレスポンシブを中心にし、アダプティブは末尾の補足で扱う) */
const RA_VIEWS = [
  { who: "Google", c: "#2F7D6E", t: <>区別する。<strong>レスポンシブは1つのレイアウトをどの画面にも合うよう拡大・縮小すること</strong>、<strong>アダプティブは端末ごとに体験を作り込み、構造・コンポーネント・レイアウト全体まで変えること</strong>。M3は2026年5月に、レイアウトの解説(Layout)の「Responsive layout」を「adaptive design」に改名し(Google全体の用語の変更ではない)、ブレークポイントでの組み替えもアダプティブと呼ぶ</>, ref: ["Adaptive design", "https://m3.material.io/foundations/layout/layout-overview/adaptive-design"] },
  { who: "Apple", c: "#C2542A", t: <><NoData>2つの言葉を使い分けていない</NoData>。画面の大きさ・向き・マルチタスクの形が変わっても、一貫したレイアウトで合わせる(adapt)ようにする</>, ref: ["Layout ― Adaptability", "https://developer.apple.com/design/human-interface-guidelines/layout#Adaptability"] },
  { who: "W3C", c: "#A3821F", t: <><NoData>どちらの言葉も要件にはない</NoData>。近いのは1.4.10(リフロー: 狭い幅でも2方向にスクロールせずに読める)で、レスポンシブで満たしやすい。1.3の「適応可能(Adaptable)」は、構造を失わずに別の見せ方にできることで、アダプティブデザインとは別の意味</>, ref: ["1.4.10 リフロー", "https://www.w3.org/WAI/WCAG22/Understanding/reflow.html"] },
  { who: "NN group", c: "#7A4F7E", t: <>区別する。<strong>レスポンシブは同じ内容のまま、画面の大きさに合わせてレイアウトを組み替える</strong>。<strong>アダプティブはレスポンシブの一種で、サーバーが端末を見分け、その端末に合う内容・機能だけを送る</strong></>, ref: ["Mobile Websites: Mobile-Dedicated, Responsive, Adaptive, or Desktop Site?", "https://www.nngroup.com/articles/mobile-vs-responsive/"] },
];
function RespVsAdapt() {
  return (
    <section style={{ marginBottom: 36 }}>
      <h2 style={styles.diagramTitle}>レスポンシブとアダプティブの違い</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 10, marginBottom: 14 }}>
        {[["レスポンシブ", "1つのレイアウトを、画面の広さに合わせて組み替える。内容と機能は同じ", "#3A4FCF"], ["アダプティブ", "端末や状況ごとに、別々に用意した形を出す。内容・機能・構造まで変えることがある", "#5A9629"]].map(([t, d, c]) => (
          <div key={t} style={{ borderTop: `3px solid ${c}`, background: "#F8F9FD", borderRadius: "0 0 6px 6px", padding: "10px 12px" }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: c, marginBottom: 3 }}>{t}</div>
            <div style={{ fontSize: 12, lineHeight: 1.65, color: "#2E3457" }}>{d}</div>
          </div>
        ))}
      </div>
      <h3 style={{ fontSize: 13, fontWeight: 700, color: "#171B36", margin: "0 0 8px" }}>各系列の解釈</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: 8 }}>
        {RA_VIEWS.map((v) => (
          <div key={v.who} style={{ border: "1px solid #E1E3F0", borderRadius: 6, padding: "10px 12px", fontSize: 12, lineHeight: 1.65, color: "#2E3457" }}>
            <div style={{ fontWeight: 700, color: v.c, marginBottom: 3 }}>{v.who}</div>
            <div style={{ marginBottom: 6 }}>{v.t}</div>
            <a href={v.ref[1]} target="_blank" rel="noreferrer" style={{ fontSize: 11, color: "#3A4FCF" }}>{v.ref[0]} ↗</a>
          </div>
        ))}
      </div>
      <p style={{ fontSize: 12, lineHeight: 1.7, color: "#454C78", margin: "12px 0 0", background: "#FAFCEE", borderLeft: "3px solid #5A9629", padding: "8px 12px" }}><strong>このページの扱い(AI解釈):</strong> このページは、<strong>同じ内容・機能のまま、画面の広さに合わせて見せ方を組み替えること</strong>(レスポンシブ)を扱う。Googleはブレークポイントでの組み替えも「adaptive」と呼ぶが、このページではレスポンシブとして扱う。端末ごとに体験を作り分けるアダプティブは、末尾の「アダプティブデザイン(補足)」にまとめた。</p>
    </section>
  );
}

/* アダプティブデザイン(補足) */
const ADAPTIVE_NOTES = [
  { s: "Google", c: "#2F7D6E", t: "何に合わせるか ― 人・端末・使い方", d: "人(好みや設定)、端末(時計・スマートフォン・折りたたみ・タブレット・デスクトップ・XR)、使い方(ウィンドウのリサイズ・向きの変更・端末の切り替え)", ref: { l: "Adaptive design", u: "https://m3.material.io/foundations/layout/layout-overview/adaptive-design" } },
  { s: "Google", c: "#2F7D6E", t: "3つの体験とウィンドウの種類", d: "モバイル(全画面・分割画面・バブル)、デスクトップ(自由なウィンドウ)、空間(XR)。どの端末でもタッチ・ポインター・キーボードのすべてを想定する", ref: { l: "Adaptive design", u: "https://m3.material.io/foundations/layout/layout-overview/adaptive-design" } },
  { s: "NN group", c: "#7A4F7E", t: "サーバーが端末を見分けて送り分ける", d: "アダプティブはレスポンシブの一種で、サーバーが端末を見分け、その端末で使える内容・機能だけを送る。読み込みの遅さを防げるのが主な利点", ref: { l: "Mobile Websites: … Responsive, Adaptive …", u: "https://www.nngroup.com/articles/mobile-vs-responsive/" } },
];
function AdaptiveNotes() {
  return (
    <section style={styles.ruleSection}>
      <h2 style={styles.diagramTitle}>アダプティブデザイン(補足)</h2>
      <p style={styles.diagramNote}>端末や状況ごとに体験を作り分ける考え方。レスポンシブより範囲が広く、内容や構造まで変えることがある。</p>
      <div style={styles.amGrid}>
        {ADAPTIVE_NOTES.map((m) => (
          <div key={m.t} style={{ ...styles.amCard, borderLeftColor: m.c }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: m.c }}>{m.s}</div>
            <div style={styles.amTitle}>{m.t}</div>
            <p style={styles.amText}>{m.d}</p>
            <a href={m.ref.u} target="_blank" rel="noreferrer" style={styles.amLink}>{m.ref.l} ↗</a>
          </div>
        ))}
      </div>
    </section>
  );
}

function AdaptiveMissing() {
  return (
    <section style={styles.ruleSection}>
      <h2 style={styles.diagramTitle}>公式サイトにあって、ここまでに載せていなかった内容</h2>
      <div style={styles.amGrid}>
        {MISSING.map((m) => (
          <div key={m.t} style={{ ...styles.amCard, borderLeftColor: m.c }}>
            <div style={{ fontSize: 10.5, fontWeight: 700, color: m.c }}>{m.s}</div>
            <div style={styles.amTitle}>{m.t}</div>
            <p style={styles.amText}>{m.d}</p>
            <a href={m.ref.u} target="_blank" rel="noreferrer" style={styles.amLink}>{m.ref.l} ↗</a>
          </div>
        ))}
      </div>
    </section>
  );
}

function BigChanges() {
  return (
    <section style={styles.ruleSection}>
      <h2 style={styles.diagramTitle}>画面の広さで大きく変わるコンポーネント</h2>
      <p style={styles.diagramNote}>コンポーネントそのものが入れ替わるものをまとめた。Googleは幅の区分ごと、Appleは広さ(compact/regular)で切り替える。詳しくは各コンポーネントのページを参照。</p>
      <div style={{ overflowX: "auto" }}>
        <table style={styles.bcTable}>
          <thead><tr>
            <th style={styles.bcTh}>コンポーネント</th>
            <th style={{ ...styles.bcTh, color: "#2F7D6E" }}>Google Compact<br /><span style={styles.bcSub}>600dp未満</span></th>
            <th style={{ ...styles.bcTh, color: "#2F7D6E" }}>Medium<br /><span style={styles.bcSub}>600〜839dp</span></th>
            <th style={{ ...styles.bcTh, color: "#2F7D6E" }}>Expanded以上<br /><span style={styles.bcSub}>840dp〜</span></th>
            <th style={{ ...styles.bcTh, color: "#C2542A" }}>Apple</th>
            <th style={styles.bcTh}>詳しいページ</th>
          </tr></thead>
          <tbody>{BIG_CHANGES.map((r) => (
            <tr key={r.k}>
              <th style={styles.bcRowHead}>{r.k}</th>
              {r.g.map((v, i) => (<td key={i} style={styles.bcTd}>{v}</td>))}
              <td style={styles.bcTd}>{r.a}</td>
              <td style={styles.bcTd}>{r.link}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p style={styles.chartNote}>出典: <a href="https://m3.material.io/components/navigation-bar/guidelines" target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>M3 Navigation bar</a>・<a href="https://m3.material.io/components/navigation-drawer/guidelines" target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>M3 Navigation drawer</a>・<a href="https://m3.material.io/components/dialogs/guidelines" target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>M3 Dialogs</a>・<a href="https://m3.material.io/components/bottom-sheets/guidelines" target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>M3 Bottom sheets</a>・<a href="https://m3.material.io/components/side-sheets/guidelines" target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>M3 Side sheets</a>・<a href="https://m3.material.io/foundations/layout/canonical-examples/overview" target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>M3 Canonical layout examples</a>・<a href="https://developer.apple.com/design/human-interface-guidelines/tab-bars" target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>HIG Tab bars</a>・<a href="https://developer.apple.com/design/human-interface-guidelines/sidebars" target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>HIG Sidebars</a>・<a href="https://developer.apple.com/design/human-interface-guidelines/popovers" target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>HIG Popovers</a>・<a href="https://developer.apple.com/design/human-interface-guidelines/sheets" target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>HIG Sheets</a>・<a href="https://developer.apple.com/design/human-interface-guidelines/split-views" target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>HIG Split views</a>。</p>
    </section>
  );
}

/* 四系列比較図: レイアウトを切り替える幅の境界(2026-11-29 チャットでの指示で、レイアウト・スペーシングのページから移した) */
function BreakpointChart() {
  const x0 = 96, x1 = 530, max = 1800;
  const X = (v) => x0 + (Math.min(v, max) / max) * (x1 - x0);
  const bands = [
    { from: 0, to: 600, label: "Compact" },
    { from: 600, to: 840, label: "Medium" },
    { from: 840, to: 1200, label: "Expanded" },
    { from: 1200, to: 1600, label: "Large" },
    { from: 1600, to: 1800, label: "XL" },
  ];
  const shades = ["#2F7D6E", "#4F9486", "#72AB9F", "#97C2B8", "#BCD9D2"];
  const ticks = [0, 320, 500, 600, 840, 1200, 1400, 1600];
  const font = "'Jost', 'Noto Sans JP', sans-serif";
  return (
    <svg viewBox="0 0 540 178" width="100%" style={{ maxWidth: 640, display: "block", margin: "0 auto" }} role="img" aria-label="レイアウトを切り替える幅の境界の比較図">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={X(t)} x2={X(t)} y1="8" y2="150" stroke="#E1E3F0" strokeWidth="1" />
          <text x={X(t)} y={[500, 1400].includes(t) ? 172 : 162} fontSize="8.5" fill="#666D93" textAnchor="middle" fontFamily="'IBM Plex Mono', monospace">{t}</text>
        </g>
      ))}
      <text x="0" y="24" fontSize="11.5" fill="#171B36" fontWeight="600" fontFamily={font}>Apple</text>
      <rect x={X(0)} y="14" width={X(1800) - X(0)} height="14" rx="3" fill="#C2542A" opacity="0.15" />
      <text x={X(0) + 6} y="24.5" fontSize="9.5" fill="#454C78" fontFamily={font}>compact / regular をシステムが判定(HIGに境界値の記載なし)</text>
      <text x="0" y="58" fontSize="11.5" fill="#171B36" fontWeight="600" fontFamily={font}>Google</text>
      {bands.map((b, i) => (
        <g key={b.label}>
          <rect x={X(b.from)} y="48" width={X(b.to) - X(b.from) - 1} height="14" fill={shades[i]} />
          <text x={(X(b.from) + X(b.to)) / 2} y="58.5" fontSize="8.5" fill={i < 2 ? "#FFFFFF" : "#171B36"} textAnchor="middle" fontFamily={font}>{b.label}</text>
        </g>
      ))}
      <text x="0" y="92" fontSize="11.5" fill="#171B36" fontWeight="600" fontFamily={font}>W3C</text>
      <line x1={X(320)} x2={X(320)} y1="78" y2="100" stroke="#A3821F" strokeWidth="2" />
      <circle cx={X(320)} cy="89" r="4" fill="#A3821F" />
      <text x={X(320) + 8} y="92.5" fontSize="9.5" fill="#454C78" fontFamily={font}>320px でも2方向スクロールなし(1.4.10)</text>
      <text x="0" y="126" fontSize="11.5" fill="#171B36" fontWeight="600" fontFamily={font}>NN group</text>
      {[[0, 500, "XS"], [500, 1200, "S"], [1200, 1400, "M"], [1400, 1800, "L"]].map(([f, t, l], i) => (
        <g key={l}>
          <rect x={X(f)} y="116" width={X(t) - X(f) - 1} height="14" fill="#7A4F7E" fillOpacity={0.85 - i * 0.18} />
          <text x={(X(f) + X(t)) / 2} y="126.5" fontSize="8.5" fill={i < 2 ? "#FFFFFF" : "#171B36"} textAnchor="middle" fontFamily={font}>{l}</text>
        </g>
      ))}
      <text x={X(0)} y="143" fontSize="8.5" fill="#666D93" fontFamily={font}>Webのよく使う目安(500・1200・1400px。標準はなく、実際は2〜3個で足りることが多い)</text>
    </svg>
  );
}

function InfoBox({ label, accent, children }) {
  return (
    <div style={{ ...styles.infoBox, ...(accent ? { borderLeftColor: accent } : {}) }}>
      <span style={styles.exceptionLabel}>{label}</span>
      <div style={styles.exceptionText}>{children}</div>
    </div>
  );
}

function UseCaseList({ items }) {
  return (
    <ul style={styles.useCaseList}>
      {items.map((it, i) => (<li key={i} style={styles.useCaseItem}>{it}</li>))}
    </ul>
  );
}

function GlossaryNote({ items }) {
  return (
    <div style={styles.glossaryNoteBox}>
      {items.map((it) => (
        <p key={it.term} style={styles.glossaryNoteLine}>
          <span style={styles.glossaryNoteTerm}>{it.term}</span>: {it.desc}
        </p>
      ))}
    </div>
  );
}

/* タイトル直下の1文と、サマリーの表(目的・役割など) */
const LEAD = "同じ内容のまま、画面の広さや向き、ウィンドウの大きさに合わせてレイアウトを組み替える考え方";
const ABOUT = [
  { k: "目的・役割", v: "スマートフォンからパソコンまで、どの大きさでも使いやすい配置にする" },
  { k: "関わる場面", v: "画面の回転、タブレットの分割表示、ブラウザの幅の変更、文字の拡大" },
  { k: "関連するページ", v: <><PageLink to="/tokens/layout-spacing">レイアウト・スペーシング</PageLink>、<PageLink to="/components/navigation/nav-bar">タブバー</PageLink></> },
];

/* まず押さえる要点(2026-11 ⑦本人レビュー。レビュー表M列の案。根拠が「AI解釈」のものはこのサイトの解釈) */
const KP = [
  { n: 1, t: "内容と機能は同じに保つ", d: "広さが変わっても、見せ方だけを組み替える", who: "Apple・W3C" },
  { n: 2, t: "端末ではなく、使える広さで切り替える", d: "サイズクラスで判断する", who: "Apple・Google" },
  { n: 3, t: "ナビゲーションは広さで置き場所を変える", d: "狭い画面は下のバー、広い画面は横のレールやサイドバー", who: "Google・Apple" },
  { n: 4, t: "広さが変わっても状態を保つ", d: "選択中の項目や開いている詳細を保つ", who: "Google" },
  { n: 5, t: "320px相当まで狭めても使える", d: "情報と機能を失わない", who: "W3C" },
];

export default function TokensAdaptivePage() {
  return (
    <div className="dsp-page" style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Jost:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
        * { box-sizing: border-box; }
        .dsp-inner { max-width: 560px; min-width: 0; margin: 0 auto; padding: 28px 16px 40px; }
        .dsp-mobile-only { display: block; }
        .dsp-desktop-only { display: none; }
        @media (min-width: 860px) {
          .dsp-inner { max-width: 980px; padding: 36px 24px 48px; }
          .dsp-mobile-only { display: none; }
          .dsp-desktop-only { display: block; }
        }
      `}</style>

      <div style={styles.layout}>
        <SidebarNav currentPath="/tokens/adaptive" />
        <div className="dsp-inner">
          <div style={styles.metaRow}>
            <span>Foundation / レスポンシブデザイン</span>
            <span>SPEC No. 052</span>
          </div>

          <h1 style={styles.title}>レスポンシブデザイン</h1>
          <SummaryCard keyPoints={KP}
            imageLabel="同じ内容を、画面の広さに合わせて組み替える(概念図)"
            image={<><ReflowSwatch /></>}
            imageNote={<>狭い画面では下のナビゲーションと1列、広くなるにつれて横のナビゲーションと複数の区画(ペイン)に組み替える。内容と機能は同じまま、見せ方だけを変えるのが基本だ。切り替える幅の境界は下の比較図、余白は「レイアウト・スペーシング」ページを参照。</>}
            lead={LEAD}
            rows={ABOUT}
          />

          <PageToc />

          <RespVsAdapt />



          <div style={{ marginBottom: 22 }}>
            <h2 style={styles.diagramTitle}>四系列比較図 ― レイアウトを切り替える幅の境界(dp / px)</h2>
            <BreakpointChart />
            <p style={styles.chartNote}>Googleの帯はウィンドウサイズクラス(幅)の区分、NN groupの帯はWebのブレークポイントのよく使う目安だ。W3Cの320pxはレイアウトの境界ではなく、この幅でも内容を読めることを求める値だ。単位(dp・pt・px)は厳密には異なるが、いずれも画面の密度に依存しない論理的な単位だ。</p>
          </div>

          <div style={{ marginBottom: 22 }}>
            <h2 style={styles.diagramTitle}>四系列比較図 ― 画面の広さが変わると、何が変わるか</h2>
            <AdaptiveChart />
            <p style={styles.chartNote}>図はそれぞれの記述をもとにした概念図で、色の帯はナビゲーション(下=バー、細い縦=レール、太い縦=サイドバー・左のナビゲーション、上の線=ハンバーガー)、四角は内容の区画だ。「狭い・中くらい・広い」は比較のための便宜的な区分で、Appleはcompact/regularの2区分、Googleはウィンドウサイズクラス、NN groupはWebの画面幅(px)を基準にしている。</p>
          </div>

          <h2 style={styles.diagramTitle}>四系列デザインシステム比較</h2>
          <div style={styles.synthesisBox}>
            <div style={styles.synthesisLabel}>AI解釈 ― 総括</div>
            <p style={styles.synthesisText}>
              広さが変わっても、<strong>内容と機能は同じに保ち、見せ方だけを組み替える</strong>(Apple・W3C)。Appleは「広さで機能を変えない」とし、W3Cは幅320px相当まで狭めても情報と機能を失わないことを求める(1.4.10)。
            </p>
            <p style={styles.synthesisText}>
              組み替え方を最も具体的に決めているのはGoogleだ。狭い画面(Compact)は<strong>タブバー</strong>、それより広ければ<strong>ナビゲーションレール</strong>にし(Jetpack Composeの既定)、3つのカノニカルレイアウト(<strong>リスト・詳細/フィード/補助ペイン</strong>)で列の数まで示す。広さが変わっても、選択中の項目や開いている詳細は保つ。
            </p>
            <p style={styles.synthesisText}>
              Appleは境界値を示さず、<strong>サイズクラス(compact/regular)</strong>で判断する。広い画面ではタブバーをサイドバーに切り替え、スプリットビューで2〜3列にするなど、Googleと同じ方向だ。NN groupはWebのブレークポイントの目安(500・1200・1400px)を挙げ、実際は2〜3個で足りるとする。
            </p>
            <p style={styles.synthesisText}>
              <strong>実務では、Googleの型で組み替え方を決め、幅320pxと縦横両方の向きで、情報と機能が残るかを確かめる</strong>(AI解釈)。
            </p>
          </div>
          <div className="dsp-mobile-only" style={styles.sourceList}>
            {SOURCES.map((s) => (
              <div key={s.key} style={styles.sourceCard}>
                <div style={styles.sourceHeadRow}>
                  <div>
                    <div style={styles.sourceName}>{s.name}</div>
                    <div style={styles.sourceDoc}>{s.doc}</div>
                  </div>
                </div>
                <div style={styles.positionBadge}>{s.position}</div>
                <InfoBox label="切り替えの基準" accent="#3C5A73">{s.size}</InfoBox>
                <InfoBox label="切り替えるもの・保つもの">{s.colorInfo}</InfoBox>
                <div style={styles.sourceStance}>{s.stance}</div>
                {hasRow(SOURCES, "exceptions") && <InfoBox label="例外・許容ケース">{s.exceptions}</InfoBox>}
                <InfoBox label="アクセシビリティ(WCAG基準)">{s.accessibility}</InfoBox>
                <InfoBox label="ユースケース"><UseCaseList items={s.useCases} /></InfoBox>
                <InfoBox label="参照ページ(公式)">
                  <RefList refs={s.refs} withW3cNote={s.key === "wcag"} />
                </InfoBox>
                {s.searchHint && (
                  <span style={styles.searchHint}>ページ内検索: <span style={styles.searchHintWord}>&ldquo;{s.searchHint}&rdquo;</span></span>
                )}
                {s.glossary && <GlossaryNote items={s.glossary} />}
              </div>
            ))}
          </div>

          <div className="dsp-desktop-only">
            <div style={styles.matrixScroll}>
              <div style={styles.matrixGrid}>
                <div style={{ ...styles.labelCell, ...styles.headerRowCell }} />
                {SOURCES.map((s) => (
                  <div key={s.key} style={{ ...styles.headerCell, ...styles.headerRowCell }}>
                    <div style={styles.sourceName}>{s.name}</div>
                    <div style={styles.sourceDoc}>{s.doc}</div>
                  </div>
                ))}
                <div style={styles.labelCell}>位置づけ</div>
                {SOURCES.map((s) => (<div key={s.key} style={{ ...styles.cell, ...styles.textCell }}>{s.position}</div>))}
                <div style={styles.labelCell}>切り替えの基準</div>
                {SOURCES.map((s) => (<div key={s.key} style={{ ...styles.cell, ...styles.textCell }}>{s.size}</div>))}
                <div style={styles.labelCell}>切り替えるもの・保つもの</div>
                {SOURCES.map((s) => (<div key={s.key} style={{ ...styles.cell, ...styles.textCell }}>{s.colorInfo}</div>))}
                <div style={styles.labelCell}>基本方針</div>
                {SOURCES.map((s) => (<div key={s.key} style={{ ...styles.cell, ...styles.textCell }}>{s.stance}</div>))}
                {hasRow(SOURCES, "exceptions") && (<>
                  <div style={styles.labelCell}>例外・許容ケース</div>
                  {SOURCES.map((s) => (<div key={s.key} style={{ ...styles.cell, ...styles.textCell }}>{s.exceptions}</div>))}
                </>)}
                <div style={styles.labelCell}>アクセシビリティ(WCAG基準)</div>
                {SOURCES.map((s) => (<div key={s.key} style={{ ...styles.cell, ...styles.textCell }}>{s.accessibility}</div>))}
                <div style={styles.labelCell}>ユースケース</div>
                {SOURCES.map((s) => (<div key={s.key} style={{ ...styles.cell, ...styles.textCell }}><UseCaseList items={s.useCases} /></div>))}
                <div style={styles.labelCell}>参照ページ(公式)</div>
                {SOURCES.map((s) => (
                  <div key={s.key} style={{ ...styles.cell, ...styles.textCell, flexDirection: "column", alignItems: "flex-start", gap: 6 }}>
                    <RefList refs={s.refs} withW3cNote={s.key === "wcag"} />
                    {s.searchHint && (<span style={styles.searchHint}>ページ内検索: <span style={styles.searchHintWord}>&ldquo;{s.searchHint}&rdquo;</span></span>)}
                  </div>
                ))}
                <div style={{ ...styles.labelCell, ...styles.lastRowCell }}>メモ</div>
                {SOURCES.map((s) => (<div key={s.key} style={{ ...styles.cell, ...styles.lastRowCell, ...styles.textCell }}>{s.glossary ? <GlossaryNote items={s.glossary} /> : <NoData>該当なし</NoData>}</div>))}
              </div>
            </div>
          </div>

          <section style={styles.ruleSection}>
            <h2 style={styles.diagramTitle}>広さに合わせて「変えてよいもの」と「変えてはいけないもの」</h2>
            <p style={styles.diagramNote}>4系列の記述を、組み替えてよい要素と、どの広さでも保つべき要素に分けて整理した。右の名前は根拠にした系列だ。</p>
            <ChangeRules />
          </section>

          <section style={styles.ruleSection}>
            <h2 style={styles.diagramTitle}>Googleのカノニカルレイアウト3種と、Appleの近い考え方</h2>
            <p style={styles.diagramNote}>Googleは、よく使う画面構成を3つの「型」として用意し、広さに応じた組み替え方まで決めている。Appleには同じ名前の型はないが、スプリットビューが近い役割を持つ。</p>
            <CanonicalLayouts />
          </section>

          <div style={styles.chartCard}>
            <h2 style={styles.diagramTitle}>向き(縦・横)の扱い</h2>
            <OrientationDiagram />
          </div>

          <BigChanges />

          <AdaptiveMissing />

          <AdaptiveNotes />

          <div style={styles.tagsRow}>
            {["知覚可能(POUR)"].map((t) => (<TagLink key={t} t={t} style={styles.tagPrinciple} />))}
            {["デザインの基礎"].map((t) => (<TagLink key={t} t={t} style={styles.tagProcess} />))}
          </div>

          <div style={styles.footer}>
            <span>最終確認: 2026-11</span>
            <span>更新方針: 一次情報の変更を定期確認 → AIが下書き → 人が承認</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  amGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: 8 },
  amCard: { border: "1px solid #E1E3F0", borderLeft: "3px solid", borderRadius: 6, padding: "10px 12px" },
  amTitle: { fontSize: 13, fontWeight: 700, color: "#171B36", margin: "2px 0 4px" },
  amText: { fontSize: 11.5, lineHeight: 1.65, color: "#2E3457", margin: "0 0 6px" },
  amLink: { fontSize: 11, color: "#3A4FCF" },
  bcTable: { width: "100%", minWidth: 820, borderCollapse: "collapse", fontSize: 11.5, color: "#2E3457" },
  bcTh: { textAlign: "left", fontSize: 11.5, fontWeight: 700, color: "#171B36", padding: "8px 10px", borderBottom: "1px solid #E1E3F0", verticalAlign: "bottom" },
  bcSub: { fontSize: 10, fontWeight: 400, color: "#666D93", fontFamily: "'IBM Plex Mono', monospace" },
  bcRowHead: { textAlign: "left", verticalAlign: "top", padding: "9px 10px", background: "#F8F9FD", borderBottom: "1px solid #EEF0F7", fontWeight: 700, color: "#454C78", width: 110 },
  bcTd: { padding: "9px 10px", borderBottom: "1px solid #EEF0F7", lineHeight: 1.6, verticalAlign: "top" },
  page: { minHeight: "100vh", background: "#FFFFFF", fontFamily: "'Jost', 'Noto Sans JP', sans-serif", color: "#171B36" },
  layout: { display: "flex", alignItems: "flex-start" },
  metaRow: { display: "flex", justifyContent: "space-between", fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#666D93", letterSpacing: 0.3, marginBottom: 14 },
  title: { fontSize: 28, fontWeight: 700, margin: "0 0 10px", lineHeight: 1.2 },
  subtitle: { fontSize: 13.5, color: "#565D8A", margin: "0 0 22px" },
  swatchCard: { background: "#F8F9FD", border: "1px dashed #D5D9EC", borderRadius: 6, padding: "18px 16px 14px", marginBottom: 20, textAlign: "center" },
  swatchLabel: { display: "block", fontFamily: "'Jost', 'Noto Sans JP', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: 0.2, color: "#171B36", textAlign: "left", marginBottom: 14 },
  swatchNote: { fontSize: 11, color: "#666D93", margin: "14px 0 0", lineHeight: 1.6, textAlign: "left" },
  synthesisBox: { background: "#FAFCEE", borderLeft: "4px solid #5A9629", padding: "18px 20px", marginBottom: 22, borderRadius: "0 4px 4px 0" },
  synthesisLabel: { fontSize: 17, color: "#5A9629", fontWeight: 700, marginBottom: 10, letterSpacing: 0.2 },
  synthesisText: { fontSize: 13.5, lineHeight: 1.85, color: "#171B36", margin: "0 0 10px" },
  chartCard: { border: "1px solid #E1E3F0", borderRadius: 6, padding: "16px 16px 12px", marginBottom: 22 },
  chartNote: { fontSize: 11, color: "#666D93", margin: "10px 0 0", lineHeight: 1.6 },
  diagramTitle: { fontSize: 15, fontWeight: 700, margin: "0 0 12px", color: "#171B36" },
  diagramNote: { fontSize: 11.5, color: "#565D8A", margin: "0 0 14px", lineHeight: 1.6 },
  subHead: { fontSize: 13, fontWeight: 700, color: "#171B36", margin: "0 0 10px" },
  ruleSection: { marginBottom: 26 },
  sourceList: { display: "flex", flexDirection: "column", gap: 10, marginBottom: 40 },
  sourceCard: { background: "#FFFFFF", border: "1px solid #E1E3F0", borderRadius: 4, padding: "14px 16px" },
  sourceHeadRow: { display: "flex", justifyContent: "space-between", alignItems: "flex-start" },
  sourceName: { fontWeight: 600, fontSize: 14.5 },
  sourceDoc: { fontSize: 11, color: "#666D93", marginTop: 1 },
  positionBadge: { display: "inline-block", marginTop: 8, marginBottom: 10, fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#3C5A73", background: "#F0F4F8", padding: "3px 8px", borderRadius: 3 },
  sourceStance: { fontSize: 12.5, lineHeight: 1.65, color: "#2E3457", margin: "10px 0 10px" },
  infoBox: { background: "#F8F9FD", borderLeft: "2px solid #E1E3F0", padding: "8px 10px", marginBottom: 10, borderRadius: "0 3px 3px 0" },
  exceptionLabel: { fontFamily: "'Jost', 'Noto Sans JP', sans-serif", fontSize: 11, fontWeight: 700, color: "#454C78", letterSpacing: 0.2, display: "block", marginBottom: 4 },
  exceptionText: { fontSize: 11.5, lineHeight: 1.6, color: "#454C78", margin: 0 },
  confirmedNote: { fontSize: 10, color: "#666D93", margin: "0 0 10px", lineHeight: 1.5, fontStyle: "italic" },
  confirmedNoteSmall: { fontSize: 9.5, color: "#666D93", lineHeight: 1.5, fontStyle: "italic", marginTop: 4 },
  useCaseList: { margin: 0, padding: "0 0 0 16px" },
  useCaseItem: { fontSize: 11.5, lineHeight: 1.7, color: "#454C78" },
  glossaryNoteBox: { marginTop: 2, marginBottom: 10 },
  glossaryNoteLabel: { display: "block", fontFamily: "'IBM Plex Mono', monospace", fontSize: 9.5, fontWeight: 700, color: "#666D93", letterSpacing: 0.3, marginBottom: 4 },
  glossaryNoteLine: { fontSize: 10.5, lineHeight: 1.6, color: "#666D93", margin: "0 0 4px", fontStyle: "italic" },
  glossaryNoteTerm: { color: "#565D8A", fontStyle: "normal", fontWeight: 600 },
  sourceFootRow: { display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6 },
  searchHint: { fontSize: 10.5, color: "#666D93" },
  searchHintWord: { fontFamily: "'IBM Plex Mono', monospace", color: "#454C78", fontWeight: 600 },
  sourceLink: { fontSize: 11, color: "#3A4FCF", textDecoration: "underline" },
  secondaryLinks: { display: "flex", flexDirection: "column", gap: 4, marginTop: 6 },
  matrixScroll: { overflowX: "auto", marginBottom: 40 },
  matrixGrid: { display: "grid", gridTemplateColumns: "110px repeat(4, 1fr)", minWidth: 700, border: "1px solid #E1E3F0" },
  labelCell: { fontFamily: "'IBM Plex Mono', monospace", fontSize: 10.5, color: "#565D8A", padding: "10px 10px", borderRight: "1px solid #E1E3F0", borderBottom: "1px solid #E1E3F0", display: "flex", alignItems: "center", background: "#F8F9FD" },
  headerCell: { padding: "16px 12px", borderRight: "1px solid #E1E3F0", borderBottom: "1px solid #E1E3F0", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" },
  headerRowCell: { background: "#FFFFFF" },
  cell: { padding: "10px 12px", borderRight: "1px solid #E1E3F0", borderBottom: "1px solid #E1E3F0", display: "flex", alignItems: "center" },
  textCell: { display: "block", fontSize: 11.5, lineHeight: 1.65, color: "#2E3457", alignItems: "flex-start", minWidth: 0, overflowWrap: "break-word", wordBreak: "break-word" },
  exceptionCell: { background: "#F8F9FD" },
  sizeCell: { background: "#F0F4F8" },
  link: { fontSize: 11, color: "#171B36", textDecoration: "underline" },
  lastRowCell: { borderBottom: "none" },
  tagsRow: { display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 40 },
  tagPrinciple: { fontSize: 11, padding: "4px 9px", borderRadius: 3, background: "#171B36", color: "#FFFFFF", fontFamily: "'IBM Plex Mono', monospace" },
  tagProcess: { fontSize: 11, padding: "4px 9px", borderRadius: 3, background: "#EEF1FA", color: "#2E3457", fontFamily: "'IBM Plex Mono', monospace" },
  footer: { display: "flex", flexDirection: "column", gap: 3, fontSize: 10.5, color: "#666D93", borderTop: "1px solid #E1E3F0", paddingTop: 12 },
  adScroll: { overflowX: "auto" },
  adGrid: { display: "grid", gridTemplateColumns: "84px repeat(3, minmax(150px, 1fr))", minWidth: 620, border: "1px solid #E1E3F0", borderRadius: 4 },
  adHead: { fontSize: 11.5, color: "#171B36", padding: "8px 10px", borderBottom: "1px solid #E1E3F0", background: "#F8F9FD", display: "flex", flexDirection: "column", gap: 1 },
  adHeadSub: { fontSize: 9.5, color: "#666D93" },
  adName: { fontSize: 12.5, fontWeight: 700, padding: "10px", borderBottom: "1px solid #E1E3F0", display: "flex", alignItems: "center" },
  adCell: { padding: "8px 10px", borderBottom: "1px solid #E1E3F0", borderLeft: "1px solid #EEF0F7", display: "flex", flexDirection: "column", gap: 4 },
  adNone: { fontSize: 14, color: "#666D93", height: 30, display: "flex", alignItems: "center" },
  adText: { fontSize: 10.5, lineHeight: 1.5, color: "#2E3457" },
  crGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: 12 },
  crCol: { border: "1px solid #E1E3F0", borderRadius: 6, padding: "12px 12px 6px", background: "#FFFFFF" },
  crTitle: { fontSize: 12.5, fontWeight: 700, marginBottom: 8 },
  crItem: { borderTop: "1px dashed #E1E3F0", padding: "7px 0" },
  crItemTitle: { fontSize: 12, fontWeight: 700, color: "#171B36" },
  crWho: { marginLeft: 6, fontSize: 9.5, fontWeight: 400, color: "#666D93" },
  crItemText: { fontSize: 11, lineHeight: 1.6, color: "#454C78", marginTop: 2 },
  canGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 280px), 1fr))", gap: 10 },
  canCard: { border: "1px solid #E1E3F0", borderRadius: 6, padding: "12px", background: "#FFFFFF" },
  canName: { fontSize: 13.5, fontWeight: 700, color: "#171B36", marginBottom: 8 },
  canEn: { fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, fontWeight: 400, color: "#666D93", marginLeft: 6 },
  canWires: { display: "flex", alignItems: "center", gap: 8, marginBottom: 6 },
  canArrow: { fontSize: 14, color: "#666D93" },
  canRule: { fontSize: 11.5, lineHeight: 1.6, color: "#2E3457" },
  canUse: { fontSize: 11, lineHeight: 1.6, color: "#454C78", marginTop: 6 },
  canApple: { fontSize: 10.5, lineHeight: 1.55, color: "#454C78", borderTop: "1px dashed #E1E3F0", paddingTop: 6, marginTop: 6 },
};
