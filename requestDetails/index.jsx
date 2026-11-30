import React from "react";
import SidebarNav from "./sidebar-nav";
import { PageLink } from "./page-parts";

/**
 * サイトのインデックス(トップ)ページ。
 * 初めて訪れた人がサイトの狙い・読み方・注意点・運用ルールを理解でき、
 * 運用担当者(将来の自分)が迷わないよう、更新履歴も同じページに置いている(リリース後の運用分のみ)。
 */

/*
 * 公開ページの更新履歴は、サイトリリース後の運用分から記載する。
 * リリース前の制作・改訂の記録は dev-changelog.md に移した。
 * 2026-11-30 正式リリース(v1.0.0)。ここから運用分の更新履歴を足していく。
 */
const CHANGELOG = [
  {
    date: "2026-11-30",
    entries: ["v1.0.0 正式公開。Apple・Google・W3C・Nielsen Norman Groupの4系列を比べる65ページを公開しました。AIと本人による3回のレビューを経ています。"],
  },
];

export default function IndexPage() {
  return (
    <div className="dsp-page" style={styles.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Unbounded:wght@600&family=Jost:wght@400;500;600;700&family=Noto+Sans+JP:wght@400;500;700&family=IBM+Plex+Mono:wght@500;600&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
      `}</style>

      <div style={styles.layout}>
        <SidebarNav currentPath="/" />

        <main style={styles.main}>
          <div style={styles.inner}>
            <div style={styles.metaRow}>
              <span>INDEX</span>
              <span>最終更新: 2026-11</span>
            </div>
            <h1 style={styles.title}>DesignSystem Port</h1>
            <p style={styles.subtitle}>
              Apple(Human Interface Guidelines)/ Google(Material Design 3)/ W3C(WCAG)/ Nielsen Norman
              Groupという、UI/UXの主要なガイドラインを横断的に集約し、AIの独自解釈を加えて比較するサイトです。
            </p>

            {/* このサイトについて */}
            <section style={styles.section}>
              <h2 style={styles.h2}>このサイトについて(思想)</h2>
              <p style={styles.p}>
                単なる情報の転載サイトではありません。同じ「ボタンの押せる範囲」でも、系列ごとに数値や考え方が違います。その違いを一目で比較でき、そこに
                <strong>「総合するとこうだが、実務上はこう」</strong>というAIの統合見解が乗っている、という点が価値の核です。
              </p>
              <p style={styles.p}>
                各系列の文章はそのまま転載せず、要約・独自解釈・言い換えのみを行い、必ず公式ページへのリンクを添えています。原文はリンク先で確認してください。
              </p>
              <p style={styles.p}>
                また、一度作って終わりの静的なページにはせず、内容を定期的に見直し続けることを前提としています(詳しくは下部の「運用ルール」)。
              </p>
            </section>

            {/* 対象4系列 */}
            <section style={styles.section}>
              <h2 style={styles.h2}>対象の4系列</h2>
              <p style={styles.p}>各ページは、次のサイトを一次情報として読み、要約・言い換えで比べています。原文は各ページの「参照ページ(公式)」のリンク先で読めます。</p>
              <div style={styles.sourceGrid}>
                {[
                  { name: "Apple", doc: "Human Interface Guidelines(HIG)", desc: "Apple製品の公式デザインガイドライン。", sites: [["Human Interface Guidelines", "https://developer.apple.com/design/human-interface-guidelines/", "Appleの各プラットフォームに共通する設計の原則と、コンポーネント・パターンごとの指針。"]], use: "iOS・iPadOS・macOS・watchOSの内容を載せる(tvOS・visionOSは対象外)。" },
                  { name: "Google", doc: "Material Design 3(M3)", desc: "Android・Webを中心としたGoogleの公式デザインシステム。", sites: [["Material Design 3", "https://m3.material.io/", "現行のMaterial Design。コンポーネントごとの使い方・寸法・トークンを載せている。"], ["Material Design 2(旧版)", "https://m2.material.io/", "1つ前の版。M3にページがない項目(表・音など)の参考にする。"], ["Android Developers", "https://developer.android.com/", "Androidアプリの開発者向けの公式ドキュメント。トーストやウィジェットなど、OSの機能の説明に使う。"]], use: "M3を優先する。M3にページがない項目だけ、旧版(M2・M1)やAndroid Developersを使い、そのことを書き添える。" },
                  { name: "W3C", doc: "WCAG 2.2・WAI-ARIA・APG", desc: "Webアクセシビリティの国際標準(WCAG)と関連する文書。", sites: [["WCAG 2.2", "https://www.w3.org/TR/WCAG22/", "Webアクセシビリティの達成基準そのもの(規格の本文)。"], ["Understanding WCAG 2.2(解説書)", "https://www.w3.org/WAI/WCAG22/Understanding/", "達成基準ごとに、意図・具体例・例外を説明するW3Cの解説書。"], ["ARIA Authoring Practices Guide(APG)", "https://www.w3.org/WAI/ARIA/apg/", "メニューやタブなど、よく使うコンポーネントの役割や状態を支援技術に伝える作り方の例(要件ではない)。"]], use: "達成基準は適合の要件として扱う。APGやチュートリアルは実装の参考例で、要件ではない。MDNは「解説」として補足に置く。" },
                  { name: "Nielsen Norman Group", doc: "記事・用語集(UXリサーチ)", desc: "特定の製品に属さない、独立系のユーザビリティ研究機関。", sites: [["Articles", "https://www.nngroup.com/articles/", "ユーザビリティ調査にもとづく記事の一覧。各ページの根拠の多くはここにある。"], ["UI Elements Glossary", "https://www.nngroup.com/articles/ui-elements-glossary/", "UIの要素の名前と意味を短く説明する用語集。"]], use: "調査にもとづく設計の根拠として扱う(適合の基準ではない)。数値は記事に書かれているときだけ載せる。" },
                ].map((x) => (
                  <div key={x.name} style={styles.sourceCard}>
                    <div style={styles.sourceName}>{x.name}</div>
                    <div style={styles.sourceDoc}>{x.doc}</div>
                    <p style={styles.sourceDesc}>{x.desc}</p>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: "#454C78", margin: "6px 0 2px" }}>参考にしているサイト</div>
                    <ul style={{ margin: "0 0 6px", paddingLeft: 16, fontSize: 12, lineHeight: 1.7 }}>
                      {x.sites.map(([l, u, d]) => (<li key={u} style={{ marginBottom: 4 }}><a href={u} target="_blank" rel="noreferrer" style={{ color: "#3A4FCF" }}>{l} ↗</a><div style={{ fontSize: 11.5, color: "#454C78", lineHeight: 1.6 }}>{d}</div></li>))}
                    </ul>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: "#454C78", margin: "4px 0 2px" }}>このサイトでの扱い</div>
                    <p style={{ ...styles.sourceDesc, margin: 0 }}>{x.use}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* サイトの読み方 */}
            <section style={styles.section}>
              <h2 style={styles.h2}>サイトの読み方</h2>
              <h3 style={styles.h3}>読む順番</h3>
              <p style={styles.p}>初めての方は、次の順に読むと全体がつかみやすくなります。</p>
              <ol style={styles.orderList}>
                <li><PageLink to="/principles/comparison">原則比較</PageLink> ― 4系列がそれぞれ何を大事にしているか(根本の考え方)。<PageLink to="/principles/accessibility">アクセシビリティ</PageLink>もここに入ります。</li>
                <li><PageLink to="/tokens/overview">ファウンデーションの思想比較</PageLink> ― 色・文字・余白など、どのコンポーネントにも効く土台の分け方。そこから<PageLink to="/tokens/color">カラー</PageLink>などの各ページへ。</li>
                <li>各コンポーネントのページ ― グループごとの入口から読むと、似たコンポーネントの違いが分かります(<PageLink to="/components/actions/button">ボタン</PageLink>/<PageLink to="/components/selection/overview">Selectionの選び方</PageLink>/<PageLink to="/components/navigation/overview">Navigationの選び方</PageLink>/<PageLink to="/components/containment/overview">オーバーレイの使い分け</PageLink>/<PageLink to="/components/communication/overview">情報伝達の使い分け</PageLink>)。</li>
                <li><PageLink to="/cross-view">タグから見る</PageLink> ― エラー処理・通知など、作業の場面からページを探せます。</li>
              </ol>
              <h3 style={styles.h3}>コンポーネントを選びたいときの近道</h3>
              <p style={styles.p}>どのコンポーネントを使うか迷ったときは、次の5つの使い分けのページから入ると、似たコンポーネントの違いをまとめて比べられます。</p>
              <ul style={styles.orderList}>
                <li><PageLink to="/components/selection/overview">Selectionの選び方</PageLink> ― チェックボックス・ラジオボタン・トグルスイッチ・チップなど、値や項目を選ぶコンポーネント</li>
                <li><PageLink to="/components/navigation/overview">Navigationの選び方</PageLink> ― タブバー・ドロワー・アプリバー・パンくずリストなど、画面や場所を移るためのコンポーネント</li>
                <li><PageLink to="/components/navigation/tabs-vs-segmented">タブとセグメントの使い分け</PageLink> ― 見た目が似ている、表示を切り替える2つのコンポーネント</li>
                <li><PageLink to="/components/containment/overview">オーバーレイの使い分け</PageLink> ― ダイアログ・シート・ドロワー・メニューなど、画面の上に重ねて出すコンポーネント</li>
                <li><PageLink to="/components/communication/overview">情報伝達の使い分け</PageLink> ― ステータスメッセージ・スナックバー・ツールチップ・ローディングなど、利用者に知らせるコンポーネント</li>
              </ul>
              <h3 style={styles.h3}>各コンポーネントのページの構成</h3>
              <p style={styles.p}>各コンポーネントのページは、上から次の順に並んでいます。</p>
              <div style={styles.guideGrid}>
                {[
                  ["サマリー", "タイトルの下の1文と、コンポーネントのイメージ図・目的と役割・よく使われる場面・似たコンポーネントの表。"],
                  ["まず押さえる要点", "サマリーの下に、そのコンポーネントで最初に押さえたい要点を番号付きで並べる。根拠の系列(AI解釈の場合はそう書く)を添える。"],
                  ["意見が分かれる点", "4系列で答えが違う論点。サイズなど図にできるものは図で示す(系列の意見が分かれていないページにはない)。"],
                  ["良い例・悪い例", "見た目で差が分かる内容を、良い例と悪い例の図で示す。4系列で答えが一致するものだけを扱い、根拠を添える(答えが分かれるものは「意見が分かれる点」へ)。"],
                  ["四系列デザインシステム比較", "見出しの下に「AI解釈 ― 総括」(4系列の違いを統合したAIの見解。太字が結論)。続けて、スマートフォンでは系列ごとのカード、PCでは項目を行・系列を列にした比較表。図(デザインイメージ)が先頭。"],
                  ["図の色", "図やカードの色(Apple=オレンジ・Google=ティール・W3C=ゴールド・NN group=紫)は、系列を見分けるための色で、各社の実際の配色ではない。図はすべて概念図。"],
                  ["マーカー", "若草色の下線が付いた太字は、総括で取り上げている違い・共通点。比較表の赤い文字は、「〜しない」「避ける」など強い否定の言い回し。"],
                  ["メモ", "用語の説明や、1系列だけの補足。"],
                  ["参照ページ(公式)", "その内容を確かめられる公式のページ。公式で別のページ・節に分かれている内容は、それぞれリンクする。"],
                  ["関連するページ", "ページの末尾に、関係するコンポーネントやトピックのページを、名前と1文の説明のカードで並べる。"],
                  ["タグ", "原則タグ(POUR)とプロセスタグ(12のくくり)。押すと「タグから見る」で同じタグのページを一覧できる。"],
                ].map(([term, desc]) => (
                  <div key={term} style={styles.guideItem}>
                    <div style={styles.guideTerm}>{term}</div>
                    <div style={styles.guideDesc}>{desc}</div>
                  </div>
                ))}
              </div>
              <h3 style={styles.h3}>単位の関係(pt・dp・px)</h3>
              <p style={styles.p}>3つとも、画面の細かさ(密度)に左右されない「論理的な単位」です。ただし<strong>定義と基準の密度がそれぞれ違うため、数値をそのまま換算できる単位ではありません</strong>。スマートフォンの画面では、1pt・1dp・1pxがおおむね近い大きさで描かれるので、このサイトでは<strong>おおよその大きさを並べて比べる目安</strong>として扱います(AI解釈)。</p>
              <div style={{ overflowX: "auto", marginBottom: 8 }}>
                <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 12.5, color: "#2E3457" }}>
                  <thead><tr>{["単位", "使う系列", "基準", "実際のピクセルとの関係", "出典"].map((h) => (<th key={h} style={{ textAlign: "left", fontSize: 11.5, fontWeight: 700, color: "#565D8A", background: "#F8F9FD", padding: "8px 10px", borderBottom: "1px solid #E1E3F0" }}>{h}</th>))}</tr></thead>
                  <tbody>
                    {[
                      ["pt(ポイント)", "Apple", "@1xの画面で1pt=1ピクセル", "@2xの画面では2ピクセル、@3xでは3ピクセル", ["HIG Images ― Resolution", "https://developer.apple.com/design/human-interface-guidelines/images#Resolution"]],
                      ["dp(密度非依存ピクセル)", "Google(Android)", "160dpiの画面(基準の密度)の1ピクセルにほぼ等しい", "密度に合わせてAndroidが実際のピクセル数に換算する", ["Android Developers ― Use density-independent pixels", "https://developer.android.com/training/multiscreen/screendensities#TaskUseDP"]],
                      ["px(CSSピクセル)", "W3C(Web)", "参照ピクセル(約96dpiの画面を、腕を伸ばした距離で見たときの1ピクセルの見え方)", "高精細な画面では、1pxが複数の実際のピクセルで描かれる(このサイトでは単に「px」と書く)", ["CSS Values and Units ― Absolute lengths", "https://www.w3.org/TR/css-values-4/#absolute-lengths"]],
                    ].map((r) => (
                      <tr key={r[0]}>
                        <td style={{ padding: "8px 10px", borderBottom: "1px solid #EEF0F7", fontWeight: 700, whiteSpace: "nowrap", verticalAlign: "top" }}>{r[0]}</td>
                        {r.slice(1, 4).map((c, i) => (<td key={i} style={{ padding: "8px 10px", borderBottom: "1px solid #EEF0F7", lineHeight: 1.6, verticalAlign: "top" }}>{c}</td>))}
                        <td style={{ padding: "8px 10px", borderBottom: "1px solid #EEF0F7", verticalAlign: "top" }}><a href={r[4][1]} target="_blank" rel="noreferrer" style={{ color: "#3A4FCF", fontSize: 11.5 }}>{r[4][0]} ↗</a></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p style={styles.p}>このため、44pt(Apple)・48dp(Google)・24px(W3C)は、おおよその大きさとして並べて比べられます。厳密な換算ではないので、実際に作るときは各系列の単位のまま確かめてください。NN groupは、多くの場合こうした単位の数値基準を持ちません。</p>

              <h3 style={styles.h3}>用語メモ</h3>
              <div style={styles.guideGrid}>
                {[
                  ["WCAGの文字サイズ(18pt・14pt)", "WCAGの「大きな文字」の18pt・14pt(太字)は印刷の単位で、Webではそれぞれおよそ24px・約18.66px。Appleの18pt(画面の論理単位)とは別の単位。"],
                  ["WCAGのレベル(A・AA・AAA)", "達成基準ごとの適合レベル。A=最低限、AA=多くのガイドラインや調達の要件が参照する水準(求められるレベルは、地域の法律や契約などで変わる)、AAA=より高い水準。番号の先頭の数字は原則(1=知覚可能・2=操作可能・3=理解可能・4=堅牢)。"],
                  ["APG(ARIA Authoring Practices Guide)", "W3Cが公開している、コンポーネントの作り方(キー操作やARIAの使い方)の参考例集。WCAGのような適合の基準ではない。"],
                  ["W3Cの参照ページのバッジ", "「達成基準 A/AA/AAA」=WCAGに適合するために満たす要件とそのレベル。「参考例 APG」=実装の参考例(適合の要件ではない)。「解説 MDN」=Mozillaによる解説(W3Cの文書ではない補足)。"],
                  ["グレーの表記", "記載なし=その系列の公式の文書に書かれていない。数値基準なし=考え方はあるが数値は決めていない。該当なし=その系列にこのコンポーネント・トピックがない。未確認=こちらで確かめられていない。"],
                ].map(([term, desc]) => (
                  <div key={term} style={styles.guideItem}>
                    <div style={styles.guideTerm}>{term}</div>
                    <div style={styles.guideDesc}>{desc}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* 注意点・免責事項 */}
            <section style={styles.section}>
              <h2 style={styles.h2}>注意点・免責事項</h2>
              <ul style={styles.ul}>
                <li>このサイトは各公式ガイドラインの<strong>非公式な要約・比較</strong>です。実装や審査の最終判断には、必ず公式ページ(リンク先)の一次情報を確認してください。</li>
                <li>「AI解釈」は統合的な見解であり、特定のプロジェクトの制約(ブランドガイドライン、対象ユーザーなど)を考慮したものではありません。</li>
                <li>公式ページの内容は更新されることがあります。掲載内容と最新の公式情報が食い違う場合は、公式情報を優先してください。</li>
                <li>本文は要約・言い換えのみで構成し、原文の転載は行っていません。</li>
              </ul>
            </section>

            {/* 運用ルール */}
            <section style={styles.section}>
              <h2 style={styles.h2}>運用ルール</h2>
              <p style={styles.p}>
                内容の更新は<strong>完全自動では行いません</strong>。著作権・正確性の観点から、必ず人の承認を挟みます。
              </p>
              <ol style={styles.ol}>
                <li>年1回程度、各ページのデータと公式URLを再確認する(M3 Expressiveのような大きな更新の発表があったときは、臨時に確認する)</li>
                <li>変更点があれば、その項目だけ書き換えを提案する(変更箇所を明示)</li>
                <li>GitHubの修正用ブランチで直し、プレビューで目視確認する</li>
                <li>「確認しました」と明示的な返答があってから、本番(GitHub Pages)に反映する</li>
              </ol>
              <p style={styles.p}>この更新作業では、レイアウトやコンポーネント構造は変更せず、数値・文章などデータ部分のみを対象とします。</p>
            </section>

            {/* 更新履歴 */}
            <section style={styles.section}>
              <h2 style={styles.h2}>更新履歴</h2>
              {CHANGELOG.map((entry) => (
                <div key={entry.date} style={styles.logGroup}>
                  <div style={styles.logDate}>{entry.date}</div>
                  <ul style={styles.ul}>
                    {entry.entries.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

const styles = {
  page: { background: "#FFFFFF", color: "#171B36", fontFamily: "'Jost', 'Noto Sans JP', sans-serif" },
  layout: { display: "flex", alignItems: "flex-start" },
  main: { flex: 1, minWidth: 0, padding: "28px 20px 60px" },
  inner: { maxWidth: 720, margin: "0 auto" },
  metaRow: {
    display: "flex",
    justifyContent: "space-between",
    fontFamily: "'IBM Plex Mono', monospace",
    fontSize: 11,
    color: "#666D93",
    marginBottom: 14,
  },
  title: {
    fontFamily: "'Unbounded', sans-serif",
    fontSize: 26,
    fontWeight: 600,
    margin: "0 0 4px",
    backgroundImage: "linear-gradient(135deg, #3730A3, #2F6FED)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
    display: "inline-block",
  },
  tagline: { fontSize: 11, color: "#666D93", margin: "0 0 10px" },
  subtitle: { fontSize: 14, lineHeight: 1.8, color: "#2E3457", margin: "0 0 32px" },
  section: { marginBottom: 34 },
  h3: { fontFamily: "'Jost', 'Noto Sans JP', sans-serif", fontSize: 14, fontWeight: 700, margin: "18px 0 10px" },
  h2: { fontFamily: "'Jost', 'Noto Sans JP', sans-serif", fontSize: 18, fontWeight: 700, margin: "0 0 12px" },
  p: { fontSize: 13.5, lineHeight: 1.85, color: "#2E3457", margin: "0 0 10px" },
  ul: { margin: 0, paddingLeft: 20, fontSize: 13.5, lineHeight: 1.85, color: "#2E3457" },
  ol: { margin: "0 0 10px", paddingLeft: 20, fontSize: 13.5, lineHeight: 1.85, color: "#2E3457" },
  orderList: { fontSize: 14, lineHeight: 1.9, color: "#2E3457", margin: "0 0 12px", paddingLeft: 22 },
  guideGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 10 },
  guideItem: { background: "#F8F9FD", border: "1px solid #E1E3F0", borderRadius: 4, padding: "10px 12px" },
  guideTerm: { fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5, fontWeight: 600, color: "#3A4FCF", marginBottom: 4 },
  guideDesc: { fontSize: 12, lineHeight: 1.6, color: "#454C78" },
  sourceGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 10 },
  sourceCard: { background: "#FFFFFF", border: "1px solid #E1E3F0", borderRadius: 4, padding: "12px 14px" },
  sourceName: { fontFamily: "'Jost', 'Noto Sans JP', sans-serif", fontWeight: 700, fontSize: 14 },
  sourceDoc: { fontSize: 11, color: "#666D93", margin: "2px 0 6px" },
  sourceDesc: { fontSize: 12, lineHeight: 1.6, color: "#454C78", margin: 0 },
  logGroup: { marginBottom: 16 },
  logDate: { fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, fontWeight: 600, color: "#171B36", marginBottom: 6 },
};
