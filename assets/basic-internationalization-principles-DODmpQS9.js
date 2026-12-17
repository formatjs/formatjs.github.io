import{n as e,t}from"./index-BbIVQ1w1.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h2,{id:`国際化とは何かなぜ重要なのか`,children:[`国際化とは何か、なぜ重要なのか`,(0,n.jsx)(r.a,{className:`header-link`,href:`#国際化とは何かなぜ重要なのか`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`国際化されたソフトウェアは、世界各地の人々の言語や文化的な慣習に対応しています。Web は世界の隅々まで広がっています。Web アプリを国際化すれば、どこにいる人にも優れたユーザー体験を提供できます。`}),`
`,(0,n.jsx)(r.p,{children:`ローカライズされたソフトウェアは、テキストをユーザーの言語に翻訳し、ユーザーの期待に沿ってデータをフォーマットすることで、特定の言語や文化に対応します。通常、アプリをローカライズする対象は少数のロケールに限られます。`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://github.com/tc39/ecma402`,children:`ECMA-402 JavaScript 国際化仕様`}),`にわかりやすい概要が掲載されています。`]}),`
`,(0,n.jsxs)(r.h2,{id:`ロケール-言語と地域`,children:[`ロケール: 言語と地域`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ロケール-言語と地域`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`「ロケール」とは、ある地域で言語や文化の面で期待される慣習を指します。`,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35.html#Identifiers`,children:`UTS LDML`}),` で定義された「ロケールコード」を使って表します。`]}),`
`,(0,n.jsx)(r.p,{children:`このコードは、ハイフン（-）で区切られた複数の部分から成ります。最初の部分は言語を表す短い文字列です。2 番目の部分は地域を表す短い文字列で、省略できます。さらに、さまざまな拡張や変異形も指定できます。`}),`
`,(0,n.jsxs)(r.p,{children:[`ロケールの各要素を適切に選ぶ方法については、`,(0,n.jsx)(r.a,{href:`https://www.w3.org/International/questions/qa-choosing-language-tags`,children:`言語タグの選び方に関する W3C の記事`}),`を参照してください。`]}),`
`,(0,n.jsx)(r.p,{children:`Web アプリは通常、言語のみ、または言語と地域の組み合わせに合わせてローカライズします。ロケールコードの例をいくつか示します。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en`}),`: 英語`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-US`}),`: 米国で話される英語`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-GB`}),`: 英国で話される英語`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`es-AR`}),`: アルゼンチンで話されるスペイン語`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-001`}),`: 世界各地で話されるアラビア語`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-AE`}),`: アラブ首長国連邦で話されるアラビア語`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`国際化されたアプリのほとんどは、少数のロケールにのみ対応しています。`}),`
`,(0,n.jsxs)(r.h2,{id:`文字列の翻訳`,children:[`文字列の翻訳`,(0,n.jsx)(r.a,{className:`header-link`,href:`#文字列の翻訳`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`アプリケーションには、英語や日本語などの自然言語で書かれたテキストがあるでしょう。他のロケールに対応するには、こうした文字列を翻訳する必要があります。`}),`
`,(0,n.jsx)(r.p,{children:`FormatJS には、翻訳ごとに特別なコードを書かずに、アプリケーションの中核となる「ソフトウェア」を開発できる仕組みがあります。各ロケールに固有の事情は、翻訳済みの文字列と FormatJS のライブラリ内で処理されます。`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` messages `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  en`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  fr`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Bonjour {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`FormatJS は、`,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU Message 構文`}),`を使用しています。この構文は `,(0,n.jsx)(r.a,{href:`http://docs.oracle.com/javase/7/docs/api/java/text/MessageFormat.html`,children:`Java`}),`、C、PHP をはじめ、さまざまなプラットフォームでも使われています。`]}),`
`,(0,n.jsxs)(r.h2,{id:`翻訳済み文字列のバンドル`,children:[`翻訳済み文字列のバンドル`,(0,n.jsx)(r.a,{className:`header-link`,href:`#翻訳済み文字列のバンドル`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`必要なのはユーザーの現在のロケールの翻訳だけなので、通常はまずロケールごとに翻訳を整理します。FormatJS のテンプレートやコンポーネントライブラリとの連携機能は、単一のロケールの翻訳を扱うように設計されています。複雑なアプリでは、サイトのページやセクションごとなど、翻訳をさらに細かく分けることもできます。`}),`
`,(0,n.jsxs)(r.h2,{id:`コードの構成`,children:[`コードの構成`,(0,n.jsx)(r.a,{className:`header-link`,href:`#コードの構成`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`実際にデータや翻訳済みの文字列をフォーマットして表示するには、通常、次の手順を踏みます。`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`ランタイム環境のガイドに従って、ユーザーのロケールを特定します。`}),`
`,(0,n.jsxs)(r.li,{children:[`次のデータを使って、FormatJS の連携機能のいずれかを設定します。`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`ユーザーの現在のロケール`}),`
`,(0,n.jsx)(r.li,{children:`そのロケールの翻訳済み文字列`}),`
`,(0,n.jsx)(r.li,{children:`必要に応じてカスタムフォーマット`}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.li,{children:`フォーマットするデータを渡してテンプレートエンジンを呼び出します。`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`翻訳しやすいメッセージを書くための実践的なヒントについては、`,(0,n.jsx)(r.a,{href:`/docs/guides/best-practices`,children:`国際化のベストプラクティス`}),`を参照してください。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};