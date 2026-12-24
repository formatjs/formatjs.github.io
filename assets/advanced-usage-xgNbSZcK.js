import{n as e,t}from"./index-DQ_yvHrQ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.code,{children:`react-intl`}),` は、ランタイムでのレンダリングとコンパイル時のレンダリングの両方に最適化されています。パフォーマンス予算が厳しい場合に従うとよいガイドラインをいくつか紹介します。`]}),`
`,n.jsxs(r.h2,{id:`メッセージの事前コンパイル`,children:[`メッセージの事前コンパイル`,n.jsx(r.a,{className:`header-link`,href:`#メッセージの事前コンパイル`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:n.jsx(r.code,{children:`@formatjs/cli`})}),` の `,n.jsx(r.code,{children:`compile`}),` コマンドを使ってすべてのメッセージを事前に `,n.jsx(r.code,{children:`AST`}),` へコンパイルし、それを `,n.jsx(r.code,{children:`IntlProvider`}),` に渡すこともできます。`,n.jsx(r.code,{children:`string`}),` を `,n.jsx(r.code,{children:`AST`}),` にパースする時間を省けるため、特に高速です。次のような場合に便利です。`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`サーバーサイドレンダリングや事前コンパイルで、AST をキャッシュでき、コンパイルのコストが繰り返しかからずに済む場合。`}),`
`,n.jsx(r.li,{children:`Electron や CEF を使ったデスクトップアプリで、実行前に読み込みやコンパイルを済ませられる場合。`}),`
`]}),`
`,n.jsx(i,{type:`caution`,title:`キャッシュ`,children:n.jsxs(r.p,{children:[`この方法では `,n.jsx(r.code,{children:`AST`}),` をデータソースとして使用するため、
`,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),` の `,n.jsx(r.code,{children:`AST`}),`
に変更があった場合はキャッシュの無効化が必要になります。`]})}),`
`,n.jsx(i,{type:`caution`,title:`アセットサイズ`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`AST`}),` は通常の `,n.jsx(r.code,{children:`string`}),` メッセージよりもサイズがやや大きくなりますが、
効率よく圧縮できます。`]})}),`
`,n.jsxs(r.h2,{id:`パーサーなしの-react-intl`,children:[`パーサーなしの `,n.jsx(r.code,{children:`react-intl`}),n.jsx(r.a,{className:`header-link`,href:`#パーサーなしの-react-intl`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`事前コンパイルするとランタイムでのパースは省略されますが、バンドルからパーサーが取り除かれるわけではありません。すべてのメッセージと `,n.jsx(r.code,{children:`defaultMessage`}),` を事前コンパイルしたら、`,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),` を `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` にエイリアスします。これにより AST のフォーマットはそのまま機能し、パースが必要になった場合は例外がスローされます。`]}),`
`,n.jsxs(r.h3,{id:`viteconfigjs`,children:[`vite.config.js`,n.jsx(r.a,{className:`header-link`,href:`#viteconfigjs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`export`}),` `,n.jsx(r.span,{className:`token keyword module`,children:`default`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`resolve`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token literal-property property`,children:`alias`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token string-property property`,children:`'@formatjs/icu-messageformat-parser'`}),n.jsx(r.span,{className:`token operator`,children:`:`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/no-parser.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`webpackconfigjs`,children:[`webpack.config.js`,n.jsx(r.a,{className:`header-link`,href:`#webpackconfigjs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`module`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`exports`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`//...`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`resolve`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token literal-property property`,children:`alias`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token string-property property`,children:`'@formatjs/icu-messageformat-parser'`}),n.jsx(r.span,{className:`token operator`,children:`:`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/no-parser.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`rollupconfigjs`,children:[`rollup.config.js`,n.jsx(r.a,{className:`header-link`,href:`#rollupconfigjs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`module`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`exports`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`//...`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`plugins`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function`,children:`alias`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token literal-property property`,children:`entries`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string-property property`,children:`'@formatjs/icu-messageformat-parser'`}),n.jsx(r.span,{className:`token operator`,children:`:`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/no-parser.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`将来的には、これをデフォルトの動作にしていく予定です。`}),`
`,n.jsxs(r.h2,{id:`命令型-api`,children:[`命令型 API`,n.jsx(r.a,{className:`header-link`,href:`#命令型-api`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`命令型 API（`,n.jsx(r.code,{children:`formatMessage`}),` など）は、余分な `,n.jsx(r.code,{children:`ReactElement`}),` ノードを生成しないため、一般に `,n.jsx(r.code,{children:`Formatted`}),` コンポーネントよりも高速です。機能は `,n.jsx(r.code,{children:`Formatted`}),` コンポーネントとまったく同じです。`]}),`
`,n.jsxs(r.h2,{id:`その他のサンプル`,children:[`その他のサンプル`,n.jsx(r.a,{className:`header-link`,href:`#その他のサンプル`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ライブラリの使い方を示すその他のサンプルは、`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/packages/react-intl/examples`,children:`https://github.com/formatjs/formatjs/tree/main/packages/react-intl/examples`}),` をご覧ください。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};