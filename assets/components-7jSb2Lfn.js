import{n as e,t}from"./index-sfqAyFaO.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`React Intl は、i18n コンテキストを設定し、Web UI に表示する日付、数値、文字列をフォーマットするための宣言的な手段として、React コンポーネント群を提供しています。これらのコンポーネントは React Intl の命令型 `,n.jsx(r.a,{href:`api`,children:`API`}),` を使って React 要素をレンダリングします。`]}),`
`,n.jsxs(r.h2,{id:`なぜコンポーネントを使うのか`,children:[`なぜコンポーネントを使うのか`,n.jsx(r.a,{className:`header-link`,href:`#なぜコンポーネントを使うのか`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`<Formatted*>`}),` コンポーネントを使うと、React らしい方法でアプリに国際化を組み込めます。さらに、常に命令型 API を直接使う場合と比べて、次の利点があります。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`他の React コンポーネントと自然に組み合わせられる React 要素をレンダリングできます。`}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`<FormattedMessage>`}),` で文字列やメッセージのリッチテキストのフォーマットに対応します。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`<FormattedRelativeTime>`}),` のように時間の経過に応じて更新するなど、高度な機能を実装できます。`]}),`
`,n.jsx(r.li,{children:`TypeScript の型定義を提供します。`}),`
`]}),`
`,n.jsxs(r.h2,{id:`intlprovider`,children:[`IntlProvider`,n.jsx(r.a,{className:`header-link`,href:`#intlprovider`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl はプロバイダーパターンを使って、i18n コンテキストのスコープをコンポーネントツリーに限定します。これにより、現在のロケールや翻訳済み文字列・メッセージの集合などをコンポーネントツリーのルートで設定し、`,n.jsx(r.code,{children:`<Formatted*>`}),` コンポーネントから利用できます。`,n.jsx(r.a,{href:`http://redux.js.org/`,children:`Redux`}),` などの Flux フレームワークがコンポーネントツリー内でストアへのアクセスを提供する仕組みと同じ考え方です。`]}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[`React Intl を使うすべてのアプリで、`,n.jsx(r.code,{children:`<IntlProvider>`}),` または `,n.jsx(r.code,{children:`<RawIntlProvider>`}),` コンポーネントを使う必要があります。`]})}),`
`,n.jsx(r.p,{children:`このコンポーネントはツリーの i18n コンテキストを設定するために使います。通常はアプリのルートコンポーネントをこのコンポーネントで囲み、アプリ全体が設定済みの i18n コンテキストに含まれるようにします。設定できる i18n 関連の props は次のとおりです。`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`interface`}),` `,n.jsx(r.span,{className:`token class-name`,children:`IntlConfig`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  formats`,n.jsx(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` MessageFormatElement`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultFormats`,n.jsx(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  timeZone`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  textComponent`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ComponentType `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token keyword`,children:`keyof`}),` React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token constant`,children:`JSX`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),`IntrinsicElements
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  wrapRichTextChunksInFragment`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`boolean`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultRichTextElements`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` FormatXMLElementFn`,n.jsx(r.span,{className:`token operator`,children:`<`}),`React`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ReactNode`,n.jsx(r.span,{className:`token operator`,children:`>>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`onError`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`err`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token keyword`,children:`void`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`localeformatsmessages`,children:[`locale、formats、messages`,n.jsx(r.a,{className:`header-link`,href:`#localeformatsmessages`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ユーザーの現在のロケールと、アプリのレンダリングに使う設定です。一方、`,n.jsx(r.code,{children:`defaultLocale`}),` と `,n.jsx(r.code,{children:`defaultFormats`}),` はフォールバック時や開発時に使うアプリのデフォルト設定です。`,n.jsx(r.code,{children:`defaultMessages`}),` がないのは、各`,n.jsx(r.a,{href:`#%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E3%83%87%E3%82%A3%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%97%E3%82%BF%E3%83%BC`,children:`メッセージディスクリプター`}),`が `,n.jsx(r.code,{children:`defaultMessage`}),` を提供するためです。`]}),`
`,n.jsxs(r.h3,{id:`defaultlocale-と-defaultformats`,children:[`defaultLocale と defaultFormats`,n.jsx(r.a,{className:`header-link`,href:`#defaultlocale-と-defaultformats`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`メッセージが未翻訳の場合（`,n.jsx(r.code,{children:`messages`}),` にない場合）に使うデフォルトのロケールとフォーマットです。`,n.jsx(r.code,{children:`defaultLocale`}),` には `,n.jsx(r.code,{children:`defaultMessage`}),` の宣言に使ったロケールを指定し、文全体のロケールを統一してください。`,n.jsx(r.code,{children:`defaultLocale`}),` が未指定または誤って設定されていると、文は英語なのに埋め込まれた日時はスペイン語になるといったことが起こり得ます。`]}),`
`,n.jsxs(r.h3,{id:`textcomponent`,children:[`textComponent`,n.jsx(r.a,{className:`header-link`,href:`#textcomponent`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl の `,n.jsx(r.code,{children:`<Formatted*>`}),` コンポーネントのデフォルトのラッパーを設定できます。指定しない場合は `,n.jsx(r.a,{href:`https://reactjs.org/docs/fragments.html`,children:n.jsx(r.code,{children:`<React.Fragment>`})}),` が使われます。V3 より前は代わりに `,n.jsx(r.code,{children:`span`}),` が使われていました。詳しくは`,n.jsx(r.a,{href:`upgrade-guide-3.x`,children:`移行ガイド`}),`を参照してください。`]}),`
`,n.jsxs(r.h3,{id:`onerror`,children:[`onError`,n.jsx(r.a,{className:`header-link`,href:`#onerror`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`カスタムエラーハンドラーを指定できます。デフォルトでは、エラーメッセージのログ出力に `,n.jsx(r.code,{children:`console.error`}),` を使います。ただし、`,n.jsx(r.code,{children:`NODE_ENV`}),` が `,n.jsx(r.code,{children:`production`}),` に設定されている場合は出力しません。`]}),`
`,n.jsxs(r.h3,{id:`onwarn`,children:[`onWarn`,n.jsx(r.a,{className:`header-link`,href:`#onwarn`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`カスタム警告ハンドラーを指定できます。デフォルトでは、警告メッセージのログ出力に `,n.jsx(r.code,{children:`console.warn`}),` を使います。ただし、`,n.jsx(r.code,{children:`NODE_ENV`}),` が `,n.jsx(r.code,{children:`production`}),` に設定されている場合は出力しません。`]}),`
`,n.jsxs(r.h3,{id:`wraprichtextchunksinfragment`,children:[`wrapRichTextChunksInFragment`,n.jsx(r.a,{className:`header-link`,href:`#wraprichtextchunksinfragment`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`リッチテキストメッセージをフォーマットすると、出力は `,n.jsx(r.code,{children:`Array<string | React.ReactElement>`}),` 型になり、key に関するエラーが発生します。この設定は出力を 1 つの `,n.jsx(r.code,{children:`React.Fragment`}),` で囲み、エラーを抑制します。`]}),`
`,n.jsxs(r.h3,{id:`defaultrichtextelements`,children:[`defaultRichTextElements`,n.jsx(r.a,{className:`header-link`,href:`#defaultrichtextelements`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`タグとリッチテキストのフォーマット関数を対応付けるマップです。`,n.jsx(r.code,{children:`<b>`}),` や `,n.jsx(r.code,{children:`<p>`}),` などの一般的なタグのフォーマットを一元管理したり、コードベース内で特定のデザインシステムを徹底したりするために使います（`,n.jsx(r.code,{children:`<a>`}),` や `,n.jsx(r.code,{children:`<button>`}),` の標準化など）。背景については `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1752`,children:`https://github.com/formatjs/formatjs/issues/1752`}),` を参照してください。`]}),`
`,n.jsxs(r.p,{children:[`これらの設定用の props は、`,n.jsx(r.code,{children:`<IntlProvider>`}),` 固有の props と組み合わせて使います。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlConfig`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactNode`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`最後に、子要素は `,n.jsx(r.code,{children:`<IntlProvider>`}),` に `,n.jsx(r.em,{children:`必ず`}),` 渡してください。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`createRoot`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-dom/client'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token function-variable function`,children:`App`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDate`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`year`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`numeric`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`month`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`long`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`day`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`numeric`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`weekday`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`long`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`createRoot`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token dom variable`,children:`document`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getElementById`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'container'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token operator`,children:`!`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`render`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`locale`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token dom variable`,children:`navigator`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`language`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`App`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`importantDate`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1459913574887`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`navigator.language`}),` が `,n.jsx(r.code,{children:`"fr"`}),` の場合:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`mardi 5 avril 2016`,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,n.jsxs(r.h2,{id:`rawintlprovider`,children:[`RawIntlProvider`,n.jsx(r.a,{className:`header-link`,href:`#rawintlprovider`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`これは `,n.jsx(r.code,{children:`React.Context.Provider`}),` オブジェクトで、`,n.jsx(r.code,{children:`IntlProvider`}),` が内部で使っています。`,n.jsx(r.code,{children:`createIntl`}),` と組み合わせて使えます。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// This is optional but highly recommended`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// since it prevents memory leak`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` cache `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntlCache`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'fr-FR'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` cache`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Pass it to IntlProvider`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`intl`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`foo`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`formatteddate`,children:[`FormattedDate`,n.jsx(r.a,{className:`header-link`,href:`#formatteddate`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`日時、各部分、範囲を扱うコンポーネントは、ランタイムのフォーマッターが対応していれば `,n.jsx(r.a,{href:`./api#temporal-%E3%81%AE%E5%85%A5%E5%8A%9B`,children:`Temporal の入力`}),`を受け付けます。`]}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdate`,children:n.jsx(r.code,{children:`formatDate`})}),` と `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` の API を使い、`,n.jsx(r.code,{children:`props`}),` は前述の `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` に対応します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`デフォルトでは `,n.jsx(r.code,{children:`<FormattedDate>`}),` はフォーマット済みの日付を `,n.jsx(r.code,{children:`<React.Fragment>`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDate value={new Date(1459832991883)} />
`})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`オプションを指定した例:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDate
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
/>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddateparts`,children:[`FormattedDateParts`,n.jsx(r.a,{className:`header-link`,href:`#formatteddateparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`ブラウザーのサポート`,children:n.jsxs(r.p,{children:[`この機能には
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`
が必要ですが、古いブラウザーでは使えません。古いブラウザーも対象にする場合は`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは、`,n.jsx(r.code,{children:`FormattedDate`}),` をさらにカスタマイズできるよう、子要素の関数からフォーマット済みの日付の各部分にアクセスできるようにします。利用可能な部分の一覧は`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`こちら`}),`を参照してください。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDateParts
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedDateParts>
`})}),`
`,n.jsxs(r.h2,{id:`formattedtime`,children:[`FormattedTime`,n.jsx(r.a,{className:`header-link`,href:`#formattedtime`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは `,n.jsx(r.a,{href:`/docs/react-intl/api#formattime`,children:n.jsx(r.code,{children:`formatTime`})}),` と `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` の API を使い、`,n.jsx(r.code,{children:`props`}),` は前述の `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` に対応します。デフォルトは次のとおりです。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    minute`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`デフォルトでは `,n.jsx(r.code,{children:`<FormattedTime>`}),` はフォーマット済みの時刻を `,n.jsx(r.code,{children:`React.Fragment`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedTime value={new Date(1459832991883)} />
`})}),`
`,n.jsxs(r.h2,{id:`formattedtimeparts`,children:[`FormattedTimeParts`,n.jsx(r.a,{className:`header-link`,href:`#formattedtimeparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`ブラウザーのサポート`,children:n.jsxs(r.p,{children:[`この機能には
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`
が必要ですが、古いブラウザーでは使えません。古いブラウザーも対象にする場合は`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは、`,n.jsx(r.code,{children:`FormattedTime`}),` をさらにカスタマイズできるよう、子要素の関数からフォーマット済みの日付の各部分にアクセスできるようにします。利用可能な部分の一覧は`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`こちら`}),`を参照してください。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedTimeParts value={new Date(1459832991883)}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedTimeParts>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddatetimerange`,children:[`FormattedDateTimeRange`,n.jsx(r.a,{className:`header-link`,href:`#formatteddatetimerange`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`ブラウザーのサポート`,children:n.jsxs(r.p,{children:[`この機能には Stage 3 の API
`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Intl.DateTimeFormat.prototype.formatRange`}),`
が必要ですが、対応しているブラウザーは限られます。未対応のブラウザーも対象にする場合は`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdatetimerange`,children:n.jsx(r.code,{children:`formatDateTimeRange`})}),` と `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` の API を使い、`,n.jsx(r.code,{children:`props`}),` は前述の `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` に対応します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    from`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    to`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`デフォルトでは `,n.jsx(r.code,{children:`<FormattedDateTimeRange>`}),` はフォーマット済みの時刻を `,n.jsx(r.code,{children:`React.Fragment`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDateTimeRange
  from={new Date('2020-1-1')}
  to={new Date('2020-1-15')}
/>
`})}),`
`,n.jsxs(r.h2,{id:`formattedrelativetime`,children:[`FormattedRelativeTime`,n.jsx(r.a,{className:`header-link`,href:`#formattedrelativetime`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`ブラウザーのサポート`,children:n.jsxs(r.p,{children:[`この機能には
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`
が必要ですが、対応しているブラウザーは限られます。未対応のブラウザーも対象にする場合は`,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),` API を使い、`,n.jsx(r.code,{children:`props`}),` は次の相対時間のフォーマットオプションに対応します。`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`RelativeTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  numeric`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'always'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'auto'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  style`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'narrow'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`props の型:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` RelativeTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    unit`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Unit`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    updateIntervalInSeconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`デフォルトでは `,n.jsx(r.code,{children:`<FormattedRelativeTime>`}),` はフォーマット済みの相対時間を `,n.jsx(r.code,{children:`React.Fragment`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={0} numeric="auto" updateIntervalInSeconds={1} />
`})}),`
`,n.jsx(i,{type:`info`,title:`最大間隔`,children:n.jsxs(r.p,{children:[`コンポーネントを再レンダリングする最大間隔は `,n.jsx(r.code,{children:`updateIntervalInSeconds`}),`
で調整できます。偽と評価される値を指定すると自動更新が無効になります。更新は自動的に調整され、次の
`,n.jsx(r.em,{children:`表示が変わる時点`}),` に合わせてスケジュールされます。`]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.em,{children:`表示が変わる時点`}),` とは、次に `,n.jsx(r.code,{children:`value`}),` がその `,n.jsx(r.code,{children:`unit`}),` で整数になる時点です。例を示します。`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={-59} updateIntervalInSeconds={1} />
`})}),`
`,n.jsxs(r.p,{children:[`最初は `,n.jsx(r.code,{children:`59 seconds ago`}),` と表示され、1 秒後に `,n.jsx(r.code,{children:`1 minute ago`}),` と表示されます。そこから丸 1 分間は再レンダリングされず、1 分が経つと `,n.jsx(r.code,{children:`2 minutes ago`}),` と表示されます。`,n.jsx(r.code,{children:`1.2 minutes ago`}),` と表示しようとすることはありません。`]}),`
`,n.jsx(i,{type:`caution`,title:`制限事項`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`updateIntervalInSeconds`}),` は `,n.jsx(r.code,{children:`unit`}),` が `,n.jsx(r.code,{children:`hour`}),`
より長い場合（`,n.jsx(r.code,{children:`day`}),`、`,n.jsx(r.code,{children:`week`}),`、`,n.jsx(r.code,{children:`quarter`}),`、`,n.jsx(r.code,{children:`year`}),`）には有効にできません。主な理由は、`,n.jsx(r.code,{children:`day`}),`
単位でタイムアウトを設定するのは実用的ではなく、1 日に含まれる `,n.jsx(r.code,{children:`ms`}),` の数が
`,n.jsx(r.code,{children:`setTimeout`}),` の受け付ける最大タイムアウトを超えるためです。`]})}),`
`,n.jsxs(r.h2,{id:`formattednumber`,children:[`FormattedNumber`,n.jsx(r.a,{className:`header-link`,href:`#formattednumber`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは `,n.jsx(r.a,{href:`/docs/react-intl/api#formatnumber`,children:n.jsx(r.code,{children:`formatNumber`})}),` と `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` の API を使い、`,n.jsx(r.code,{children:`props`}),` は `,n.jsx(r.code,{children:`Intl.NumberFormatOptions`}),` に対応します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedNumber`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`デフォルトでは `,n.jsx(r.code,{children:`<FormattedNumber>`}),` はフォーマット済みの数値を `,n.jsx(r.code,{children:`React.Fragment`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} />
`})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`通貨の金額をフォーマットする例`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} style="currency" currency="USD" />
`})}),`
`,n.jsx(r.p,{children:n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`unit`}),` を使った数値のフォーマット`]})}),`
`,n.jsxs(r.p,{children:[`現在、この機能は ES2020 の `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:`NumberFormat`}),` の一部です。`,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`こちら`}),`でポリフィルを提供しており、`,n.jsx(r.code,{children:`react-intl`}),` の型では`,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat#%E3%82%B5%E3%83%9D%E3%83%BC%E3%83%88%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E5%8D%98%E4%BD%8D`,children:`仕様で認められた単位`}),`を渡せます。例を示します。`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  style="unit"
  unit="kilobyte"
  unitDisplay="narrow"
/>
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  unit="fahrenheit"
  unitDisplay="long"
  style="unit"
/>
`})}),`
`,n.jsxs(r.h2,{id:`formattednumberparts`,children:[`FormattedNumberParts`,n.jsx(r.a,{className:`header-link`,href:`#formattednumberparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`ブラウザーのサポート`,children:n.jsxs(r.p,{children:[`この機能には
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatToParts`,children:`Intl.NumberFormat.prototype.formatToParts`}),`
が必要ですが、古いブラウザーでは使えません。古いブラウザーも対象にする場合は`,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは、`,n.jsx(r.code,{children:`FormattedNumber`}),` をさらにカスタマイズできるよう、子要素の関数からフォーマット済みの数値の各部分にアクセスできるようにします。利用可能な部分の一覧は`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat/formatToParts`,children:`こちら`}),`を参照してください。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumberParts value={1000}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedNumberParts>
`})}),`
`,n.jsxs(r.h2,{id:`formattedplural`,children:[`FormattedPlural`,n.jsx(r.a,{className:`header-link`,href:`#formattedplural`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは `,n.jsx(r.a,{href:`/docs/react-intl/api#formatplural`,children:n.jsx(r.code,{children:`formatPlural`})}),` API と `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:n.jsx(r.code,{children:`Intl.PluralRules`})}),` を使い、`,n.jsx(r.code,{children:`props`}),` は `,n.jsx(r.code,{children:`Intl.PluralRulesOptions`}),` に対応します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` PluralFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`    other`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    zero`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    one`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    two`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    few`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    many`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedPlural`,n.jsx(r.span,{className:`token operator`,children:`:`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`デフォルトでは `,n.jsx(r.code,{children:`<FormattedPlural>`}),` が`,n.jsx(r.a,{href:`http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html`,children:`複数形カテゴリ`}),`（`,n.jsx(r.code,{children:`zero`}),`、`,n.jsx(r.code,{children:`one`}),`、`,n.jsx(r.code,{children:`two`}),`、`,n.jsx(r.code,{children:`few`}),`、`,n.jsx(r.code,{children:`many`}),`、`,n.jsx(r.code,{children:`other`}),`）を選択し、対応する React 要素を `,n.jsx(r.code,{children:`React.Fragment`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedPlural value={10} one="message" other="messages" />
`})}),`
`,n.jsxs(r.h2,{id:`formattedlist`,children:[`FormattedList`,n.jsx(r.a,{className:`header-link`,href:`#formattedlist`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`ブラウザーのサポート`,children:n.jsxs(r.p,{children:[`この機能には
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`
が必要ですが、対応しているブラウザーは限られます。未対応のブラウザーも対象にする場合は`,n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは `,n.jsx(r.a,{href:`/docs/react-intl/api#formatlist`,children:n.jsx(r.code,{children:`formatList`})}),` API と `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),` を使います。props は `,n.jsx(r.code,{children:`Intl.ListFormatOptions`}),` に対応します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunksOrString`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`React`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsxs(r.p,{children:[`ロケールが `,n.jsx(r.code,{children:`en`}),` の場合:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', 'myself', 'I']} />
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', <b>myself</b>, 'I']} />
`})}),`
`,n.jsxs(r.h2,{id:`formattedlistparts`,children:[`FormattedListParts`,n.jsx(r.a,{className:`header-link`,href:`#formattedlistparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`ブラウザーのサポート`,children:n.jsxs(r.p,{children:[`この機能には
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`
が必要ですが、対応しているブラウザーは限られます。未対応のブラウザーも対象にする場合は`,n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは `,n.jsx(r.a,{href:`/docs/react-intl/api#intlshape`,children:n.jsx(r.code,{children:`formatListToParts`})}),` API と `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),` を使います。props は `,n.jsx(r.code,{children:`Intl.ListFormatOptions`}),` に対応します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunks`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Array`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`React`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsxs(r.p,{children:[`ロケールが `,n.jsx(r.code,{children:`en`}),` の場合:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedListParts type="conjunction" value={['Me', 'myself', 'I']}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
      {parts[3].value}
      <small>{parts[4].value}</small>
    </>
  )}
</FormattedListParts>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddisplayname`,children:[`FormattedDisplayName`,n.jsx(r.a,{className:`header-link`,href:`#formatteddisplayname`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`ブラウザーのサポート`,children:n.jsxs(r.p,{children:[`この機能には
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:`Intl.DisplayNames`}),`
が必要ですが、対応しているブラウザーは限られます。未対応のブラウザーも対象にする場合は`,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),` と `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:n.jsx(r.code,{children:`Intl.DisplayNames`})}),` を使い、`,n.jsx(r.code,{children:`props`}),` は `,n.jsx(r.code,{children:`DisplayNameOptions`}),` に対応します。`,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`ポリフィル`}),`が必要な場合があります。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` FormatDisplayNameOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`unknown`}),n.jsx(r.span,{className:`token operator`,children:`>`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsxs(r.p,{children:[`ロケールが `,n.jsx(r.code,{children:`en`}),` の場合:`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="language" value="zh-Hans-SG" />
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="currency" value="JPY" />
`})}),`
`,n.jsxs(r.h2,{id:`formattedmessage`,children:[`FormattedMessage`,n.jsx(r.a,{className:`header-link`,href:`#formattedmessage`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`このコンポーネントは `,n.jsx(r.a,{href:`/docs/react-intl/api#formatmessage`,children:n.jsx(r.code,{children:`formatMessage`})}),` API を使い、`,n.jsx(r.code,{children:`props`}),` は`,n.jsx(r.a,{href:`#%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E3%83%87%E3%82%A3%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%97%E3%82%BF%E3%83%BC`,children:`メッセージディスクリプター`}),`に対応します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`プロパティ:`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    values`,n.jsx(r.span,{className:`token operator`,children:`:`}),` object`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    tagName`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunks`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`メッセージ構文`,children:[`メッセージ構文`,n.jsx(r.a,{className:`header-link`,href:`#メッセージ構文`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`文字列やメッセージのフォーマットは React Intl の最も重要な機能の 1 つです。`,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU のメッセージフォーマット`}),`を基盤とし、`,n.jsx(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`ICU メッセージ構文`}),`を使います。この構文を使えば、単純なものから複雑なものまでさまざまなメッセージを定義して翻訳し、実行時にフォーマットできます。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`単純なメッセージ:`})}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`Hello, {name}
`})})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`複雑なメッセージ:`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`Hello, {name}, you have {itemCount, plural,
`}),n.jsx(r.span,{className:`code-line`,children:`    =0 {no items}
`}),n.jsx(r.span,{className:`code-line`,children:`    one {# item}
`}),n.jsx(r.span,{className:`code-line`,children:`    other {# items}
`}),n.jsx(r.span,{className:`code-line`,children:`}.
`})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`参照:`}),` `,n.jsx(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`メッセージ構文ガイド`})]}),`
`,n.jsxs(r.h3,{id:`メッセージディスクリプター`,children:[`メッセージディスクリプター`,n.jsx(r.a,{className:`header-link`,href:`#メッセージディスクリプター`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl にはメッセージディスクリプターという概念があります。アプリのデフォルトのメッセージや文字列を定義するもので、`,n.jsx(r.code,{children:`<FormattedMessage>`}),` の props はメッセージディスクリプターに対応します。メッセージディスクリプターは文字列やメッセージの翻訳に必要なデータを提供するのに適しており、次のプロパティを含みます。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`id`}),`:`]}),` メッセージの一意で安定した識別子`]}),`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`description`}),`:`]}),` UI での使い方を翻訳者に伝えるための文脈情報`]}),`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`defaultMessage`}),`:`]}),` デフォルトメッセージ（通常は英語）`]}),`
`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  id`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  description`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(i,{type:`info`,title:`メッセージディスクリプターのコンパイル`,children:n.jsxs(r.p,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),` と
`,n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`
パッケージを使うと、JavaScript
ソースファイル内で定義したメッセージディスクリプターを AST
にコンパイルして、パフォーマンスを向上できます。`]})}),`
`,n.jsxs(r.h3,{id:`メッセージのフォーマット時のフォールバック`,children:[`メッセージのフォーマット時のフォールバック`,n.jsx(r.a,{className:`header-link`,href:`#メッセージのフォーマット時のフォールバック`,children:`#`})]}),`
`,n.jsx(r.p,{children:`メッセージのフォーマット API には、フォーマットに失敗しがちな状況に備えてフォールバックが用意されており、少なくとも空でない文字列は常に返すようになっています。フォールバックの手順は次のとおりです。`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`id`}),` に対応する翻訳済みメッセージを `,n.jsx(r.a,{href:`#intlprovider`,children:n.jsx(r.code,{children:`<IntlProvider>`})}),` に渡されたものから検索し、フォーマットします。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`defaultMessage`}),` のフォーマットにフォールバックします。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`id`}),` に対応する翻訳済みメッセージの元の文字列にフォールバックします。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`defaultMessage`}),` の元の文字列にフォールバックします。`]}),`
`,n.jsxs(r.li,{children:[`メッセージの `,n.jsx(r.code,{children:`id`}),` そのものにフォールバックします。`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`使い方`,children:[`使い方`,n.jsx(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`デフォルトでは `,n.jsx(r.code,{children:`<FormattedMessage>`}),` はフォーマット済みの文字列を `,n.jsx(r.code,{children:`<React.Fragment>`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、別の `,n.jsx(r.code,{children:`tagName`}),`（`,n.jsx(r.code,{children:`'div'`}),` など）を指定するか、子要素として関数を渡します。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`例:`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, {name}!"
  values={{
    name: 'Eric',
  }}
/>
`})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`例:`}),` 子要素として関数を渡す場合`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage id="title">{txt => <h1>{txt}</h1>}</FormattedMessage>
`})}),`
`,n.jsx(i,{type:`info`,title:`単純なメッセージ`,children:n.jsxs(r.p,{children:[`メッセージはプレースホルダーを `,n.jsx(r.em,{children:`含まない`}),`
単純な文字列でもかまいません。これが最も一般的なメッセージの形式です。この場合の処理は高度に最適化されていますが、`,n.jsx(r.a,{href:`#%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E3%81%AE%E3%83%95%E3%82%A9%E3%83%BC%E3%83%9E%E3%83%83%E3%83%88%E6%99%82%E3%81%AE%E3%83%95%E3%82%A9%E3%83%BC%E3%83%AB%E3%83%90%E3%83%83%E3%82%AF`,children:`フォールバック処理`}),`の利点も引き続き得られます。`]})}),`
`,n.jsxs(r.h3,{id:`リッチテキストのフォーマット`,children:[`リッチテキストのフォーマット`,n.jsx(r.a,{className:`header-link`,href:`#リッチテキストのフォーマット`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`型付きディスクリプターでは、`,n.jsx(r.code,{children:`MessageTag`}),` コントラクトによってコールバックの引数が `,n.jsx(r.code,{children:`React.ReactNode[]`}),` と推論されるため、コールバックに型注釈は不要です。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageTag`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` greeting `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`b`,n.jsx(r.span,{className:`token operator`,children:`:`}),` MessageTag`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'greeting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello <b>world</b>'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`typed`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`Greeting`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsxs(r.span,{className:`token spread`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token spread operator`,children:`...`}),`greeting`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsx(r.span,{className:`code-line`,children:n.jsxs(r.span,{className:`token tag`,children:[`      `,n.jsx(r.span,{className:`token attr-name`,children:`values`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token function-variable function`,children:`b`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` chunks `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`chunks`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`<FormattedMessage>`}),` はリッチテキストのフォーマットにも対応しています。メッセージ内に XML タグを指定し、`,n.jsx(r.code,{children:`values`}),` プロパティでそのタグを解決します。例を示します。`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, <b>Eric</b> {icon}"
  values={{
    b: chunks => <b>{chunks}</b>,
    icon: <svg />,
  }}
/>
`})}),`
`,n.jsx(r.p,{children:`XML タグを埋め込めるようにしたのは、文字列の一部にスタイルを適用する際にも文脈を失わないようにするためです。もう少し複雑な例を見てみましょう。`}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        className="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong className="important">{chunks}</strong>,
  }}
/>
`})}),`
`,n.jsxs(r.h3,{id:`子要素として関数を渡す場合`,children:[`子要素として関数を渡す場合`,n.jsx(r.a,{className:`header-link`,href:`#子要素として関数を渡す場合`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`リッチテキストのフォーマットでは `,n.jsx(r.code,{children:`ReactElement`}),` を埋め込めるため、子要素として関数を渡す場合、その関数はフォーマット済みのメッセージの各部分をまとめて 1 つの引数として受け取ります。`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        className="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong className="important">{chunks}</strong>,
  }}
>
  {chunks => <h2>{chunks}</h2>}
</FormattedMessage>
`})}),`
`,n.jsxs(r.p,{children:[`リッチテキスト全体をまとめて翻訳することで、翻訳の品質が向上します。これで Mozilla の `,n.jsx(r.a,{href:`https://projectfluent.org/`,children:`fluent`}),`（`,n.jsx(r.code,{children:`overlays`}),` という概念を使用）など、他の翻訳ライブラリと同等の機能も利用できます。`]}),`
`,n.jsxs(r.p,{children:[`この仕組みを拡張すれば、`,n.jsx(r.a,{href:`https://daringfireball.net/projects/markdown/`,children:`Markdown`}),` など他のリッチテキスト形式も利用できる可能性があります。`]}),`
`,n.jsxs(r.h2,{id:`formattedduration`,children:[`FormattedDuration`,n.jsx(r.a,{className:`header-link`,href:`#formattedduration`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`./api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),` を使って期間をレンダリングします。`,n.jsx(r.code,{children:`value`}),` は期間の単位を含むオブジェクトです。フォーマットオプションは props として渡すか、`,n.jsx(r.code,{children:`format`}),` でプロバイダーの `,n.jsx(r.code,{children:`formats.duration`}),` から選択できます。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlProvider`}),` locale`,n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token string`,children:`"en"`}),` formats`,n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`clock`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`style`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`hours`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`format`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`clock`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` seconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`42`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsxs(r.span,{className:`token special-attr`,children:[n.jsx(r.span,{className:`token attr-name`,children:`style`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),n.jsx(r.span,{className:`token value css language-css`,children:`long`}),n.jsx(r.span,{className:`token punctuation`,children:`"`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`レンダリング関数がなければ、コンポーネントはプロバイダーの `,n.jsx(r.code,{children:`textComponent`}),`（または React フラグメント）を使います。ロケールやフォーマットが変わると更新されます。ネイティブの `,n.jsx(r.code,{children:`Intl.DurationFormat`}),` サポートまたは `,n.jsxs(r.a,{href:`/docs/polyfills/intl-durationformat`,children:[n.jsx(r.code,{children:`@formatjs/intl-durationformat`}),` ポリフィル`]}),`が必要です。`]}),`
`,n.jsxs(r.h2,{id:`formatteddurationparts`,children:[`FormattedDurationParts`,n.jsx(r.a,{className:`header-link`,href:`#formatteddurationparts`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`./api#formatdurationtoparts`,children:n.jsx(r.code,{children:`formatDurationToParts`})}),` を `,n.jsx(r.code,{children:`FormattedDuration`}),` と同じ props で呼び出します。子要素として関数を渡す必要があります。この関数はローカライズされた各部分を受け取り、数値部分には期間の単位メタデータも含まれます。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` seconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`42`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsxs(r.span,{className:`token special-attr`,children:[n.jsx(r.span,{className:`token attr-name`,children:`style`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),n.jsx(r.span,{className:`token value css language-css`,children:`long`}),n.jsx(r.span,{className:`token punctuation`,children:`"`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parts `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`span`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`      `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parts`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`map`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`part`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` index`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`type`}),` `,n.jsx(r.span,{className:`token operator`,children:`===`}),` `,n.jsx(r.span,{className:`token string`,children:`'integer'`}),` `,n.jsx(r.span,{className:`token operator`,children:`?`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`b`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`key`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`index`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`value`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`b`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),` `,n.jsx(r.span,{className:`token operator`,children:`:`}),` part`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`value`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`span`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};