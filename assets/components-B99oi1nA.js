import{n as e,t}from"./index-ZWxNOULB.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`React Intl は、i18n コンテキストを設定し、Web UI に表示する日付、数値、文字列をフォーマットするための宣言的な手段として、React コンポーネント群を提供しています。これらのコンポーネントは React Intl の命令型 `,(0,n.jsx)(r.a,{href:`api`,children:`API`}),` を使って React 要素をレンダリングします。`]}),`
`,(0,n.jsxs)(r.h2,{id:`なぜコンポーネントを使うのか`,children:[`なぜコンポーネントを使うのか`,(0,n.jsx)(r.a,{className:`header-link`,href:`#なぜコンポーネントを使うのか`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`<Formatted*>`}),` コンポーネントを使うと、React らしい方法でアプリに国際化を組み込めます。さらに、常に命令型 API を直接使う場合と比べて、次の利点があります。`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`他の React コンポーネントと自然に組み合わせられる React 要素をレンダリングできます。`}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` で文字列やメッセージのリッチテキストのフォーマットに対応します。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`<FormattedRelativeTime>`}),` のように時間の経過に応じて更新するなど、高度な機能を実装できます。`]}),`
`,(0,n.jsx)(r.li,{children:`TypeScript の型定義を提供します。`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`intlprovider`,children:[`IntlProvider`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intlprovider`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl はプロバイダーパターンを使って、i18n コンテキストのスコープをコンポーネントツリーに限定します。これにより、現在のロケールや翻訳済み文字列・メッセージの集合などをコンポーネントツリーのルートで設定し、`,(0,n.jsx)(r.code,{children:`<Formatted*>`}),` コンポーネントから利用できます。`,(0,n.jsx)(r.a,{href:`http://redux.js.org/`,children:`Redux`}),` などの Flux フレームワークがコンポーネントツリー内でストアへのアクセスを提供する仕組みと同じ考え方です。`]}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsxs)(r.p,{children:[`React Intl を使うすべてのアプリで、`,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),` または `,(0,n.jsx)(r.code,{children:`<RawIntlProvider>`}),` コンポーネントを使う必要があります。`]})}),`
`,(0,n.jsx)(r.p,{children:`このコンポーネントはツリーの i18n コンテキストを設定するために使います。通常はアプリのルートコンポーネントをこのコンポーネントで囲み、アプリ全体が設定済みの i18n コンテキストに含まれるようにします。設定できる i18n 関連の props は次のとおりです。`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`interface`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlConfig`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  formats`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` MessageFormatElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultLocale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultFormats`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` CustomFormats
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  timeZone`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  textComponent`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` React`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`ComponentType `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`keyof`}),` React`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token constant`,children:`JSX`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`IntrinsicElements
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  wrapRichTextChunksInFragment`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`boolean`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultRichTextElements`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` FormatXMLElementFn`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),`React`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`ReactNode`,(0,n.jsx)(r.span,{className:`token operator`,children:`>>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`onError`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`err`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`void`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`localeformatsmessages`,children:[`locale、formats、messages`,(0,n.jsx)(r.a,{className:`header-link`,href:`#localeformatsmessages`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ユーザーの現在のロケールと、アプリのレンダリングに使う設定です。一方、`,(0,n.jsx)(r.code,{children:`defaultLocale`}),` と `,(0,n.jsx)(r.code,{children:`defaultFormats`}),` はフォールバック時や開発時に使うアプリのデフォルト設定です。`,(0,n.jsx)(r.code,{children:`defaultMessages`}),` がないのは、各`,(0,n.jsx)(r.a,{href:`#%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E3%83%87%E3%82%A3%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%97%E3%82%BF%E3%83%BC`,children:`メッセージディスクリプター`}),`が `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` を提供するためです。`]}),`
`,(0,n.jsxs)(r.h3,{id:`defaultlocale-と-defaultformats`,children:[`defaultLocale と defaultFormats`,(0,n.jsx)(r.a,{className:`header-link`,href:`#defaultlocale-と-defaultformats`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`メッセージが未翻訳の場合（`,(0,n.jsx)(r.code,{children:`messages`}),` にない場合）に使うデフォルトのロケールとフォーマットです。`,(0,n.jsx)(r.code,{children:`defaultLocale`}),` には `,(0,n.jsx)(r.code,{children:`defaultMessage`}),` の宣言に使ったロケールを指定し、文全体のロケールを統一してください。`,(0,n.jsx)(r.code,{children:`defaultLocale`}),` が未指定または誤って設定されていると、文は英語なのに埋め込まれた日時はスペイン語になるといったことが起こり得ます。`]}),`
`,(0,n.jsxs)(r.h3,{id:`textcomponent`,children:[`textComponent`,(0,n.jsx)(r.a,{className:`header-link`,href:`#textcomponent`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl の `,(0,n.jsx)(r.code,{children:`<Formatted*>`}),` コンポーネントのデフォルトのラッパーを設定できます。指定しない場合は `,(0,n.jsx)(r.a,{href:`https://reactjs.org/docs/fragments.html`,children:(0,n.jsx)(r.code,{children:`<React.Fragment>`})}),` が使われます。V3 より前は代わりに `,(0,n.jsx)(r.code,{children:`span`}),` が使われていました。詳しくは`,(0,n.jsx)(r.a,{href:`upgrade-guide-3.x`,children:`移行ガイド`}),`を参照してください。`]}),`
`,(0,n.jsxs)(r.h3,{id:`onerror`,children:[`onError`,(0,n.jsx)(r.a,{className:`header-link`,href:`#onerror`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`カスタムエラーハンドラーを指定できます。デフォルトでは、エラーメッセージのログ出力に `,(0,n.jsx)(r.code,{children:`console.error`}),` を使います。ただし、`,(0,n.jsx)(r.code,{children:`NODE_ENV`}),` が `,(0,n.jsx)(r.code,{children:`production`}),` に設定されている場合は出力しません。`]}),`
`,(0,n.jsxs)(r.h3,{id:`onwarn`,children:[`onWarn`,(0,n.jsx)(r.a,{className:`header-link`,href:`#onwarn`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`カスタム警告ハンドラーを指定できます。デフォルトでは、警告メッセージのログ出力に `,(0,n.jsx)(r.code,{children:`console.warn`}),` を使います。ただし、`,(0,n.jsx)(r.code,{children:`NODE_ENV`}),` が `,(0,n.jsx)(r.code,{children:`production`}),` に設定されている場合は出力しません。`]}),`
`,(0,n.jsxs)(r.h3,{id:`wraprichtextchunksinfragment`,children:[`wrapRichTextChunksInFragment`,(0,n.jsx)(r.a,{className:`header-link`,href:`#wraprichtextchunksinfragment`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`リッチテキストメッセージをフォーマットすると、出力は `,(0,n.jsx)(r.code,{children:`Array<string | React.ReactElement>`}),` 型になり、key に関するエラーが発生します。この設定は出力を 1 つの `,(0,n.jsx)(r.code,{children:`React.Fragment`}),` で囲み、エラーを抑制します。`]}),`
`,(0,n.jsxs)(r.h3,{id:`defaultrichtextelements`,children:[`defaultRichTextElements`,(0,n.jsx)(r.a,{className:`header-link`,href:`#defaultrichtextelements`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`タグとリッチテキストのフォーマット関数を対応付けるマップです。`,(0,n.jsx)(r.code,{children:`<b>`}),` や `,(0,n.jsx)(r.code,{children:`<p>`}),` などの一般的なタグのフォーマットを一元管理したり、コードベース内で特定のデザインシステムを徹底したりするために使います（`,(0,n.jsx)(r.code,{children:`<a>`}),` や `,(0,n.jsx)(r.code,{children:`<button>`}),` の標準化など）。背景については `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/issues/1752`,children:`https://github.com/formatjs/formatjs/issues/1752`}),` を参照してください。`]}),`
`,(0,n.jsxs)(r.p,{children:[`これらの設定用の props は、`,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),` 固有の props と組み合わせて使います。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlConfig`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactNode`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`最後に、子要素は `,(0,n.jsx)(r.code,{children:`<IntlProvider>`}),` に `,(0,n.jsx)(r.em,{children:`必ず`}),` 渡してください。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`App`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDate`})]}),`
`]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`importantDate`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`year`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`numeric`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`month`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`long`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`day`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`numeric`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`weekday`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`long`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),`
`]})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactDOM`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`render`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlProvider`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`locale`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token dom variable`,children:`navigator`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`language`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`App`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`importantDate`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token number`,children:`1459913574887`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlProvider`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token dom variable`,children:`document`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`getElementById`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'container'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`navigator.language`}),` が `,(0,n.jsx)(r.code,{children:`"fr"`}),` の場合:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`mardi 5 avril 2016`,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`div`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,(0,n.jsxs)(r.h2,{id:`rawintlprovider`,children:[`RawIntlProvider`,(0,n.jsx)(r.a,{className:`header-link`,href:`#rawintlprovider`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`これは `,(0,n.jsx)(r.code,{children:`React.Context.Provider`}),` オブジェクトで、`,(0,n.jsx)(r.code,{children:`IntlProvider`}),` が内部で使っています。`,(0,n.jsx)(r.code,{children:`createIntl`}),` と組み合わせて使えます。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// This is optional but highly recommended`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// since it prevents memory leak`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` cache `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntlCache`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` intl `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'fr-FR'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` cache`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Pass it to IntlProvider`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`foo`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`RawIntlProvider`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddate`,children:[`FormattedDate`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddate`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`日時、各部分、範囲を扱うコンポーネントは、ランタイムのフォーマッターが対応していれば `,(0,n.jsx)(r.a,{href:`./api#temporal-%E3%81%AE%E5%85%A5%E5%8A%9B`,children:`Temporal の入力`}),`を受け付けます。`]}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdate`,children:(0,n.jsx)(r.code,{children:`formatDate`})}),` と `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` の API を使い、`,(0,n.jsx)(r.code,{children:`props`}),` は前述の `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` に対応します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`デフォルトでは `,(0,n.jsx)(r.code,{children:`<FormattedDate>`}),` はフォーマット済みの日付を `,(0,n.jsx)(r.code,{children:`<React.Fragment>`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDate value={new Date(1459832991883)} />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`オプションを指定した例:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDate
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
/>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddateparts`,children:[`FormattedDateParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddateparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`ブラウザーのサポート`,children:(0,n.jsxs)(r.p,{children:[`この機能には
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`
が必要ですが、古いブラウザーでは使えません。古いブラウザーも対象にする場合は`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは、`,(0,n.jsx)(r.code,{children:`FormattedDate`}),` をさらにカスタマイズできるよう、子要素の関数からフォーマット済みの日付の各部分にアクセスできるようにします。利用可能な部分の一覧は`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`こちら`}),`を参照してください。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`parts`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDateParts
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
`,(0,n.jsxs)(r.h2,{id:`formattedtime`,children:[`FormattedTime`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedtime`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formattime`,children:(0,n.jsx)(r.code,{children:`formatTime`})}),` と `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` の API を使い、`,(0,n.jsx)(r.code,{children:`props`}),` は前述の `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` に対応します。デフォルトは次のとおりです。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    hour`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    minute`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`デフォルトでは `,(0,n.jsx)(r.code,{children:`<FormattedTime>`}),` はフォーマット済みの時刻を `,(0,n.jsx)(r.code,{children:`React.Fragment`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedTime value={new Date(1459832991883)} />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedtimeparts`,children:[`FormattedTimeParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedtimeparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`ブラウザーのサポート`,children:(0,n.jsxs)(r.p,{children:[`この機能には
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`
が必要ですが、古いブラウザーでは使えません。古いブラウザーも対象にする場合は`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは、`,(0,n.jsx)(r.code,{children:`FormattedTime`}),` をさらにカスタマイズできるよう、子要素の関数からフォーマット済みの日付の各部分にアクセスできるようにします。利用可能な部分の一覧は`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`こちら`}),`を参照してください。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`parts`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatPart`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedTimeParts value={new Date(1459832991883)}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedTimeParts>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddatetimerange`,children:[`FormattedDateTimeRange`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddatetimerange`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`ブラウザーのサポート`,children:(0,n.jsxs)(r.p,{children:[`この機能には Stage 3 の API
`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Intl.DateTimeFormat.prototype.formatRange`}),`
が必要ですが、対応しているブラウザーは限られます。未対応のブラウザーも対象にする場合は`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdatetimerange`,children:(0,n.jsx)(r.code,{children:`formatDateTimeRange`})}),` と `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` の API を使い、`,(0,n.jsx)(r.code,{children:`props`}),` は前述の `,(0,n.jsx)(r.code,{children:`DateTimeFormatOptions`}),` に対応します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    from`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    to`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Date`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`デフォルトでは `,(0,n.jsx)(r.code,{children:`<FormattedDateTimeRange>`}),` はフォーマット済みの時刻を `,(0,n.jsx)(r.code,{children:`React.Fragment`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDateTimeRange
  from={new Date('2020-1-1')}
  to={new Date('2020-1-15')}
/>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedrelativetime`,children:[`FormattedRelativeTime`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedrelativetime`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`ブラウザーのサポート`,children:(0,n.jsxs)(r.p,{children:[`この機能には
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`
が必要ですが、対応しているブラウザーは限られます。未対応のブラウザーも対象にする場合は`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:(0,n.jsx)(r.code,{children:`formatRelativeTime`})}),` API を使い、`,(0,n.jsx)(r.code,{children:`props`}),` は次の相対時間のフォーマットオプションに対応します。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`RelativeTimeFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  numeric`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'always'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'auto'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  style`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'short'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'narrow'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`props の型:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` RelativeTimeFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    unit`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Unit`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    updateIntervalInSeconds`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`デフォルトでは `,(0,n.jsx)(r.code,{children:`<FormattedRelativeTime>`}),` はフォーマット済みの相対時間を `,(0,n.jsx)(r.code,{children:`React.Fragment`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={0} numeric="auto" updateIntervalInSeconds={1} />
`})}),`
`,(0,n.jsx)(i,{type:`info`,title:`最大間隔`,children:(0,n.jsxs)(r.p,{children:[`コンポーネントを再レンダリングする最大間隔は `,(0,n.jsx)(r.code,{children:`updateIntervalInSeconds`}),`
で調整できます。偽と評価される値を指定すると自動更新が無効になります。更新は自動的に調整され、次の
`,(0,n.jsx)(r.em,{children:`表示が変わる時点`}),` に合わせてスケジュールされます。`]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.em,{children:`表示が変わる時点`}),` とは、次に `,(0,n.jsx)(r.code,{children:`value`}),` がその `,(0,n.jsx)(r.code,{children:`unit`}),` で整数になる時点です。例を示します。`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={-59} updateIntervalInSeconds={1} />
`})}),`
`,(0,n.jsxs)(r.p,{children:[`最初は `,(0,n.jsx)(r.code,{children:`59 seconds ago`}),` と表示され、1 秒後に `,(0,n.jsx)(r.code,{children:`1 minute ago`}),` と表示されます。そこから丸 1 分間は再レンダリングされず、1 分が経つと `,(0,n.jsx)(r.code,{children:`2 minutes ago`}),` と表示されます。`,(0,n.jsx)(r.code,{children:`1.2 minutes ago`}),` と表示しようとすることはありません。`]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`制限事項`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`updateIntervalInSeconds`}),` は `,(0,n.jsx)(r.code,{children:`unit`}),` が `,(0,n.jsx)(r.code,{children:`hour`}),`
より長い場合（`,(0,n.jsx)(r.code,{children:`day`}),`、`,(0,n.jsx)(r.code,{children:`week`}),`、`,(0,n.jsx)(r.code,{children:`quarter`}),`、`,(0,n.jsx)(r.code,{children:`year`}),`）には有効にできません。主な理由は、`,(0,n.jsx)(r.code,{children:`day`}),`
単位でタイムアウトを設定するのは実用的ではなく、1 日に含まれる `,(0,n.jsx)(r.code,{children:`ms`}),` の数が
`,(0,n.jsx)(r.code,{children:`setTimeout`}),` の受け付ける最大タイムアウトを超えるためです。`]})}),`
`,(0,n.jsxs)(r.h2,{id:`formattednumber`,children:[`FormattedNumber`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattednumber`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatnumber`,children:(0,n.jsx)(r.code,{children:`formatNumber`})}),` と `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` の API を使い、`,(0,n.jsx)(r.code,{children:`props`}),` は `,(0,n.jsx)(r.code,{children:`Intl.NumberFormatOptions`}),` に対応します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedNumber`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`デフォルトでは `,(0,n.jsx)(r.code,{children:`<FormattedNumber>`}),` はフォーマット済みの数値を `,(0,n.jsx)(r.code,{children:`React.Fragment`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`通貨の金額をフォーマットする例`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} style="currency" currency="USD" />
`})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`unit`}),` を使った数値のフォーマット`]})}),`
`,(0,n.jsxs)(r.p,{children:[`現在、この機能は ES2020 の `,(0,n.jsx)(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:`NumberFormat`}),` の一部です。`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`こちら`}),`でポリフィルを提供しており、`,(0,n.jsx)(r.code,{children:`react-intl`}),` の型では`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat#%E3%82%B5%E3%83%9D%E3%83%BC%E3%83%88%E3%81%95%E3%82%8C%E3%81%A6%E3%81%84%E3%82%8B%E5%8D%98%E4%BD%8D`,children:`仕様で認められた単位`}),`を渡せます。例を示します。`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  style="unit"
  unit="kilobyte"
  unitDisplay="narrow"
/>
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumber
  value={1000}
  unit="fahrenheit"
  unitDisplay="long"
  style="unit"
/>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattednumberparts`,children:[`FormattedNumberParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattednumberparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`ブラウザーのサポート`,children:(0,n.jsxs)(r.p,{children:[`この機能には
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatToParts`,children:`Intl.NumberFormat.prototype.formatToParts`}),`
が必要ですが、古いブラウザーでは使えません。古いブラウザーも対象にする場合は`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは、`,(0,n.jsx)(r.code,{children:`FormattedNumber`}),` をさらにカスタマイズできるよう、子要素の関数からフォーマット済みの数値の各部分にアクセスできるようにします。利用可能な部分の一覧は`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat/formatToParts`,children:`こちら`}),`を参照してください。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    format`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`parts`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`NumberFormatPart`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedNumberParts value={1000}>
  {parts => (
    <>
      <b>{parts[0].value}</b>
      {parts[1].value}
      <small>{parts[2].value}</small>
    </>
  )}
</FormattedNumberParts>
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedplural`,children:[`FormattedPlural`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedplural`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatplural`,children:(0,n.jsx)(r.code,{children:`formatPlural`})}),` API と `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:(0,n.jsx)(r.code,{children:`Intl.PluralRules`})}),` を使い、`,(0,n.jsx)(r.code,{children:`props`}),` は `,(0,n.jsx)(r.code,{children:`Intl.PluralRulesOptions`}),` に対応します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` PluralFormatOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`any`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    other`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    zero`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    one`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    two`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    few`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    many`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`formattedPlural`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`デフォルトでは `,(0,n.jsx)(r.code,{children:`<FormattedPlural>`}),` が`,(0,n.jsx)(r.a,{href:`http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html`,children:`複数形カテゴリ`}),`（`,(0,n.jsx)(r.code,{children:`zero`}),`、`,(0,n.jsx)(r.code,{children:`one`}),`、`,(0,n.jsx)(r.code,{children:`two`}),`、`,(0,n.jsx)(r.code,{children:`few`}),`、`,(0,n.jsx)(r.code,{children:`many`}),`、`,(0,n.jsx)(r.code,{children:`other`}),`）を選択し、対応する React 要素を `,(0,n.jsx)(r.code,{children:`React.Fragment`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、子要素として関数を渡します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedPlural value={10} one="message" other="messages" />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedlist`,children:[`FormattedList`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedlist`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`ブラウザーのサポート`,children:(0,n.jsxs)(r.p,{children:[`この機能には
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`
が必要ですが、対応しているブラウザーは限られます。未対応のブラウザーも対象にする場合は`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatlist`,children:(0,n.jsx)(r.code,{children:`formatList`})}),` API と `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),` を使います。props は `,(0,n.jsx)(r.code,{children:`Intl.ListFormatOptions`}),` に対応します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunksOrString`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`React`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsxs)(r.p,{children:[`ロケールが `,(0,n.jsx)(r.code,{children:`en`}),` の場合:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', 'myself', 'I']} />
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', <b>myself</b>, 'I']} />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedlistparts`,children:[`FormattedListParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedlistparts`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`ブラウザーのサポート`,children:(0,n.jsxs)(r.p,{children:[`この機能には
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`
が必要ですが、対応しているブラウザーは限られます。未対応のブラウザーも対象にする場合は`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#intlshape`,children:(0,n.jsx)(r.code,{children:`formatListToParts`})}),` API と `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),` を使います。props は `,(0,n.jsx)(r.code,{children:`Intl.ListFormatOptions`}),` に対応します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunks`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token known-class-name class-name`,children:`Array`}),(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`React`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsxs)(r.p,{children:[`ロケールが `,(0,n.jsx)(r.code,{children:`en`}),` の場合:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedListParts type="conjunction" value={['Me', 'myself', 'I']}>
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
`,(0,n.jsxs)(r.h2,{id:`formatteddisplayname`,children:[`FormattedDisplayName`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddisplayname`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`caution`,title:`ブラウザーのサポート`,children:(0,n.jsxs)(r.p,{children:[`この機能には
`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:`Intl.DisplayNames`}),`
が必要ですが、対応しているブラウザーは限られます。未対応のブラウザーも対象にする場合は`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`ポリフィル`}),`を使ってください。`]})}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:(0,n.jsx)(r.code,{children:`formatDisplayName`})}),` と `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:(0,n.jsx)(r.code,{children:`Intl.DisplayNames`})}),` を使い、`,(0,n.jsx)(r.code,{children:`props`}),` は `,(0,n.jsx)(r.code,{children:`DisplayNameOptions`}),` に対応します。`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`ポリフィル`}),`が必要な場合があります。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` FormatDisplayNameOptions `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    value`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`Record`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`unknown`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsxs)(r.p,{children:[`ロケールが `,(0,n.jsx)(r.code,{children:`en`}),` の場合:`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="language" value="zh-Hans-SG" />
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="currency" value="JPY" />
`})}),`
`,(0,n.jsxs)(r.h2,{id:`formattedmessage`,children:[`FormattedMessage`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedmessage`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`このコンポーネントは `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatmessage`,children:(0,n.jsx)(r.code,{children:`formatMessage`})}),` API を使い、`,(0,n.jsx)(r.code,{children:`props`}),` は`,(0,n.jsx)(r.a,{href:`#%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E3%83%87%E3%82%A3%E3%82%B9%E3%82%AF%E3%83%AA%E3%83%97%E3%82%BF%E3%83%BC`,children:`メッセージディスクリプター`}),`に対応します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`プロパティ:`})}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[`props`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`&`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    values`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` object`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    tagName`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`children`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`chunks`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`メッセージ構文`,children:[`メッセージ構文`,(0,n.jsx)(r.a,{className:`header-link`,href:`#メッセージ構文`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`文字列やメッセージのフォーマットは React Intl の最も重要な機能の 1 つです。`,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU のメッセージフォーマット`}),`を基盤とし、`,(0,n.jsx)(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`ICU メッセージ構文`}),`を使います。この構文を使えば、単純なものから複雑なものまでさまざまなメッセージを定義して翻訳し、実行時にフォーマットできます。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`単純なメッセージ:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsx)(r.code,{className:`code-highlight`,children:(0,n.jsx)(r.span,{className:`code-line`,children:`Hello, {name}
`})})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`複雑なメッセージ:`})}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`Hello, {name}, you have {itemCount, plural,
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    =0 {no items}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    one {# item}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    other {# items}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`}.
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`参照:`}),` `,(0,n.jsx)(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`メッセージ構文ガイド`})]}),`
`,(0,n.jsxs)(r.h3,{id:`メッセージディスクリプター`,children:[`メッセージディスクリプター`,(0,n.jsx)(r.a,{className:`header-link`,href:`#メッセージディスクリプター`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl にはメッセージディスクリプターという概念があります。アプリのデフォルトのメッセージや文字列を定義するもので、`,(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` の props はメッセージディスクリプターに対応します。メッセージディスクリプターは文字列やメッセージの翻訳に必要なデータを提供するのに適しており、次のプロパティを含みます。`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`id`}),`:`]}),` メッセージの一意で安定した識別子`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`description`}),`:`]}),` UI での使い方を翻訳者に伝えるための文脈情報`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsxs)(r.strong,{children:[(0,n.jsx)(r.code,{children:`defaultMessage`}),`:`]}),` デフォルトメッセージ（通常は英語）`]}),`
`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  id`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  description`,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`string`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(i,{type:`info`,title:`メッセージディスクリプターのコンパイル`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),` と
`,(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`
パッケージを使うと、JavaScript
ソースファイル内で定義したメッセージディスクリプターを AST
にコンパイルして、パフォーマンスを向上できます。`]})}),`
`,(0,n.jsxs)(r.h3,{id:`メッセージのフォーマット時のフォールバック`,children:[`メッセージのフォーマット時のフォールバック`,(0,n.jsx)(r.a,{className:`header-link`,href:`#メッセージのフォーマット時のフォールバック`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`メッセージのフォーマット API には、フォーマットに失敗しがちな状況に備えてフォールバックが用意されており、少なくとも空でない文字列は常に返すようになっています。フォールバックの手順は次のとおりです。`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`id`}),` に対応する翻訳済みメッセージを `,(0,n.jsx)(r.a,{href:`#intlprovider`,children:(0,n.jsx)(r.code,{children:`<IntlProvider>`})}),` に渡されたものから検索し、フォーマットします。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`defaultMessage`}),` のフォーマットにフォールバックします。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`id`}),` に対応する翻訳済みメッセージの元の文字列にフォールバックします。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`defaultMessage`}),` の元の文字列にフォールバックします。`]}),`
`,(0,n.jsxs)(r.li,{children:[`メッセージの `,(0,n.jsx)(r.code,{children:`id`}),` そのものにフォールバックします。`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`使い方`,children:[`使い方`,(0,n.jsx)(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`デフォルトでは `,(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` はフォーマット済みの文字列を `,(0,n.jsx)(r.code,{children:`<React.Fragment>`}),` 内にレンダリングします。レンダリングをカスタマイズするには、別の React 要素で囲むか（推奨）、別の `,(0,n.jsx)(r.code,{children:`tagName`}),`（`,(0,n.jsx)(r.code,{children:`'div'`}),` など）を指定するか、子要素として関数を渡します。`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:`例:`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, {name}!"
  values={{
    name: 'Eric',
  }}
/>
`})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:`例:`}),` 子要素として関数を渡す場合`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage id="title">{txt => <h1>{txt}</h1>}</FormattedMessage>
`})}),`
`,(0,n.jsx)(i,{type:`info`,title:`単純なメッセージ`,children:(0,n.jsxs)(r.p,{children:[`メッセージはプレースホルダーを `,(0,n.jsx)(r.em,{children:`含まない`}),`
単純な文字列でもかまいません。これが最も一般的なメッセージの形式です。この場合の処理は高度に最適化されていますが、`,(0,n.jsx)(r.a,{href:`#%E3%83%A1%E3%83%83%E3%82%BB%E3%83%BC%E3%82%B8%E3%81%AE%E3%83%95%E3%82%A9%E3%83%BC%E3%83%9E%E3%83%83%E3%83%88%E6%99%82%E3%81%AE%E3%83%95%E3%82%A9%E3%83%BC%E3%83%AB%E3%83%90%E3%83%83%E3%82%AF`,children:`フォールバック処理`}),`の利点も引き続き得られます。`]})}),`
`,(0,n.jsxs)(r.h3,{id:`リッチテキストのフォーマット`,children:[`リッチテキストのフォーマット`,(0,n.jsx)(r.a,{className:`header-link`,href:`#リッチテキストのフォーマット`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`型付きディスクリプターでは、`,(0,n.jsx)(r.code,{children:`MessageTag`}),` コントラクトによってコールバックの引数が `,(0,n.jsx)(r.code,{children:`React.ReactNode[]`}),` と推論されるため、コールバックに型注釈は不要です。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`FormattedMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageTag`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'react-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` greeting `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`defineMessage`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`b`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` MessageTag`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'greeting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello <b>world</b>'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`typed`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`Greeting`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedMessage`})]}),`
`]})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsxs)(r.span,{className:`token spread`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token spread operator`,children:`...`}),`greeting`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsxs)(r.span,{className:`token tag`,children:[`      `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`values`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token function-variable function`,children:`b`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),`
`]})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`<FormattedMessage>`}),` はリッチテキストのフォーマットにも対応しています。メッセージ内に XML タグを指定し、`,(0,n.jsx)(r.code,{children:`values`}),` プロパティでそのタグを解決します。例を示します。`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, <b>Eric</b> {icon}"
  values={{
    b: chunks => <b>{chunks}</b>,
    icon: <svg />,
  }}
/>
`})}),`
`,(0,n.jsx)(r.p,{children:`XML タグを埋め込めるようにしたのは、文字列の一部にスタイルを適用する際にも文脈を失わないようにするためです。もう少し複雑な例を見てみましょう。`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        class="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong class="important">{chunks}</strong>,
  }}
/>
`})}),`
`,(0,n.jsxs)(r.h3,{id:`子要素として関数を渡す場合`,children:[`子要素として関数を渡す場合`,(0,n.jsx)(r.a,{className:`header-link`,href:`#子要素として関数を渡す場合`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`リッチテキストのフォーマットでは `,(0,n.jsx)(r.code,{children:`ReactElement`}),` を埋め込めるため、子要素として関数を渡す場合、その関数はフォーマット済みのメッセージの各部分をまとめて 1 つの引数として受け取ります。`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="foo"
  defaultMessage="To buy a shoe, <a>visit our website</a> and <cta>buy a shoe</cta>"
  values={{
    a: chunks => (
      <a
        class="external_link"
        target="_blank"
        href="https://www.example.com/shoe"
      >
        {chunks}
      </a>
    ),
    cta: chunks => <strong class="important">{chunks}</strong>,
  }}
>
  {chunks => <h2>{chunks}</h2>}
</FormattedMessage>
`})}),`
`,(0,n.jsxs)(r.p,{children:[`リッチテキスト全体をまとめて翻訳することで、翻訳の品質が向上します。これで Mozilla の `,(0,n.jsx)(r.a,{href:`https://projectfluent.org/`,children:`fluent`}),`（`,(0,n.jsx)(r.code,{children:`overlays`}),` という概念を使用）など、他の翻訳ライブラリと同等の機能も利用できます。`]}),`
`,(0,n.jsxs)(r.p,{children:[`この仕組みを拡張すれば、`,(0,n.jsx)(r.a,{href:`https://daringfireball.net/projects/markdown/`,children:`Markdown`}),` など他のリッチテキスト形式も利用できる可能性があります。`]}),`
`,(0,n.jsxs)(r.h2,{id:`formattedduration`,children:[`FormattedDuration`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formattedduration`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`./api#formatduration`,children:(0,n.jsx)(r.code,{children:`formatDuration`})}),` を使って期間をレンダリングします。`,(0,n.jsx)(r.code,{children:`value`}),` は期間の単位を含むオブジェクトです。フォーマットオプションは props として渡すか、`,(0,n.jsx)(r.code,{children:`format`}),` でプロバイダーの `,(0,n.jsx)(r.code,{children:`formats.duration`}),` から選択できます。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlProvider`}),` locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),(0,n.jsx)(r.span,{className:`token string`,children:`"en"`}),` formats`,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`clock`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`style`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`hours`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` minutes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`format`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`clock`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`minutes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` seconds`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`42`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsxs)(r.span,{className:`token special-attr`,children:[(0,n.jsx)(r.span,{className:`token attr-name`,children:`style`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),(0,n.jsx)(r.span,{className:`token value css language-css`,children:`long`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`duration`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlProvider`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`レンダリング関数がなければ、コンポーネントはプロバイダーの `,(0,n.jsx)(r.code,{children:`textComponent`}),`（または React フラグメント）を使います。ロケールやフォーマットが変わると更新されます。ネイティブの `,(0,n.jsx)(r.code,{children:`Intl.DurationFormat`}),` サポートまたは `,(0,n.jsxs)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-durationformat`}),` ポリフィル`]}),`が必要です。`]}),`
`,(0,n.jsxs)(r.h2,{id:`formatteddurationparts`,children:[`FormattedDurationParts`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatteddurationparts`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`./api#formatdurationtoparts`,children:(0,n.jsx)(r.code,{children:`formatDurationToParts`})}),` を `,(0,n.jsx)(r.code,{children:`FormattedDuration`}),` と同じ props で呼び出します。子要素として関数を渡す必要があります。この関数はローカライズされた各部分を受け取り、数値部分には期間の単位メタデータも含まれます。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`value`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`minutes`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` seconds`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`42`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsxs)(r.span,{className:`token special-attr`,children:[(0,n.jsx)(r.span,{className:`token attr-name`,children:`style`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),(0,n.jsx)(r.span,{className:`token value css language-css`,children:`long`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`  `}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`parts `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`span`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`      `}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`parts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`map`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` index`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token arrow operator`,children:`=>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`===`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'integer'`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`?`}),` `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`b`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`key`}),(0,n.jsxs)(r.span,{className:`token script language-javascript`,children:[(0,n.jsx)(r.span,{className:`token script-punctuation punctuation`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`index`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`value`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`b`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` part`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token property-access`,children:`value`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`,children:`    `}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`span`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token plain-text`,children:`
`})]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token plain-text`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),(0,n.jsx)(r.span,{className:`token class-name`,children:`FormattedDurationParts`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};