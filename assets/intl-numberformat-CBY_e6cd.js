import{n as e,t}from"./index-sfqAyFaO.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`ESNext の `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` と `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString`,children:n.jsx(r.code,{children:`Number.prototype.toLocaleString`})}),` のポリフィルです。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-numberformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-numberformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-numberformat`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`ecma-402-仕様への準拠`,children:[`ECMA-402 仕様への準拠`,n.jsx(r.a,{className:`header-link`,href:`#ecma-402-仕様への準拠`,children:`#`})]}),`
`,n.jsx(r.p,{children:`プライベートスロットへのアクセスと標準の数値パターンのキャッシュには、モジュールの読み込み時に取得した
WeakMap の操作が使われます。`}),`
`,n.jsxs(r.p,{children:[`このパッケージは `,n.jsx(r.code,{children:`Intl.NumberFormat`}),` を実装しています。テスト済みのカバレッジと既知の制限事項については、`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`適合性レポート`}),`をご覧ください。`]}),`
`,n.jsxs(r.p,{children:[`単一の値に対する `,n.jsx(r.code,{children:`formatToParts`}),` の結果には、書き込み可能、列挙可能、設定可能な独自のデータプロパティ `,n.jsx(r.code,{children:`type`}),` と `,n.jsx(r.code,{children:`value`}),` を持つ新しいオブジェクトが含まれます。`]}),`
`,n.jsxs(r.h3,{id:`-すべての機能を実装済み`,children:[`✅ すべての機能を実装済み`,n.jsx(r.a,{className:`header-link`,href:`#-すべての機能を実装済み`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`コアメソッド`,children:[`コアメソッド`,n.jsx(r.a,{className:`header-link`,href:`#コアメソッド`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(number)`})}),` - 単一の数値をフォーマットする`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(number)`})}),` - 数値をフォーマットし、パートの配列を返す`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRange(start, end)`})}),` - 数値の範囲をフォーマットする（`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`NumberFormat v3`}),`）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRangeToParts(start, end)`})}),` - 数値の範囲をフォーマットし、各パートの由来を示す情報を付けてパートの配列を返す`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - 解決されたフォーマットオプションを返す`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`レガシーなコンストラクター呼び出し`,children:[`レガシーなコンストラクター呼び出し`,n.jsx(r.a,{className:`header-link`,href:`#レガシーなコンストラクター呼び出し`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`NumberFormat.prototype`}),` を継承したレシーバーで `,n.jsx(r.code,{children:`NumberFormat.call(receiver, locales, options)`}),` を呼び出すと、隠れたフォーマッターを持つそのレシーバーが返されます。その `,n.jsx(r.code,{children:`format`}),` と `,n.jsx(r.code,{children:`resolvedOptions`}),` メソッドは、隠れたフォーマッターを使用します。
`,n.jsx(r.code,{children:`formatToParts`}),`、`,n.jsx(r.code,{children:`formatRange`}),`、`,n.jsx(r.code,{children:`formatRangeToParts`}),` は初期化済みのフォーマッターを必要とするため、これらのラッパーで呼び出すと例外がスローされます。レガシーな初期化を繰り返した場合も例外がスローされます。初期化済みのフォーマッターを呼び出した場合は、元のオプションが保持されます。`]}),`
`,n.jsx(r.p,{children:`インストールされる Number と BigInt のロケールメソッドは、それぞれの型のプリミティブとボックス化された値を受け付けます。レシーバーが無効な場合は、オプションが読み取られる前に例外がスローされます。`}),`
`,n.jsxs(r.h4,{id:`フォーマットのスタイル`,children:[`フォーマットのスタイル`,n.jsx(r.a,{className:`header-link`,href:`#フォーマットのスタイル`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'decimal'`})}),` - 通常の数値形式（デフォルト）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'currency'`})}),` - 通貨の形式（例: "$1,234.56"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'percent'`})}),` - パーセントの形式（例: "12.34%"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'unit'`})}),` - 単位の形式（例: "12.34 meters"）`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`numberformat-v3-の機能`,children:[`NumberFormat v3 の機能`,n.jsx(r.a,{className:`header-link`,href:`#numberformat-v3-の機能`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`Intl.NumberFormat v3 提案`}),`のすべての機能が実装されています。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`1. formatRange と formatRangeToParts`})}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` nf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token number`,children:`200`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "$100.00 – $200.00"`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`2. 拡張された useGrouping`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'always'`}),` - 常に桁区切り記号を使用する`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),`（デフォルト） - ロケールに基づいて桁区切りを使用する`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'min2'`}),` - 2 桁以上ある場合にのみ桁区切りを行う`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`false`}),` - 桁区切りを使用しない`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`3. 包括的な丸めオプション`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingIncrement`}),` - 特定の増分（1、2、5、10、20、25、50、100 など）で丸める`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingMode`}),` - 9 種類の丸めモード:`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'ceil'`}),`、`,n.jsx(r.code,{children:`'floor'`}),`、`,n.jsx(r.code,{children:`'expand'`}),`、`,n.jsx(r.code,{children:`'trunc'`}),`、`,n.jsx(r.code,{children:`'halfCeil'`}),`、`,n.jsx(r.code,{children:`'halfFloor'`}),`、`,n.jsx(r.code,{children:`'halfExpand'`}),`、`,n.jsx(r.code,{children:`'halfTrunc'`}),`、`,n.jsx(r.code,{children:`'halfEven'`})]}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingPriority`}),` - 有効桁数と小数桁数のどちらで丸めるかを制御する`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),`、`,n.jsx(r.code,{children:`'morePrecision'`}),`、`,n.jsx(r.code,{children:`'lessPrecision'`})]}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`trailingZeroDisplay`}),` - 末尾のゼロを制御する`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),`（デフォルト）、`,n.jsx(r.code,{children:`'stripIfInteger'`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`4. 文字列の 10 進数のサポート`})}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Preserve precision for very large/small numbers`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'12345678901234567890'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`5. 拡張された signDisplay`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),`（デフォルト）、`,n.jsx(r.code,{children:`'always'`}),`、`,n.jsx(r.code,{children:`'never'`}),`、`,n.jsx(r.code,{children:`'exceptZero'`}),`、`,n.jsx(r.code,{children:`'negative'`})]}),`
`]}),`
`,n.jsxs(r.h4,{id:`末尾のゼロの保持stage-3`,children:[`末尾のゼロの保持（Stage 3）`,n.jsx(r.a,{className:`header-link`,href:`#末尾のゼロの保持stage-3`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://tc39.es/proposal-intl-keep-trailing-zeros/`,children:`Keep trailing zeros のドラフト`}),`を実装しています。数値の文字列は、設定された桁数の制限内でその精度を保持します。科学表記と工学表記では、正確な 10 進数の値を使って指数を選択します。
Number と BigInt の入力は、既存の動作のままです。`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` nf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.00'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.00"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.0000'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.000" (default maximumFractionDigits: 3)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.0'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'1.00'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.0–1.00"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`trailingZeroDisplay`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'stripToMinimum'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'1.00'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1"`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`stripToMinimum`}),` は、設定された最小の小数桁数/有効桁数を超える、入力の末尾のゼロを取り除きます。`,n.jsx(r.code,{children:`stripIfInteger`}),` は、丸めた結果が整数の場合にのみ小数部を取り除きます。入力文字列の指数表記も入力の精度を保持します。`,n.jsx(r.code,{children:`nf.format('1.20e1')`}),` は `,n.jsx(r.code,{children:`"12.0"`}),` を返します。これは Stage 3 の提案であるため、`,n.jsx(r.code,{children:`shouldPolyfill(locale)`}),` はデフォルトではこの機能を要求しません。ネイティブのサポートが欠けているかどうかを検出するには `,n.jsx(r.code,{children:`shouldPolyfill(locale, {stage3: true})`}),` を渡すか、
`,n.jsx(r.code,{children:`@formatjs/intl-numberformat/polyfill-force.js`}),` をインポートしてください。`]}),`
`,n.jsxs(r.h4,{id:`表記のスタイル`,children:[`表記のスタイル`,n.jsx(r.a,{className:`header-link`,href:`#表記のスタイル`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'standard'`})}),` - 通常の表記（デフォルト）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'scientific'`})}),` - 科学表記（例: "1.234E3"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'engineering'`})}),` - 工学表記（例: "1.234E3"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'compact'`})}),` - コンパクト表記（例: "1.2K"、"1.2M"）`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`compactDisplay`}),`: `,n.jsx(r.code,{children:`'short'`}),` または `,n.jsx(r.code,{children:`'long'`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`コンパクト表記でも、パーセント記号と通貨/会計の形式は保持されます。
`,n.jsx(r.code,{children:`useGrouping`}),` も引き続き適用されます。パーセントのパートは `,n.jsx(r.code,{children:`percentSign`}),` のままです。ネイティブの ICU のレイアウトには、
ECMA-402 の現在のモデルと異なるものがあります。`,n.jsx(r.a,{href:`https://github.com/tc39/ecma402/pull/1117`,children:`仕様の PR #1117`}),` をご覧ください。`]}),`
`,n.jsxs(r.h4,{id:`通貨のオプション`,children:[`通貨のオプション`,n.jsx(r.a,{className:`header-link`,href:`#通貨のオプション`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`currencyDisplay`}),`: `,n.jsx(r.code,{children:`'symbol'`}),`、`,n.jsx(r.code,{children:`'narrowSymbol'`}),`、`,n.jsx(r.code,{children:`'code'`}),`、`,n.jsx(r.code,{children:`'name'`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`currencySign`}),`: `,n.jsx(r.code,{children:`'standard'`}),`、`,n.jsx(r.code,{children:`'accounting'`})]}),`
`,n.jsx(r.li,{children:`ISO 4217 のすべての通貨コードをサポート（150 以上の通貨）`}),`
`]}),`
`,n.jsxs(r.h4,{id:`単位のサポート`,children:[`単位のサポート`,n.jsx(r.a,{className:`header-link`,href:`#単位のサポート`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`ECMA-402 で認められた 45 個の単位`}),`すべてが完全にサポートされています。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`デジタル（11 単位）`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`bit`}),`、`,n.jsx(r.code,{children:`byte`}),`、`,n.jsx(r.code,{children:`kilobit`}),`、`,n.jsx(r.code,{children:`kilobyte`}),`、`,n.jsx(r.code,{children:`megabit`}),`、`,n.jsx(r.code,{children:`megabyte`}),`、`,n.jsx(r.code,{children:`gigabit`}),`、`,n.jsx(r.code,{children:`gigabyte`}),`、`,n.jsx(r.code,{children:`terabit`}),`、`,n.jsx(r.code,{children:`terabyte`}),`、`,n.jsx(r.code,{children:`petabyte`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`期間（10 単位）`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`year`}),`、`,n.jsx(r.code,{children:`month`}),`、`,n.jsx(r.code,{children:`week`}),`、`,n.jsx(r.code,{children:`day`}),`、`,n.jsx(r.code,{children:`hour`}),`、`,n.jsx(r.code,{children:`minute`}),`、`,n.jsx(r.code,{children:`second`}),`、`,n.jsx(r.code,{children:`millisecond`}),`、`,n.jsx(r.code,{children:`microsecond`}),`、`,n.jsx(r.code,{children:`nanosecond`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`長さ（9 単位）`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`centimeter`}),`、`,n.jsx(r.code,{children:`meter`}),`、`,n.jsx(r.code,{children:`kilometer`}),`、`,n.jsx(r.code,{children:`millimeter`}),`、`,n.jsx(r.code,{children:`foot`}),`、`,n.jsx(r.code,{children:`inch`}),`、`,n.jsx(r.code,{children:`yard`}),`、`,n.jsx(r.code,{children:`mile`}),`、`,n.jsx(r.code,{children:`mile-scandinavian`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`質量（5 単位）`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`gram`}),`、`,n.jsx(r.code,{children:`kilogram`}),`、`,n.jsx(r.code,{children:`ounce`}),`、`,n.jsx(r.code,{children:`pound`}),`、`,n.jsx(r.code,{children:`stone`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`体積（4 単位）`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`liter`}),`、`,n.jsx(r.code,{children:`milliliter`}),`、`,n.jsx(r.code,{children:`gallon`}),`、`,n.jsx(r.code,{children:`fluid-ounce`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`面積（2 単位）`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`acre`}),`、`,n.jsx(r.code,{children:`hectare`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`温度（2 単位）`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`celsius`}),`、`,n.jsx(r.code,{children:`fahrenheit`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`角度（1 単位）`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`degree`})}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`濃度（1 単位）`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`percent`})}),`
`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`複合単位`}),`もサポートされています（例: `,n.jsx(r.code,{children:`'meter-per-second'`}),`、`,n.jsx(r.code,{children:`'kilogram-per-square-meter'`}),`）`]}),`
`,n.jsxs(r.h4,{id:`単位の表示オプション`,children:[`単位の表示オプション`,n.jsx(r.a,{className:`header-link`,href:`#単位の表示オプション`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'long'`}),` - 単位の完全な名前（例: "12.34 meters"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'short'`}),` - 単位の省略形（例: "12.34 m"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'narrow'`}),` - 最もコンパクトな形式（例: "12.34m"）`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`使用例`,children:[`使用例`,n.jsx(r.a,{className:`header-link`,href:`#使用例`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`グローバルインポート`,children:[`グローバルインポート`,n.jsx(r.a,{className:`header-link`,href:`#グローバルインポート`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` currency `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currencySign`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'accounting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`currency`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`-`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Unit formatting`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` unit `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'unit'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`unit`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilometer-per-hour'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`unitDisplay`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`unit`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "100 kilometers per hour"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Rounding with increment`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` rounded `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`roundingIncrement`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`5`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minimumFractionDigits`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`maximumFractionDigits`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`rounded`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`10.03`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "$10.05" (rounded to nearest 0.05)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Format range`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` range `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'percent'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`range`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`0.2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token number`,children:`0.3`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "20% – 30%"`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`グローバルインポートには TypeScript の型宣言が含まれていません。
TypeScript プロジェクトでは、代わりに ES モジュールのインポートを使用することをおすすめします。`}),n.jsx(r.p,{children:`グローバルインポートを使用する場合は、型エラーを防ぐために、対応する型宣言ファイル（.d.ts）を手動でプロジェクトに含める必要があります。`})]}),`
`,n.jsxs(r.h4,{id:`es-モジュール`,children:[`ES モジュール`,n.jsx(r.a,{className:`header-link`,href:`#es-モジュール`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` currency `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currencySign`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'accounting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`currency`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`-`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`インストール`,children:[`インストール`,n.jsx(r.a,{className:`header-link`,href:`#インストール`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-numberformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`要件`,children:[`要件`,n.jsx(r.a,{className:`header-link`,href:`#要件`,children:`#`})]}),`
`,n.jsx(r.p,{children:`このパッケージには次の機能が必要です。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`コンストラクターの動作のための、ネイティブの `,n.jsx(r.code,{children:`Proxy`}),` のサポート。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` または`,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`ポリフィル`})]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:n.jsx(r.code,{children:`Intl.Locale`})}),` または`,n.jsx(r.a,{href:`intl-locale`,children:`ポリフィル`}),`。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:n.jsx(r.code,{children:`Intl.PluralRules`})}),` または`,n.jsx(r.a,{href:`intl-pluralrules`,children:`ポリフィル`}),`。`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`機能`,children:[`機能`,n.jsx(r.a,{className:`header-link`,href:`#機能`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ES2020 Internationalization API 仕様 (`,n.jsx(r.a,{href:`https://tc39.es/ecma402`,children:`https://tc39.es/ecma402`}),`) のすべての機能。`]}),`
`,n.jsxs(r.p,{children:[`CLDR の数字ベースの記数法は、`,n.jsx(r.code,{children:`numberingSystem`}),`
オプションまたはロケールの `,n.jsx(r.code,{children:`nu`}),` 拡張でサポートされています。フォーマットには、各記数法の数字、記号、ロケールのパターンが使われます。これには Adlam のような補助面の数字も含まれます。`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`NumberFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`numberingSystem`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'adlm'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`12345.67`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '𞥑𞥒,𞥓𞥔𞥕.𞥖𞥗'`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`使い方`,children:[`使い方`,n.jsx(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`polyfill-fastlyio-経由`,children:[`polyfill-fastly.io 経由`,n.jsx(r.a,{className:`header-link`,href:`#polyfill-fastlyio-経由`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io の URL ビルダー`}),`を使うと、`,n.jsx(r.code,{children:`Intl.NumberFormat`}),` 用のポリフィルの script タグを作成できます。デフォルトでは、作成された URL にはロケールデータが含まれていません。ロケールデータを追加するには、`,n.jsx(r.code,{children:`Intl.NumberFormat.~locale.<locale>`}),` と、必要なポリフィルのロケールデータを機能のリストに追加してください。例:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Intl.PluralRules`}),` もポリフィルする必要がある場合は、次のようにします。`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en,Intl.PluralRules.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`シンプルな使い方`,children:[`シンプルな使い方`,n.jsx(r.a,{className:`header-link`,href:`#シンプルな使い方`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`動的インポートと機能検出`,children:[`動的インポートと機能検出`,n.jsx(r.a,{className:`header-link`,href:`#動的インポートと機能検出`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`shouldPolyfill()`}),` は、ロケールのクエリ、範囲のフォーマット、パートのフォーマットに対するネイティブのサポートをチェックします。ホストの検査で例外がスローされた場合も、ポリフィルが選択されます。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`@formatjs/intl-numberformat/locale-data/`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`.js`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`サポートされている単位`,children:[`サポートされている単位`,n.jsx(r.a,{className:`header-link`,href:`#サポートされている単位`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`単純な単位`,children:[`単純な単位`,n.jsx(r.a,{className:`header-link`,href:`#単純な単位`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`現在、`,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-issanctionedsimpleunitidentifier`,children:`仕様`}),`では、認められた単位のリストが次のように定義されています。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Unit`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'acre'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'bit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'byte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'celsius'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'centimeter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'day'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'degree'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'fahrenheit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'fluid-ounce'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'foot'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gallon'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gigabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gigabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gram'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'hectare'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'hour'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'inch'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilobit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilobyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilogram'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilometer'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'liter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'megabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'megabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'meter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'microsecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'mile'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'mile-scandinavian'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'millimeter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'milliliter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'millisecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'minute'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'month'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'nanosecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'ounce'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'percent'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'petabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'pound'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'second'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'stone'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'terabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'terabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'week'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'yard'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'year'`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`複合単位`,children:[`複合単位`,n.jsx(r.a,{className:`header-link`,href:`#複合単位`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`X-per-Y`}),` という単位を指定できます。ここで `,n.jsx(r.code,{children:`X`}),` と `,n.jsx(r.code,{children:`Y`}),` は認められた単純な単位です（例: `,n.jsx(r.code,{children:`kilometer-per-hour`}),`）。ライブラリは、この複合単位をフォーマットするために最適なローカライズ済みのパターンを選択します。`]}),`
`,n.jsxs(r.h2,{id:`記数法の検証`,children:[`記数法の検証`,n.jsx(r.a,{className:`header-link`,href:`#記数法の検証`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`形式は正しいもののサポートされていない `,n.jsx(r.code,{children:`numberingSystem`}),` オプションは、ロケールでサポートされている記数法にフォールバックします。`,n.jsx(r.code,{children:`RangeError`}),` をスローするのは、形式が不正な Unicode タイプ識別子の場合のみです。`]}),`
`,n.jsxs(r.h2,{id:`呼び出し可能なオプション`,children:[`呼び出し可能なオプション`,n.jsx(r.a,{className:`header-link`,href:`#呼び出し可能なオプション`,children:`#`})]}),`
`,n.jsx(r.p,{children:`オプションには、フォーマット用のプロパティを持つ関数オブジェクトも指定できます。コンストラクターは、関数を呼び出さずにそれらのプロパティを読み取ります。`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` options `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Object`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`assign`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`maximumFractionDigits`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`NumberFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` options`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1.234`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// '1.23'`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`適合性テスト`,children:[`適合性テスト`,n.jsx(r.a,{className:`header-link`,href:`#適合性テスト`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`リポジトリの `,n.jsx(r.code,{children:`:test262`}),` ターゲットは、アップストリームのテストを実行し、明示的な既知の失敗のベースラインと照合します。ベースラインのチェックが成功しても、すべてのテストに合格したことを意味するわけではありません。失敗ゼロを必須とするには、`,n.jsx(r.code,{children:`bazel test //packages/intl-numberformat:test262-strict`}),` を実行します。どちらのモードでも、成功した実行数と失敗した実行数が別々に報告されます。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`signDisplay: "exceptZero"`}),` では、NaN に符号は付きません（英語では `,n.jsx(r.code,{children:`"NaN"`}),`）。
`,n.jsx(r.code,{children:`signDisplay: "always"`}),` では、引き続きプラス記号が付きます（`,n.jsx(r.code,{children:`"+NaN"`}),`）。`]}),`
`,n.jsxs(r.h3,{id:`範囲の引数`,children:[`範囲の引数`,n.jsx(r.a,{className:`header-link`,href:`#範囲の引数`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatRange(start, end)`}),` と `,n.jsx(r.code,{children:`formatRangeToParts(start, end)`}),` には、両方の端点が必要です。端点が欠けているか `,n.jsx(r.code,{children:`undefined`}),` の場合は、どちらの値も変換される前に `,n.jsx(r.code,{children:`TypeError`}),` がスローされます。
NaN の端点は `,n.jsx(r.code,{children:`RangeError`}),` をスローします。`]}),`
`,n.jsxs(r.p,{children:[`フォーマットメソッドは、Symbol に変換されるオブジェクトを含め、Symbol の値に対して `,n.jsx(r.code,{children:`TypeError`}),` をスローします。無効な数値文字列は、引き続き NaN としてフォーマットされます。`]}),`
`,n.jsxs(r.h3,{id:`オプションの検証`,children:[`オプションの検証`,n.jsx(r.a,{className:`header-link`,href:`#オプションの検証`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`単位の識別子は大文字と小文字を区別します。`,n.jsx(r.code,{children:`mile`}),` は有効ですが、`,n.jsx(r.code,{children:`MILE`}),` は `,n.jsx(r.code,{children:`RangeError`}),` をスローします。これは選択したスタイルが単位を表示しない場合も同様です。サポートされていない丸めの増分も `,n.jsx(r.code,{children:`RangeError`}),` をスローします。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`microsecond`}),` と `,n.jsx(r.code,{children:`nanosecond`}),` はサポートされている単位であり、複合単位や
`,n.jsx(r.code,{children:`Intl.supportedValuesOf("unit")`}),` のリストでも使用できます。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`und`}),` のロケールデータを読み込んでも、既存の英語のデータは保持されます。ルートのパターンは、登録の順序に関係なく、言語固有のパターンとは別に保持されます。`]}),`
`,n.jsxs(r.h3,{id:`組み込みのメソッド`,children:[`組み込みのメソッド`,n.jsx(r.a,{className:`header-link`,href:`#組み込みのメソッド`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`NumberFormat のメソッドは呼び出し可能ですが、`,n.jsx(r.code,{children:`new`}),` で構築することはできません。独自の `,n.jsx(r.code,{children:`prototype`}),` プロパティはありません。`]}),`
`,n.jsxs(r.h3,{id:`丸めの優先順位`,children:[`丸めの優先順位`,n.jsx(r.a,{className:`header-link`,href:`#丸めの優先順位`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`roundingPriority`}),` は、末尾のゼロを取り除く前に丸めの精度を比較します。
`,n.jsx(r.code,{children:`minimumSignificantDigits: 2`}),` と `,n.jsx(r.code,{children:`minimumFractionDigits: 2`}),` を指定して `,n.jsx(r.code,{children:`1`}),` をフォーマットすると、
`,n.jsx(r.code,{children:`"morePrecision"`}),` では `,n.jsx(r.code,{children:`"1.0"`}),`、`,n.jsx(r.code,{children:`"lessPrecision"`}),` では `,n.jsx(r.code,{children:`"1.00"`}),` になります。`]}),`
`,n.jsxs(r.h3,{id:`レシーバーの検証`,children:[`レシーバーの検証`,n.jsx(r.a,{className:`header-link`,href:`#レシーバーの検証`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`フォーマットメソッドには、初期化済みの NumberFormat のレシーバーが必要です。プレーンなオブジェクト、
NumberFormat.prototype を継承したオブジェクト、インスタンスをラップしたプロキシは、引数の変換前に
`,n.jsx(r.code,{children:`TypeError`}),` をスローします。実際のインスタンスのプロトタイプを変更しても、内部のブランドは失われません。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`resolvedOptions()`}),` は、`,n.jsx(r.code,{children:`trailingZeroDisplay`}),` より前に `,n.jsx(r.code,{children:`roundingPriority`}),` が来るなど、仕様で定められた順序でプロパティを返します。`]}),`
`,n.jsx(r.p,{children:`内部の複数形の選択には null プロトタイプを持つオプションが使われるため、継承されたオプションのゲッターが NumberFormat や、それを利用する RelativeTimeFormat に影響することはありません。`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`useGrouping: "auto"`}),` は、CLDR で定められた桁区切りに必要な最小桁数に従います。ポーランド語の 4 桁の数値は桁区切りされませんが、`,n.jsx(r.code,{children:`"always"`}),` を指定すれば引き続き桁区切りが行われます。`]}),`
`,n.jsxs(r.p,{children:[`ロケールデータは、英語の `,n.jsx(r.code,{children:`en-US`}),` のような CLDR のデフォルトコンテンツのバリアントを登録します。地域のデータを読み込んでも、明示的に読み込んだ言語のデータは保持されます。`]}),`
`,n.jsxs(r.p,{children:[`数値の範囲では、ロケール固有の区切り文字が保持されます。共通の接辞は
`,n.jsx(r.code,{children:`formatRangeToParts`}),` によって `,n.jsx(r.code,{children:`shared`}),` とラベル付けされ、端点ごとに異なる符号は別々に保持されます。`]}),`
`,n.jsxs(r.p,{children:[`両端の値が同じ表示になる範囲では、ロケールに応じた「おおよそ」の記号が使われます。たとえば英語では `,n.jsx(r.code,{children:`~$3`}),` です。その位置はロケールの符号パターンに従います。`]}),`
`,n.jsx(r.p,{children:`符号が一致する場合は、範囲全体で通貨や単位の接辞を共有できます。符号が混在する場合は別々に保持されます。`}),`
`,n.jsxs(r.h2,{id:`ロケールパターンの前処理`,children:[`ロケールパターンの前処理`,n.jsx(r.a,{className:`header-link`,href:`#ロケールパターンの前処理`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`生成されるロケールバンドルには、Rust SDK と共有する、準備済みの数値パターンが含まれます。準備済みのパターンを含まない既存のロケールのペイロードも、引き続き
`,n.jsx(r.code,{children:`NumberFormat.__addLocaleData()`}),` でサポートされます。ロケールごとのインポートは、引き続きツリーシェイキングが可能です。`]}),`
`,n.jsxs(r.h2,{id:`rust-hermes-拡張`,children:[`Rust Hermes 拡張`,n.jsx(r.a,{className:`header-link`,href:`#rust-hermes-拡張`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`実験的な `,n.jsx(r.code,{children:`formatjs_intl_numberformat`}),` クレートは、TypeScript のポリフィルと同じ生成済みの CLDR データを使用して、フォーマット、パート、範囲、解決されたオプションを実装しています。
decimal、percent、currency、unit の各スタイルをサポートし、コンパクト表記、科学表記、工学表記にも対応しています。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes Intl SDK`}),` は、選択したロケールデータを
Rust にコンパイルします。独自の Rust プロバイダーを使う場合は、`,n.jsx(r.code,{children:`//crates/intl_numberformat:locale_data`}),` をビルドし、
`,n.jsx(r.code,{children:`Registry::add_locale_data`}),` を使用してください。コンパイルされていないレジストリは空の状態で始まります。代替のパックが登録されても、既存のフォーマッターはそのロケールレコードを保持します。
`,n.jsx(r.code,{children:`add_unit_data`}),` は、共有の単位パターンを明示的に更新します。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Registry::create`}),` は、ロケールタグと型付きのオプションを受け付けます。フォーマットメソッドは、ホストで正規化された ToIntlMathematicalValue の文字列を受け付け、BigInt の整数を正確に保持します。
Hermes のファサードは、観測可能な JavaScript の型変換とオプションのゲッターの順序を処理します。所有権を持つ C ABI は、ロケールの解決を後続のフォーマットオプションとは別に取得するため、レジストリの置き換えや破棄が行われても既存のインスタンスは保持されます。
SDK のターゲット `,n.jsx(r.code,{children:`:numberformat`}),` をリンクし、正規化の後に `,n.jsx(r.code,{children:`formatjs::installNumberFormat`}),` を呼び出してください。事前コンパイルのセットアップでは、`,n.jsx(r.code,{children:`js/38-IntlNumberFormat.js`}),` と、セットアップオブジェクトを受け取るインストーラーのオーバーロードを使用します。ランタイムで明示的に上書きする場合は、
`,n.jsx(r.code,{children:`Intl.NumberFormat.__addLocaleData(jsonText)`}),` を使用してください。これらは独自の複数形ルールを持つため、
JS の PluralRules をインストールする必要はありません。SDK には、Linux/macOS 向けのアーカイブ、公開ヘッダー、アダプターのソース、型付きの独立したコンシューマーのスモークテストが含まれます。
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes SDK ガイド`}),`をご覧ください。`]}),`
`,n.jsx(r.p,{children:`科学表記の指数には、仮数部の丸めの増分とは関係なく、ローカライズされた数字が使われます。通貨名の翻訳が欠けている場合は、通貨コードにフォールバックします。`}),`
`,n.jsxs(r.h2,{id:`計測されたパフォーマンス`,children:[`計測されたパフォーマンス`,n.jsx(r.a,{className:`header-link`,href:`#計測されたパフォーマンス`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-とネイティブ-javascript`,children:[`TypeScript とネイティブ JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#typescript-とネイティブ-javascript`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`2026-10-31 に Apple M4 Max、macOS arm64、Node 24.14.0 / ICU 78.2 で計測。ソースは `,n.jsx(r.code,{children:`56d15e997`}),`。ウォームアップ済みの 7 ラウンドの中央値です。`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`操作`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS フルヘルパー ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`ネイティブ JS ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（10 進数）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,599,170`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,587,734`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,831,639`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,485,792`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,448,501`}),n.jsx(r.td,{style:{textAlign:`right`},children:`830,322`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`585,925`}),n.jsx(r.td,{style:{textAlign:`right`},children:`584,530`}),n.jsx(r.td,{style:{textAlign:`right`},children:`63,138`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`621,251`}),n.jsx(r.td,{style:{textAlign:`right`},children:`627,891`}),n.jsx(r.td,{style:{textAlign:`right`},children:`55,439`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`時間の値 x60`}),n.jsx(r.td,{style:{textAlign:`right`},children:`79,629`}),n.jsx(r.td,{style:{textAlign:`right`},children:`80,705`}),n.jsx(r.td,{style:{textAlign:`right`},children:`98,065`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（通貨）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,212,590`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,200,218`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,460,517`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（単位）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`847,284`}),n.jsx(r.td,{style:{textAlign:`right`},children:`510,565`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,103,808`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（パーセント）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,484,939`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,473,882`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,439,826`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（科学表記）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`821,324`}),n.jsx(r.td,{style:{textAlign:`right`},children:`831,359`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,729,988`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（コンパクト表記）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`320,403`}),n.jsx(r.td,{style:{textAlign:`right`},children:`271,129`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,385,488`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（有効桁数）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`728,792`}),n.jsx(r.td,{style:{textAlign:`right`},children:`760,763`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,430,845`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`414,271`}),n.jsx(r.td,{style:{textAlign:`right`},children:`388,558`}),n.jsx(r.td,{style:{textAlign:`right`},children:`212,664`})]})]})]}),`
`,n.jsxs(r.p,{children:[`TS はホストの Intl ヘルパーを使用し、TS フルヘルパーは FormatJS のすべての Intl API をインストールします。モジュールの読み込みとデータの登録は除外されています。構築の行には
`,n.jsx(r.code,{children:`resolvedOptions()`}),` が含まれます。これらはデスクトップでのマイクロベンチマークであり、ネイティブのロケールデータは異なる場合があります。† はノイズの大きい行（ラウンドの最大/最小 > 1.5）を示します。`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`ワークロード、コマンド、生の結果`}),`をご覧ください。`]}),`
`,n.jsxs(r.h3,{id:`rust-コア`,children:[`Rust コア`,n.jsx(r.a,{className:`header-link`,href:`#rust-コア`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Rust コアの操作`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/call`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Rust コア ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（10 進数）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.430`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,326,815`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.409`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,442,026`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.035`}),n.jsx(r.td,{style:{textAlign:`right`},children:`966,362`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.950`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,052,147`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`時間の値 x60`}),n.jsx(r.td,{style:{textAlign:`right`},children:`14.991`}),n.jsx(r.td,{style:{textAlign:`right`},children:`66,706`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（通貨）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.675`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,480,993`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（単位）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.022`}),n.jsx(r.td,{style:{textAlign:`right`},children:`978,777`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（パーセント）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.549`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,820,686`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（科学表記）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.565`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,770,631`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（コンパクト表記）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.717`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,394,030`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`format（有効桁数）`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.483`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,068,331`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`construct + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.057`}),n.jsx(r.td,{style:{textAlign:`right`},children:`945,655`})]})]})]}),`
`,n.jsxs(r.p,{children:[`同じマシンとソースリビジョン、最適化された Rust ビルド、ウォームアップ済みの 7 ラウンドで計測。
Rust コアの計測値には Hermes/JSI と JS の境界での処理は含まれず、入力は事前に用意した
Rust の文字列/UTF-16 です。データや API 境界の違いがあるため、TS/ネイティブ JS に対して直接的な高速化を主張することはできません。† はラウンドの最大/最小 > 1.5 を示します。
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`ワークロードの詳細と生の結果`}),`。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};