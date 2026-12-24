import{n as e,t}from"./index-ZhhymIh6.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`大規模なアプリケーションやモノレポでは、すべてのコンポーネントやライブラリが同じリポジトリやプロジェクトにあるとは限らず、配信方法も異なる場合があります。この問題には複数の解決策がありますが、このガイドでは大規模な開発組織でうまく機能している方法を紹介します。`}),`
`,n.jsxs(r.h2,{id:`基本的な考え方`,children:[`基本的な考え方`,n.jsx(r.a,{className:`header-link`,href:`#基本的な考え方`,children:`#`})]}),`
`,n.jsx(r.p,{children:`翻訳済みの文字列は、CSS や静的な設定、画像と同じくアセットです。全体の構成は通常、いくつかの層に分かれています。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`翻訳済み文字列を持つ再利用可能なコンポーネントやライブラリ。入れ子にすることもできます。`}),`
`,n.jsx(r.li,{children:`それらのコンポーネントやライブラリを利用する上位のアプリケーション。`}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.img,{src:`/img/distribute-libs.svg`,alt:`配信の階層構造`})}),`
`,n.jsx(r.p,{children:`各機能やライブラリは次の処理を担当します。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/getting-started/message-declaration`,children:`自身のメッセージの宣言`}),`。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/getting-started/application-workflow`,children:`翻訳パイプライン`}),`との連携。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://docs.npmjs.com/files/package.json`,children:`package.json のようなマニフェスト`}),`、規約（常に特定の場所に出力する）、またはその両方による、翻訳・集約済みの文字列の宣言。`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`packagejson-での宣言`,children:[`package.json での宣言`,n.jsx(r.a,{className:`header-link`,href:`#packagejson-での宣言`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`style`}),` 属性で CSS を宣言するのと同様に、次のように宣言できます。`]}),`
`,n.jsx(r.pre,{className:`language-json`,children:n.jsxs(r.code,{className:`language-json code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"name"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"my-library"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"version"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"1.0.0"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"lang"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"my-strings"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token property`,children:`"supportedLocales"`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token string`,children:`"en"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`"en-GB"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`"ja"`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`ここで、`,n.jsx(r.code,{children:`my-strings`}),` は `,n.jsx(r.code,{children:`supportedLocales`}),` に含まれるロケールの翻訳済み文字列を格納するフォルダーです。`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`my-strings
`}),n.jsx(r.span,{className:`code-line`,children:`|- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`|- en-GB.json
`}),n.jsx(r.span,{className:`code-line`,children:`|- ja.json
`})]})}),`
`,n.jsxs(r.p,{children:[`利用側のアプリケーションは `,n.jsx(r.code,{children:`node_modules`}),` を走査してこれらのフィールドを持つ `,n.jsx(r.code,{children:`package.json`}),` ファイルを探し、文字列を 1 つまたは複数のバンドルにまとめて、任意の方法で JSON を配信できます。`]}),`
`,n.jsxs(r.p,{children:[`この方法なら `,n.jsx(r.code,{children:`package.json`}),` に宣言さえすれば、翻訳を好きな場所に出力できます。ただし、アプリケーション側の処理コストが増え、出力先もばらつきやすくなります。`]}),`
`,n.jsxs(r.h2,{id:`規約に基づく宣言`,children:[`規約に基づく宣言`,n.jsx(r.a,{className:`header-link`,href:`#規約に基づく宣言`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`#packagejson-%E3%81%A7%E3%81%AE%E5%AE%A3%E8%A8%80`,children:`package.json での宣言`}),`と似ていますが、翻訳は常に `,n.jsx(r.code,{children:`lang/{locale}.json`}),` に出力します。上位のアプリケーションでは次のようにします。`]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs compile `,n.jsx(r.span,{className:`token string`,children:`"node_modules/**/lang/en.json"`}),` `,n.jsx(r.span,{className:`token parameter variable`,children:`--ast`}),` --out-file lang/en.json
`]})})}),`
`,n.jsx(r.p,{children:`これで、使用するすべてのライブラリの翻訳済み文字列を集約できます。`}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`my-lib
`}),n.jsx(r.span,{className:`code-line`,children:`|- src
`}),n.jsx(r.span,{className:`code-line`,children:`|- lang
`}),n.jsx(r.span,{className:`code-line`,children:`    |- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`    |- en-GB.json
`}),n.jsx(r.span,{className:`code-line`,children:`    |- ja.json
`}),n.jsx(r.span,{className:`code-line`,children:`|- node_modules
`}),n.jsx(r.span,{className:`code-line`,children:`    |- library1
`}),n.jsx(r.span,{className:`code-line`,children:`        |- lang
`}),n.jsx(r.span,{className:`code-line`,children:`            |- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`            |- en-GB.json
`}),n.jsx(r.span,{className:`code-line`,children:`            |- ja.json
`}),n.jsx(r.span,{className:`code-line`,children:`    |- library2
`}),n.jsx(r.span,{className:`code-line`,children:`        |- lang
`}),n.jsx(r.span,{className:`code-line`,children:`            |- en.json
`}),n.jsx(r.span,{className:`code-line`,children:`            |- en-GB.json
`}),n.jsx(r.span,{className:`code-line`,children:`            |- ja.json
`})]})}),`
`,n.jsx(r.p,{children:`この方法は一貫性を保ち、さまざまなマニフェストファイルの処理コストを最小限に抑えられますが、柔軟性には欠けます。`}),`
`,n.jsx(i,{type:`info`,children:n.jsxs(r.p,{children:[`これまでの経験では、大規模な開発組織では規約と構造を徹底できる `,n.jsx(r.code,{children:`convention`}),`
方式が適しており、より開かれた環境では `,n.jsx(r.code,{children:`manifest`}),` 方式がうまく機能しています。`]})}),`
`,n.jsxs(r.h2,{id:`intl-オブジェクトの受け渡し`,children:[n.jsx(r.code,{children:`intl`}),` オブジェクトの受け渡し`,n.jsx(r.a,{className:`header-link`,href:`#intl-オブジェクトの受け渡し`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`i18n 対応アプリケーションの中核は `,n.jsx(r.code,{children:`intl`}),` オブジェクトです。これには事前コンパイル済みのメッセージ、ロケール設定、フォーマット設定、キャッシュが含まれます。そのため、初期化はアプリケーションの最上位でのみ行ってください。`]}),`
`,n.jsxs(r.p,{children:[`コンポーネントライブラリでは `,n.jsx(r.code,{children:`intl: IntlShape`}),` をプロパティとして宣言し、次のように下位へ直接渡せます。`]}),`
`,n.jsxs(s,{groupId:`engine`,defaultValue:`react`,values:[{label:`React`,value:`react`},{label:`Vue3`,value:`vue`}],children:[n.jsxs(o,{value:`react`,children:[n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`interface`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Props`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  intl`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlShape`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`MyFeature`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`Props`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`MyButton`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`intl`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`props`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`intl`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`MyForm`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`intl`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`props`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`intl`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),n.jsxs(r.p,{children:[`また、`,n.jsx(r.code,{children:`context`}),` 経由で `,n.jsx(r.code,{children:`RawIntlProvider`}),` を使って渡すこともできます。`]}),n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`interface`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Props`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  intl`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlShape`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`MyFeature`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`Props`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`props`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`intl`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`MyButton`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`MyForm`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})})]}),n.jsxs(o,{value:`vue`,children:[n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` MyFeature `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`setup`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`useIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token function`,children:`h`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string`,children:`'p'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'foo'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),n.jsxs(r.p,{children:[n.jsx(r.code,{children:`provideIntl`}),` 経由で渡す方法もあります。`]}),n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` Ancestor `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`setup`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function`,children:`provideIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          foo`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Composed'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`render`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token function`,children:`h`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`MyFeature`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})})]})]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};