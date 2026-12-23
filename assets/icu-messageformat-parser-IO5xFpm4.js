import{n as e,t}from"./index-DVDqETjG.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`JavaScript で `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU メッセージ文字列`}),`を AST にパースします。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/npm/v/@formatjs/icu-messageformat-parser`,alt:`npm Version`})}),`
`,n.jsx(r.a,{href:`https://bundlephobia.com/result?p=@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/icu-messageformat-parser`,alt:`size`})})]}),`
`,n.jsxs(r.h2,{id:`概要`,children:[`概要`,n.jsx(r.a,{className:`header-link`,href:`#概要`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このパッケージは、国際化に使われる業界標準の `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU メッセージ文字列`}),`を AST にパースするパーサーを JavaScript で実装したものです。生成された AST は、`,n.jsx(r.a,{href:`/docs/intl-messageformat`,children:n.jsx(r.code,{children:`intl-messageformat`})}),` などのコンパイラーで使用して、ユーザーに表示するためのローカライズされたフォーマット済み文字列を生成できます。`]}),`
`,n.jsx(r.p,{children:`パーサーは起動時に Unicode プロパティエスケープのサポートを検出し、利用できない場合は生成済みの文字範囲にフォールバックします。識別子のパースに正規表現のポリフィルは必要ありません。`}),`
`,n.jsxs(r.p,{children:[`リッチテキストのタグと ICU の引数は、MicrosoftAjax が `,n.jsx(r.code,{children:`String.prototype.startsWith`}),` を上書きする ASP.NET ScriptManager のページでも動作します。`]}),`
`,n.jsxs(r.h2,{id:`使い方`,children:[`使い方`,n.jsx(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`this is {count, plural,
`})]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  one{# dog}
`})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  other{# dogs}
`})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token string`,children:`}`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`エスケープの保持`,children:[`エスケープの保持`,n.jsx(r.a,{className:`header-link`,href:`#エスケープの保持`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`出力や変換の対象となるメッセージをパースする場合は、`,n.jsx(r.code,{children:`captureEscapes: true`}),` を使用します。リテラルノードはデコード済みの `,n.jsx(r.code,{children:`value`}),` を保持し、さらに元の ICU 表記を含む `,n.jsx(r.code,{children:`rawValue`}),` 文字列が追加されます。`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parse`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`printAST`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/printer.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token string`,children:`"a''''{name}"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`captureEscapes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`printAST`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`ast`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "a''''{name}"`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`rawValue`}),` は JSON シリアライズ後も保持されます。フォーマットには引き続きデコード済みの値が使われます。プリンターは `,n.jsx(r.code,{children:`rawValue`}),` を再利用する前に、現在の値とコンテキストに照らして検証します。古くなった表記や適さない表記は改めてエスケープされます。リテラルを別のコンテキストに移動すると、異なるクォートが必要になる場合があります。セレクターの順序と引数のフォーマットは正規化されたままです。
`,n.jsx(r.code,{children:`rawValue`}),` がない場合、プリンターはソースの表記を保持せず、等価な正規のエスケープを出力します。`]}),`
`,n.jsxs(r.p,{children:[`ランタイムの AST をコンパクトに保つため、キャプチャはデフォルトで無効になっています。Babel プラグイン、
TypeScript トランスフォーマー、unplugin、Rust CLI は、メッセージをフラット化する際にこれを有効にします。
Rust から呼び出す場合は `,n.jsx(r.code,{children:`ParserOptions { capture_escapes: true, ..Default::default() }`}),` を使用します。`]}),`
`,n.jsxs(r.p,{children:[`セレクターの巻き上げでは、plural の `,n.jsx(r.code,{children:`#`}),` のスコープとオフセットが保持されます。オフセットで調整された `,n.jsx(r.code,{children:`#`}),` を移動すると意味が変わってしまう場合、フラット化の際にメッセージのその部分は元の plural スコープ内に残されます。`]}),`
`,n.jsxs(r.h3,{id:`例`,children:[`例`,n.jsx(r.a,{className:`header-link`,href:`#例`,children:`#`})]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<pre>
  {JSON.stringify(
    IcuMessageFormatParser.parse(
      \`On {takenDate, date, short} <bold>{name}</bold> took {numPhotos, plural,
          =0 {no photos.}
          =1 {one photo.}
          other {# photos.}
        }\`
    ),
    undefined,
    2
  )}
</pre>
`})}),`
`,n.jsxs(r.h2,{id:`サポートされている-datetime-スケルトン`,children:[`サポートされている DateTime スケルトン`,n.jsx(r.a,{className:`header-link`,href:`#サポートされている-datetime-スケルトン`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ICU では、日時のフォーマットをカスタマイズするための`,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`幅広いパターン`}),`が提供されています。しかし、そのすべてが ECMA402 の Intl API で利用できるわけではありません。そのため、このパーサーは次のパターンのみをサポートしています。`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`記号`}),n.jsx(r.th,{children:`意味`}),n.jsx(r.th,{children:`備考`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`紀元`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`年`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`月`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`単独形の月`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`日`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`曜日`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`ローカルの曜日`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`e..eee`}),` はサポートされていません`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`単独形のローカルの曜日`}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`c..ccc`}),` はサポートされていません`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`午前/午後の表示`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`時 [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`時 [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`時 [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`時 [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`分`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`秒`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`タイムゾーン`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsxs(r.p,{children:[`パースオプションで `,n.jsx(r.code,{children:`locale`}),` を指定すると、`,n.jsx(r.code,{children:`j`}),` はそのロケールで優先される時間サイクルを使用します。明示的な `,n.jsx(r.code,{children:`hourCycle`}),` オプションや `,n.jsx(r.code,{children:`u-hc`}),` 拡張が指定されている場合は、そちらが優先されます。パーサーは `,n.jsx(r.code,{children:`Intl.Locale.getHourCycles()`}),` と従来の `,n.jsx(r.code,{children:`hourCycles`}),` プロパティの両方をサポートしています。`]}),`
`,n.jsxs(r.h2,{id:`構造の比較`,children:[`構造の比較`,n.jsx(r.a,{className:`header-link`,href:`#構造の比較`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/manipulator.js`}),` の `,n.jsx(r.code,{children:`isStructurallySame`}),` は、
`,n.jsx(r.code,{children:`Resets {resetDate, date, ::EEE} at {resetDate, time, short}.`}),` のように日付と時刻で共有される引数を受け付けます。翻訳ではこれらのフォーマットの順序を入れ替えてもかまいませんが、両方の役割を残す必要があります。`]}),`
`,n.jsxs(r.h2,{id:`ベンチマーク`,children:[`ベンチマーク`,n.jsx(r.a,{className:`header-link`,href:`#ベンチマーク`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`complex_msg AST length 10861
`}),n.jsx(r.span,{className:`code-line`,children:`normal_msg AST length 1665
`}),n.jsx(r.span,{className:`code-line`,children:`simple_msg AST length 364
`}),n.jsx(r.span,{className:`code-line`,children:`string_msg AST length 131
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`complex_msg x 29,940 ops/sec ±1.23% (89 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`normal_msg x 253,612 ops/sec ±1.01% (92 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`simple_msg x 1,805,642 ops/sec ±0.70% (94 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`string_msg x 2,694,133 ops/sec ±1.05% (95 runs sampled)
`})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};