import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`国際化とは何かなぜ重要なのか`,children:[`国際化とは何か、なぜ重要なのか`,n.jsx(r.a,{className:`header-link`,href:`#国際化とは何かなぜ重要なのか`,children:`#`})]}),`
`,n.jsx(r.p,{children:`国際化されたソフトウェアは、世界各地の人々の言語や文化的な慣習に対応しています。Web は世界の隅々まで広がっています。Web アプリを国際化すれば、どこにいる人にも優れたユーザー体験を提供できます。`}),`
`,n.jsx(r.p,{children:`ローカライズされたソフトウェアは、テキストをユーザーの言語に翻訳し、ユーザーの期待に沿ってデータをフォーマットすることで、特定の言語や文化に対応します。通常、アプリをローカライズする対象は少数のロケールに限られます。`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://github.com/tc39/ecma402`,children:`ECMA-402 JavaScript 国際化仕様`}),`にわかりやすい概要が掲載されています。`]}),`
`,n.jsxs(r.h2,{id:`ロケール-言語と地域`,children:[`ロケール: 言語と地域`,n.jsx(r.a,{className:`header-link`,href:`#ロケール-言語と地域`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`「ロケール」とは、ある地域で言語や文化の面で期待される慣習を指します。`,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35.html#Identifiers`,children:`UTS LDML`}),` で定義された「ロケールコード」を使って表します。`]}),`
`,n.jsx(r.p,{children:`このコードは、ハイフン（-）で区切られた複数の部分から成ります。最初の部分は言語を表す短い文字列です。2 番目の部分は地域を表す短い文字列で、省略できます。さらに、さまざまな拡張や変異形も指定できます。`}),`
`,n.jsxs(r.p,{children:[`ロケールの各要素を適切に選ぶ方法については、`,n.jsx(r.a,{href:`https://www.w3.org/International/questions/qa-choosing-language-tags`,children:`言語タグの選び方に関する W3C の記事`}),`を参照してください。`]}),`
`,n.jsx(r.p,{children:`Web アプリは通常、言語のみ、または言語と地域の組み合わせに合わせてローカライズします。ロケールコードの例をいくつか示します。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en`}),`: 英語`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en-US`}),`: 米国で話される英語`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`en-GB`}),`: 英国で話される英語`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`es-AR`}),`: アルゼンチンで話されるスペイン語`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ar-001`}),`: 世界各地で話されるアラビア語`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`ar-AE`}),`: アラブ首長国連邦で話されるアラビア語`]}),`
`]}),`
`,n.jsx(r.p,{children:`国際化されたアプリのほとんどは、少数のロケールにのみ対応しています。`}),`
`,n.jsxs(r.h2,{id:`文字列の翻訳`,children:[`文字列の翻訳`,n.jsx(r.a,{className:`header-link`,href:`#文字列の翻訳`,children:`#`})]}),`
`,n.jsx(r.p,{children:`アプリケーションには、英語や日本語などの自然言語で書かれたテキストがあるでしょう。他のロケールに対応するには、こうした文字列を翻訳する必要があります。`}),`
`,n.jsx(r.p,{children:`FormatJS には、翻訳ごとに特別なコードを書かずに、アプリケーションの中核となる「ソフトウェア」を開発できる仕組みがあります。各ロケールに固有の事情は、翻訳済みの文字列と FormatJS のライブラリ内で処理されます。`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` messages `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  en`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  fr`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Bonjour {name}'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`FormatJS は、`,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU Message 構文`}),`を使用しています。この構文は `,n.jsx(r.a,{href:`http://docs.oracle.com/javase/7/docs/api/java/text/MessageFormat.html`,children:`Java`}),`、C、PHP をはじめ、さまざまなプラットフォームでも使われています。`]}),`
`,n.jsxs(r.h2,{id:`翻訳済み文字列のバンドル`,children:[`翻訳済み文字列のバンドル`,n.jsx(r.a,{className:`header-link`,href:`#翻訳済み文字列のバンドル`,children:`#`})]}),`
`,n.jsx(r.p,{children:`必要なのはユーザーの現在のロケールの翻訳だけなので、通常はまずロケールごとに翻訳を整理します。FormatJS のテンプレートやコンポーネントライブラリとの連携機能は、単一のロケールの翻訳を扱うように設計されています。複雑なアプリでは、サイトのページやセクションごとなど、翻訳をさらに細かく分けることもできます。`}),`
`,n.jsxs(r.h2,{id:`コードの構成`,children:[`コードの構成`,n.jsx(r.a,{className:`header-link`,href:`#コードの構成`,children:`#`})]}),`
`,n.jsx(r.p,{children:`実際にデータや翻訳済みの文字列をフォーマットして表示するには、通常、次の手順を踏みます。`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`ランタイム環境のガイドに従って、ユーザーのロケールを特定します。`}),`
`,n.jsxs(r.li,{children:[`次のデータを使って、FormatJS の連携機能のいずれかを設定します。`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`ユーザーの現在のロケール`}),`
`,n.jsx(r.li,{children:`そのロケールの翻訳済み文字列`}),`
`,n.jsx(r.li,{children:`必要に応じてカスタムフォーマット`}),`
`]}),`
`]}),`
`,n.jsx(r.li,{children:`フォーマットするデータを渡してテンプレートエンジンを呼び出します。`}),`
`]}),`
`,n.jsxs(r.p,{children:[`翻訳しやすいメッセージを書くための実践的なヒントについては、`,n.jsx(r.a,{href:`/docs/guides/best-practices`,children:`国際化のベストプラクティス`}),`を参照してください。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};