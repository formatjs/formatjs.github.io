import{n as e,t}from"./index-DwAXQXSD.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`開発者が最新の ECMA-402 Intl API を使えるようにすることは、私たちの目標の 1 つです。そのため、FormatJS は `,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`ECMAScript 公式適合性テストスイート`}),`で徹底的にテストした高品質なポリフィルも複数提供しています。`]}),`
`,(0,n.jsx)(r.p,{children:`現在提供しているポリフィルは次のとおりです。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:`Temporal`}),`（日付、時刻、カレンダー、タイムゾーン）`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Intl.RelativeTimeFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Intl.ListFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Intl.DisplayNames`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-collator`,children:`Intl.Collator`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-localematcher`,children:`Intl.LocaleMatcher`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`}),` (ES2020)`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-segmenter`,children:`Intl.Segmenter`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`Intl.DurationFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-supportedvaluesof`,children:`Intl.supportedValuesOf`})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/polyfills.svg`,alt:`ポリフィルの階層構造`})}),`
`,(0,n.jsxs)(r.h1,{id:`ロケールデータ`,children:[`ロケールデータ`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ロケールデータ`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ポリフィルのデータには `,(0,n.jsx)(r.a,{href:`https://cldr.unicode.org/downloads/cldr-49`,children:`CLDR 49`}),` を使っています。DateTimeFormat、NumberFormat、DisplayNames、ListFormat、RelativeTimeFormat は、それぞれ 657 個のロケールデータファイルを提供します。CLDR 48.2 と比べて、上流で 5 ロケールが追加され、114 ロケールが削除されました。`,(0,n.jsx)(r.code,{children:`locale-data/aa`}),` など、削除されたロケールはインポートできなくなりました。アップグレード時には利用可能なロケールデータファイルを確認してください。ローカライズされた名前やフォーマットパターンも CLDR のリリースに伴って変わる場合があります。`]}),`
`,(0,n.jsx)(r.p,{children:`ロケールスクリプトは、ポリフィルがインストール済みならすぐにデータを登録し、未インストールならインストールまでキューに入れておきます。各スクリプトはデータを一度だけ含み、一時変数のスコープを限定しているため、複数のロケールスクリプトを一緒に読み込めます。`}),`
`,(0,n.jsxs)(r.h1,{id:`数値入力`,children:[`数値入力`,(0,n.jsx)(r.a,{className:`header-link`,href:`#数値入力`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat、RelativeTimeFormat、期間の各フィールド、数値オプションは ECMAScript の Number 変換を使うため、BigInt 入力を受け付けません。NumberFormat と PluralRules のフォーマット対象の値には別の数学的な値への変換処理を使うため、BigInt に対応しています。`}),`
`,(0,n.jsxs)(r.h1,{id:`polyfill-fastlyio-との連携`,children:[`polyfill-fastly.io との連携`,(0,n.jsx)(r.a,{className:`header-link`,href:`#polyfill-fastlyio-との連携`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`基本的な用途では、上記の依存関係を自動的に解決してくれる `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io`}),` または `,(0,n.jsx)(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),` でポリフィルのバンドルを生成することを推奨します。`]}),`
`,(0,n.jsxs)(r.h2,{id:`適合性テスト`,children:[`適合性テスト`,(0,n.jsx)(r.a,{className:`header-link`,href:`#適合性テスト`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`このリポジトリでは、各ポリフィルを個別にインストールした状態と、12 種すべてを一緒にインストールした状態の両方で Test262 を実行します。組み合わせテストでは、単独テストだとネイティブの Intl 実装に処理を委ねてしまうような相互作用も検証できます。`}),`
`,(0,n.jsxs)(r.p,{children:[`組み合わせた状態での回帰チェックには `,(0,n.jsx)(r.code,{children:`bazel test //tools/test262:combined`}),` を実行します。失敗のベースラインをレビュー済みでも、完全に適合しているとは限りません。失敗が 0 件か確認するには、各パッケージの `,(0,n.jsx)(r.code,{children:`test262-strict`}),` ターゲットまたは `,(0,n.jsx)(r.code,{children:`//tools/test262:combined-<polyfill>-strict`}),` を使ってください。件数と残っている失敗は `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:(0,n.jsx)(r.code,{children:`knowledge-base/014-test262-conformance.md`})}),` で追跡しています。`]}),`
`,(0,n.jsx)(r.p,{children:`組み合わせテストスイートでは、テストハーネスのワーカーを 4 つ使い、それに見合う CPU を予約します。これにより、テストごとのプロセス分離を保ち、対象テストを省かずに、スイート全体を CI の制限時間内に実行できます。`}),`
`,(0,n.jsx)(r.p,{children:`Test262 の前処理では、上流のロケールメタデータに対応する共有ロケールフィクスチャを読み込みます。これには全ポリフィルを一緒にインストールしたときに使われる依存関係も含まれます。`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};