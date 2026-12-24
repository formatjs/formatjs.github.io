import{n as e,t}from"./index-DQ_yvHrQ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`Intl.DurationFormat のポリフィルです。`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/intl-durationformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-durationformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-durationformat`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`ecma-402-仕様への準拠`,children:[`ECMA-402 仕様への準拠`,n.jsx(r.a,{className:`header-link`,href:`#ecma-402-仕様への準拠`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このパッケージは `,n.jsx(r.code,{children:`Intl.DurationFormat`}),` を実装しています。テスト済みのカバレッジと既知の制限事項については、`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`適合性レポート`}),`をご覧ください。`]}),`
`,n.jsxs(r.p,{children:[`期間のようなオブジェクトのフィールドには、Number への変換が 1 回だけ適用されます。結果が小数や有限でない値の場合は
`,n.jsx(r.code,{children:`RangeError`}),` がスローされ、BigInt と Symbol の値は `,n.jsx(r.code,{children:`TypeError`}),` をスローします。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`document.all`}),` のようなホストオブジェクトは、`,n.jsx(r.code,{children:`Temporal.Duration.prototype.toLocaleString`}),` を介してフォーマットする場合も含め、オプションや期間のようなオブジェクトのフィールドにおいてオブジェクトとしてのセマンティクスを保持します。`]}),`
`,n.jsx(r.p,{children:`Temporal は DurationFormat の前後どちらで読み込んでもかまいません。互換性のある
Temporal の実装を読み込んだら、その名前空間を登録すると、ブランド付きの期間や
ISO の期間文字列をフォーマットできます。`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`DurationFormat`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`DurationFormat`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`__addTemporalNamespace`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`style`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'PT1H2M3S'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// '1:02:03'`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`FormatJS の Temporal インストーラーは自動的に登録を行います。登録は、Temporal の公開メソッドやゲッターを変更する前に行ってください。フォーマット処理では、取得済みの組み込みオブジェクトが使用されます。`}),`
`,n.jsxs(r.h3,{id:`仕様の詳細`,children:[`仕様の詳細`,n.jsx(r.a,{className:`header-link`,href:`#仕様の詳細`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`TC39 提案`}),`: `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-duration-format/`,children:`Intl.DurationFormat`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`ステージ`}),`: Stage 4（確定済み）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`ECMA-402 のエディション`}),`: 第 12 版（2025 年 6 月）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`仕様のページ`}),`: 57-62`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`-すべての機能を実装済み`,children:[`✅ すべての機能を実装済み`,n.jsx(r.a,{className:`header-link`,href:`#-すべての機能を実装済み`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`コアメソッド`,children:[`コアメソッド`,n.jsx(r.a,{className:`header-link`,href:`#コアメソッド`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(duration)`})}),` - 期間オブジェクトをローカライズされた文字列にフォーマットする`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(duration)`})}),` - 期間をフォーマットし、パートの配列を返す`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - 解決されたフォーマットオプションを返す`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`supportedLocalesOf(locales)`})}),` - どのロケールがサポートされているかを確認する`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`スタイルのオプション`,children:[`スタイルのオプション`,n.jsx(r.a,{className:`header-link`,href:`#スタイルのオプション`,children:`#`})]}),`
`,n.jsx(r.p,{children:`4 つのスタイルの値すべてがサポートされています。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'long'`})}),` - 完全な形式（例: "3 hours, 25 minutes"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'short'`})}),`（デフォルト） - 省略形式（例: "3 hr, 25 min"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'narrow'`})}),` - 最もコンパクトな形式（例: "3h 25m"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'digital'`})}),` - デジタル時計の形式（例: "3:25:00"）`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`期間の単位`,children:[`期間の単位`,n.jsx(r.a,{className:`header-link`,href:`#期間の単位`,children:`#`})]}),`
`,n.jsx(r.p,{children:`10 個の期間フィールドすべてが完全にサポートされています。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`年`}),`（`,n.jsx(r.code,{children:`years`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`月`}),`（`,n.jsx(r.code,{children:`months`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`週`}),`（`,n.jsx(r.code,{children:`weeks`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`日`}),`（`,n.jsx(r.code,{children:`days`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`時`}),`（`,n.jsx(r.code,{children:`hours`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`分`}),`（`,n.jsx(r.code,{children:`minutes`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`秒`}),`（`,n.jsx(r.code,{children:`seconds`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`ミリ秒`}),`（`,n.jsx(r.code,{children:`milliseconds`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`マイクロ秒`}),`（`,n.jsx(r.code,{children:`microseconds`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`ナノ秒`}),`（`,n.jsx(r.code,{children:`nanoseconds`}),`）`]}),`
`]}),`
`,n.jsx(r.p,{children:`各単位は複数のフォーマットスタイルをサポートしています。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'long'`}),`、`,n.jsx(r.code,{children:`'short'`}),`、`,n.jsx(r.code,{children:`'narrow'`}),` - テキストベースの形式`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'numeric'`}),` - 数値形式`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'2-digit'`}),` - 2 桁の数値形式（時、分、秒用）`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`表示の制御`,children:[`表示の制御`,n.jsx(r.a,{className:`header-link`,href:`#表示の制御`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`単位ごとの表示オプションで、値は `,n.jsx(r.code,{children:`'always'`}),` | `,n.jsx(r.code,{children:`'auto'`}),` です。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`yearsDisplay`}),`、`,n.jsx(r.code,{children:`monthsDisplay`}),`、`,n.jsx(r.code,{children:`weeksDisplay`}),`、`,n.jsx(r.code,{children:`daysDisplay`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`hoursDisplay`}),`、`,n.jsx(r.code,{children:`minutesDisplay`}),`、`,n.jsx(r.code,{children:`secondsDisplay`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`millisecondsDisplay`}),`、`,n.jsx(r.code,{children:`microsecondsDisplay`}),`、`,n.jsx(r.code,{children:`nanosecondsDisplay`})]}),`
`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`'auto'`}),` に設定すると、ゼロの値は省略されます。`,n.jsx(r.code,{children:`'always'`}),` に設定すると、ゼロの値も含まれます。`]}),`
`,n.jsxs(r.h4,{id:`その他のオプション`,children:[`その他のオプション`,n.jsx(r.a,{className:`header-link`,href:`#その他のオプション`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`fractionalDigits`})}),` - 小数部の精度を制御（0〜9 桁）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numberingSystem`})}),` - 代替の記数法（50 以上をサポート）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`localeMatcher`})}),` - ロケール解決のアルゴリズム（`,n.jsx(r.code,{children:`'best fit'`}),` または `,n.jsx(r.code,{children:`'lookup'`}),`）`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`使用例`,children:[`使用例`,n.jsx(r.a,{className:`header-link`,href:`#使用例`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`グローバルインポート`,children:[`グローバルインポート`,n.jsx(r.a,{className:`header-link`,href:`#グローバルインポート`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`25`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Digital format`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` digital `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`digital`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`45`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "1:30:45"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// formatToParts`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` parts `,n.jsx(r.span,{className:`token operator`,children:`=`}),` formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatToParts`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "integer", value: "2", unit: "hour"},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "literal", value: " hours, "},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "integer", value: "30", unit: "minute"},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "literal", value: " minutes"}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`グローバルインポートには TypeScript の型宣言が含まれていません。
TypeScript プロジェクトでは、代わりに ES モジュールのインポートを使用することをおすすめします。`}),n.jsx(r.p,{children:`グローバルインポートを使用する場合は、型エラーを防ぐために、対応する型宣言ファイル（.d.ts）を手動でプロジェクトに含める必要があります。`})]}),`
`,n.jsxs(r.h4,{id:`es-モジュール`,children:[`ES モジュール`,n.jsx(r.a,{className:`header-link`,href:`#es-モジュール`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`25`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`インストール`,children:[`インストール`,n.jsx(r.a,{className:`header-link`,href:`#インストール`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-durationformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`要件`,children:[`要件`,n.jsx(r.a,{className:`header-link`,href:`#要件`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:n.jsx(r.code,{children:`Intl.ListFormat`})}),` または`,n.jsx(r.a,{href:`intl-listformat`,children:`ポリフィル`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` または`,n.jsx(r.a,{href:`intl-numberformat`,children:`ポリフィル`}),`。`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`DurationFormat のインスタンスを作成する前に、必要な NumberFormat または ListFormat のポリフィルを読み込んでください。新しいインスタンスがインストール済みのフォーマッターを使用するように、パッケージの `,n.jsx(r.code,{children:`polyfill`}),` または `,n.jsx(r.code,{children:`polyfill-force`}),` のエントリーポイントを使用してください。各インスタンスは、構築時に選択したフォーマッターを保持します。`]}),`
`,n.jsxs(r.h2,{id:`使い方`,children:[`使い方`,n.jsx(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`シンプルな使い方`,children:[`シンプルな使い方`,n.jsx(r.a,{className:`header-link`,href:`#シンプルな使い方`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`動的インポートと機能検出`,children:[`動的インポートと機能検出`,n.jsx(r.a,{className:`header-link`,href:`#動的インポートと機能検出`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`記数法の検証`,children:[`記数法の検証`,n.jsx(r.a,{className:`header-link`,href:`#記数法の検証`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`形式は正しいもののサポートされていない `,n.jsx(r.code,{children:`numberingSystem`}),` オプションは、ロケールでサポートされている記数法にフォールバックします。`,n.jsx(r.code,{children:`RangeError`}),` をスローするのは、形式が不正な Unicode タイプ識別子の場合のみです。`]}),`
`,n.jsxs(r.h2,{id:`期間レコードの検証`,children:[`期間レコードの検証`,n.jsx(r.a,{className:`header-link`,href:`#期間レコードの検証`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`各期間フィールドは、ECMA-402 で定められた順序で 1 回だけ読み取られます。フィールドは、符号が共通する有限の整数に変換できる必要があります。無効な数値フィールドは `,n.jsx(r.code,{children:`RangeError`}),` をスローし、空のレコードは `,n.jsx(r.code,{children:`TypeError`}),` をスローします。年、月、週の絶対値は
`,n.jsx(r.code,{children:`2 ** 32`}),` 未満、正規化された秒の絶対値は `,n.jsx(r.code,{children:`2 ** 53`}),` 未満である必要があります。秒未満の値も、上限の比較に正確に反映されます。`]}),`
`,n.jsxs(r.h2,{id:`組み込みのメタデータ`,children:[`組み込みのメタデータ`,n.jsx(r.a,{className:`header-link`,href:`#組み込みのメタデータ`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`DurationFormat.length`}),` は `,n.jsx(r.code,{children:`0`}),`、`,n.jsx(r.code,{children:`DurationFormat.supportedLocalesOf.length`}),` は `,n.jsx(r.code,{children:`1`}),` です。インスタンスは `,n.jsx(r.code,{children:`Symbol.toStringTag`}),` によって `,n.jsx(r.code,{children:`[object Intl.DurationFormat]`}),` として識別されます。
`,n.jsx(r.code,{children:`resolvedOptions()`}),` は仕様で定められた順序でプロパティを返し、明示的な値が設定されていない場合は
`,n.jsx(r.code,{children:`fractionalDigits`}),` を省略します。`]}),`
`,n.jsxs(r.h2,{id:`負の期間`,children:[`負の期間`,n.jsx(r.a,{className:`header-link`,href:`#負の期間`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`負の期間では、最初に表示される単位にマイナス記号が 1 つだけ付きます。これは先頭がゼロの場合も同様です。英語で `,n.jsx(r.code,{children:`{seconds: -1}`}),` をデジタル形式でフォーマットすると `,n.jsx(r.code,{children:`"-0:00:01"`}),` になります。
`,n.jsx(r.code,{children:`format()`}),` と `,n.jsx(r.code,{children:`formatToParts()`}),` のどちらでも、2 番目以降の単位には符号が付きません。`]}),`
`,n.jsx(r.p,{children:`数値の期間フィールドでは、値が大きくても桁区切り記号は省略されます。時計の区切り文字は、フォーマッターの構築時に解決されたロケールに従います。テキストのスタイルでは、ロケールの桁区切りが保持されます。小数の演算では、入力された各
Number の正確な整数値が保持されます。これには安全な整数の範囲を超える値も含まれます。`}),`
`,n.jsxs(r.p,{children:[`数値の時刻スタイルは、より小さい単位へと引き継がれます。分と秒はデフォルトで表示されたままとなり、それより小さい小数の単位には `,n.jsx(r.code,{children:`auto`}),` が使われます。小数の単位では、`,n.jsx(r.code,{children:`always`}),` の表示を指定したり、後ろにテキストの単位スタイルを続けたりすることはできません。`]}),`
`,n.jsxs(r.p,{children:[`数値で表示される時と秒の間にある 0 分は、`,n.jsx(r.code,{children:`minutesDisplay: "auto"`}),` を指定した場合でも表示されたままとなります。たとえば、`,n.jsx(r.code,{children:`{hours: 1, seconds: 1}`}),` は `,n.jsx(r.code,{children:`"1:00:01"`}),` とフォーマットされます。`]}),`
`,n.jsxs(r.p,{children:[`記数法の解決には、依存先として選択された `,n.jsx(r.code,{children:`Intl.NumberFormat`}),` がサポートする記数法が含まれ、ロケールのデフォルトが先頭に保たれます。サポートの有無はコンストラクターごとに遅延してチェックされます。時刻の区切り文字のデータには、CLDR が提供するすべての記数法の記号レコードが含まれます。`]}),`
`,n.jsxs(r.h3,{id:`temporal-との統合`,children:[`Temporal との統合`,n.jsx(r.a,{className:`header-link`,href:`#temporal-との統合`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このパッケージを読み込む前に Temporal の実装が利用可能な場合、
`,n.jsx(r.code,{children:`format`}),` と `,n.jsx(r.code,{children:`formatToParts`}),` は `,n.jsx(r.code,{children:`Temporal.Duration.from`}),` を介して ISO の期間文字列を受け付けます。
Temporal の期間は取得済みの組み込みゲッターで読み取られるため、後から
`,n.jsx(r.code,{children:`Temporal.Duration.prototype`}),` を変更してもフォーマットには影響しません。通常の期間のようなオブジェクトでは、ECMA-402 のプロパティの読み取り順序が維持されます。`]}),`
`,n.jsxs(r.p,{children:[`Temporal がない場合でも期間のようなオブジェクトは引き続きサポートされますが、期間文字列は
`,n.jsx(r.code,{children:`RangeError`}),` をスローします。この統合は、Temporal 提案による Intl の変更に従っています。`]}),`
`,n.jsxs(r.h2,{id:`rust-hermes-拡張`,children:[`Rust Hermes 拡張`,n.jsx(r.a,{className:`header-link`,href:`#rust-hermes-拡張`,children:`#`})]}),`
`,n.jsx(r.p,{children:`ネイティブ版では、期間の検証、ロケール/オプションの解決、フォーマットを Rust で実装しています。Hermes のファサードは、ゲッターの呼び出し順序、プリミティブへの型変換、レシーバーのブランド、取得済みの Temporal の組み込みオブジェクトを保持します。ソースとバイトコードのインストーラーは同じファクトリーを使用し、どちらもこの TypeScript パッケージと比較されています。`}),`
`,n.jsxs(r.p,{children:[`期間のロケールと時刻の区切り文字のメタデータは静的なままです。ネイティブの NumberFormat と
ListFormat の依存関係は、コンパイル済みの SDK のロケールデータを使用するため、JS の公開フォーマッターのコールバックは必要ありません。インストール、データのフック、Temporal のタイミング、独立したコンシューマーについては、
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes SDK ガイド`}),`をご覧ください。`]}),`
`,n.jsxs(r.h2,{id:`計測されたパフォーマンス`,children:[`計測されたパフォーマンス`,n.jsx(r.a,{className:`header-link`,href:`#計測されたパフォーマンス`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-とネイティブ-javascript`,children:[`TypeScript とネイティブ JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#typescript-とネイティブ-javascript`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`2026-10-31 に Apple M4 Max、macOS arm64、Node 24.14.0 / ICU 78.2 で計測。ソースは `,n.jsx(r.code,{children:`56d15e997`}),`。ウォームアップ済みの 7 ラウンドの中央値です。`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`操作`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS フルヘルパー ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`ネイティブ JS ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（long）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,664`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,675`}),n.jsx(r.td,{style:{textAlign:`right`},children:`31,950`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts（long）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`91,340`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,470`}),n.jsx(r.td,{style:{textAlign:`right`},children:`29,683`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（digital）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`132,696`}),n.jsx(r.td,{style:{textAlign:`right`},children:`176,617`}),n.jsx(r.td,{style:{textAlign:`right`},children:`77,434`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts（digital）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`134,372`}),n.jsx(r.td,{style:{textAlign:`right`},children:`172,715`}),n.jsx(r.td,{style:{textAlign:`right`},children:`65,289`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`184,968`}),n.jsx(r.td,{style:{textAlign:`right`},children:`175,152`}),n.jsx(r.td,{style:{textAlign:`right`},children:`33,707`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS はホストの Intl ヘルパーを使用し、TS フルヘルパーは FormatJS のすべての Intl API をインストールします。モジュールの読み込みとデータの登録は除外されています。構築の行には
`,n.jsx(r.code,{children:`resolvedOptions()`}),` が含まれます。これらはデスクトップでのマイクロベンチマークであり、ネイティブのロケールデータは異なる場合があります。† はノイズの大きい行（ラウンドの最大/最小 > 1.5）を示します。`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`ワークロード、コマンド、生の結果`}),`をご覧ください。`]}),`
`,n.jsxs(r.h3,{id:`rust-コア`,children:[`Rust コア`,n.jsx(r.a,{className:`header-link`,href:`#rust-コア`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Rust コアの操作`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/call`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Rust コア ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（long）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4.084`}),n.jsx(r.td,{style:{textAlign:`right`},children:`244,837`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts（long）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.996`}),n.jsx(r.td,{style:{textAlign:`right`},children:`250,227`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（digital）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.719`}),n.jsx(r.td,{style:{textAlign:`right`},children:`581,591`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts（digital）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.628`}),n.jsx(r.td,{style:{textAlign:`right`},children:`614,293`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.806`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,241,261`})]})]})]}),`
`,n.jsxs(r.p,{children:[`同じマシンとソースリビジョン、最適化された Rust ビルド、ウォームアップ済みの 7 ラウンドで計測。
Rust コアの計測値には Hermes/JSI と JS の境界での処理は含まれず、入力は事前に用意した
Rust の文字列/UTF-16 です。データや API 境界の違いがあるため、TS/ネイティブ JS に対して直接的な高速化を主張することはできません。† はラウンドの最大/最小 > 1.5 を示します。
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`ワークロードの詳細と生の結果`}),`。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};