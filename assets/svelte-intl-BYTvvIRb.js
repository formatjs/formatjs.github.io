import{n as e,t}from"./index-CsPPTqLJ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`このライブラリは Svelte 5 向けに FormatJS の国際化バインディングを提供します。`}),`
`,(0,n.jsxs)(r.h2,{id:`インストール`,children:[`インストール`,(0,n.jsx)(r.a,{className:`header-link`,href:`#インストール`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-S`}),` @formatjs/svelte-intl
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`使い方`,children:[`使い方`,(0,n.jsx)(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`intl インスタンスを作成し、Svelte の `,(0,n.jsx)(r.a,{href:`https://svelte.dev/docs/svelte/context`,children:`Context API`}),` を使ってコンポーネントツリーに提供します。`]}),`
`,(0,n.jsxs)(r.h3,{id:`プロバイダーの設定`,children:[`プロバイダーの設定`,(0,n.jsx)(r.a,{className:`header-link`,href:`#プロバイダーの設定`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ルートコンポーネント（`,(0,n.jsx)(r.code,{children:`App.svelte`}),` など）で次のように設定します。`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {createIntl, provideIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = createIntl({
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    locale: 'en',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    defaultLocale: 'en',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    messages: {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      greeting: 'Hello, {name}!',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  })
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  provideIntl(intl)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<slot />
`})]})}),`
`,(0,n.jsxs)(r.h3,{id:`intl-の利用`,children:[`intl の利用`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intl-の利用`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`任意の子孫コンポーネントで `,(0,n.jsx)(r.code,{children:`useIntl()`}),` を使って intl オブジェクトにアクセスできます。`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {intl.formatMessage({id: 'greeting'}, {name: 'World'})}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {intl.formatNumber(1000, {style: 'currency', currency: 'USD'})}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {intl.formatDate(new Date(), {dateStyle: 'full'})}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`IntlShape`}),` のメソッドの一覧は `,(0,n.jsx)(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` を参照してください。`]}),`
`,(0,n.jsxs)(r.h3,{id:`単独での使用コンテキストなし`,children:[`単独での使用（コンテキストなし）`,(0,n.jsx)(r.a,{className:`header-link`,href:`#単独での使用コンテキストなし`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Svelte のコンテキストなしで `,(0,n.jsx)(r.code,{children:`createIntl`}),` を直接使うこともできます。ユーティリティファイルやサーバー側のコードで便利です。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`createIntl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` createIntlCache`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` cache `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntlCache`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` intl `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    defaultLocale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`greeting`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello, {name}!'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`  cache
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'greeting'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`name`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'World'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`リッチテキストと-html-のフォーマット`,children:[`リッチテキストと HTML のフォーマット`,(0,n.jsx)(r.a,{className:`header-link`,href:`#リッチテキストと-html-のフォーマット`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`リッチテキストに React 要素を使う `,(0,n.jsx)(r.code,{children:`react-intl`}),` とは異なり、Svelte には VNode に相当する型がありません。次の 2 つの方法があります。`]}),`
`,(0,n.jsxs)(r.h3,{id:`html-の使用簡単`,children:[(0,n.jsx)(r.code,{children:`{@html}`}),` の使用（簡単）`,(0,n.jsx)(r.a,{className:`header-link`,href:`#html-の使用簡単`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{@html}`}),` を使って `,(0,n.jsx)(r.code,{children:`formatMessage`}),` が返した HTML をレンダリングします。`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  // Message: "Welcome, <b>{name}</b>!"
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  {@html intl.formatMessage(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {id: 'welcome', defaultMessage: 'Welcome, <b>{name}</b>!'},
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {name: userName}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  )}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{@html}`}),` はエスケープされていない HTML をレンダリングします。XSS 脆弱性を防ぐため、補間する値が信頼できるか、サニタイズ済みであることを確認してください。`]})}),`
`,(0,n.jsxs)(r.h3,{id:`リッチテキストのコールバックの使用安全`,children:[`リッチテキストのコールバックの使用（安全）`,(0,n.jsx)(r.a,{className:`header-link`,href:`#リッチテキストのコールバックの使用安全`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`XSS を防いでリッチテキストを扱うには、`,(0,n.jsx)(r.code,{children:`formatMessage`}),` のタグコールバックでメッセージを分割してから、各部分を Svelte のマークアップでレンダリングします。`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  // Message: "Read the <link>docs</link> for more info."
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const parts = intl.formatMessage(
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      id: 'info',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      defaultMessage: 'Read the <link>docs</link> for more info.',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:'      link: (chunks) => `<a href="/docs">${chunks}</a>`,\n'}),(0,n.jsx)(r.span,{className:`code-line`,children:`    }
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  )
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>{@html parts}</p>
`})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`T = string`}),` が `,(0,n.jsx)(r.code,{children:`@formatjs/svelte-intl`}),` での型指定なので、リッチテキストのタグコールバックは文字列を受け取って文字列を返します。結果のレンダリングには引き続き `,(0,n.jsx)(r.code,{children:`{@html}`}),` が必要ですが、翻訳者にはメッセージの構造が保持されます。`]}),`
`,(0,n.jsxs)(r.h2,{id:`メッセージの宣言`,children:[`メッセージの宣言`,(0,n.jsx)(r.a,{className:`header-link`,href:`#メッセージの宣言`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`静的解析と抽出には `,(0,n.jsx)(r.code,{children:`defineMessages`}),` と `,(0,n.jsx)(r.code,{children:`defineMessage`}),` を使います。`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-svelte code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  import {defineMessages, useIntl} from '@formatjs/svelte-intl'
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const messages = defineMessages({
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    greeting: {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      id: 'app.greeting',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      defaultMessage: 'Hello, {name}!',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      description: 'Greeting shown on homepage',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    farewell: {
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      id: 'app.farewell',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      defaultMessage: 'Goodbye!',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    },
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  })
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<\/script>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<h1>{intl.formatMessage(messages.greeting, {name: 'World'})}</h1>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`<p>{intl.formatMessage(messages.farewell)}</p>
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`api-リファレンス`,children:[`API リファレンス`,(0,n.jsx)(r.a,{className:`header-link`,href:`#api-リファレンス`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`エクスポート`}),(0,n.jsx)(r.th,{children:`説明`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`provideIntl`})}),(0,n.jsxs)(r.td,{children:[`Svelte の `,(0,n.jsx)(r.code,{children:`setContext`}),` で intl コンテキストを設定します。親コンポーネントで呼び出します。`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`useIntl`})}),(0,n.jsxs)(r.td,{children:[`Svelte の `,(0,n.jsx)(r.code,{children:`getContext`}),` で intl コンテキストを取得します。子孫コンポーネントで呼び出します。`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`intlKey`})}),(0,n.jsx)(r.td,{children:`コンテキストキーとして使う Symbol です。`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`createIntl`})}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`IntlShape`}),` インスタンスを作成します。`,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` から再エクスポートされます。`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`createIntlCache`})}),(0,n.jsxs)(r.td,{children:[(0,n.jsx)(r.code,{children:`createIntl`}),` 用のキャッシュを作成します。`,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` から再エクスポートされます。`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`defineMessages`})}),(0,n.jsx)(r.td,{children:`メッセージ抽出ツール用の恒等関数です。`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`defineMessage`})}),(0,n.jsx)(r.td,{children:`単一のメッセージを抽出するための恒等関数です。`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` のすべての型とエラークラスも再エクスポートされます。`]}),`
`,(0,n.jsxs)(r.h2,{id:`ツール`,children:[`ツール`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ツール`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatjs`}),` ツールチェーンは `,(0,n.jsx)(r.code,{children:`.svelte`}),` ファイルに対応しています。`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: `,(0,n.jsx)(r.code,{children:`.svelte`}),` ファイルを `,(0,n.jsx)(r.code,{children:`eslint-plugin-svelte`}),` 経由で扱えます。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: `,(0,n.jsx)(r.code,{children:`.svelte`}),` SFC ファイル（`,(0,n.jsx)(r.code,{children:`<script>`}),` ブロックとテンプレート式の両方）からのメッセージ抽出に対応しています。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: `,(0,n.jsx)(r.code,{children:`babel`}),` のバンドル時にメッセージをコンパイルします。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: `,(0,n.jsx)(r.code,{children:`TypeScript`}),` のバンドル時にメッセージをコンパイルします。`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`メッセージの抽出`,children:[`メッセージの抽出`,(0,n.jsx)(r.a,{className:`header-link`,href:`#メッセージの抽出`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatjs extract `,(0,n.jsx)(r.span,{className:`token string`,children:`"src/**/*.{ts,svelte}"`}),` --out-file lang.json
`]})})}),`
`,(0,n.jsx)(r.p,{children:`CLI は次の箇所からメッセージを抽出します。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`<script>`}),` と `,(0,n.jsx)(r.code,{children:`<script module>`}),` のブロック`]}),`
`,(0,n.jsxs)(r.li,{children:[`テンプレート式: `,(0,n.jsx)(r.code,{children:`{intl.formatMessage(...)}`}),`、属性バインディング、`,(0,n.jsx)(r.code,{children:`{#if}`}),`、`,(0,n.jsx)(r.code,{children:`{#each}`}),`、`,(0,n.jsx)(r.code,{children:`{@const}`}),` など`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`型付きメッセージと移行`,children:[`型付きメッセージと移行`,(0,n.jsx)(r.a,{className:`header-link`,href:`#型付きメッセージと移行`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`バージョン 2 では TypeScript 5.4 以降が必要です。メッセージヘルパーは `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` とコントラクトを共有するようになりました。返されるディスクリプターとカタログエントリーは読み取り専用です。変更せず、新しいディスクリプターを作成してください。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`defineMessage`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`readonly`}),` count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, number} items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`typed`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` はカタログの各エントリーに個別の値のコントラクトを付与します。実行時、ヘルパーは元のオブジェクトを返します。型引数はコントラクトを宣言するもので、ICU リテラルを解析するわけではありません。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatMessage`}),` と `,(0,n.jsx)(r.code,{children:`$t`}),` では、第 1 型引数が値のコントラクト、第 2 型引数がリッチテキストの出力型です。既存の出力型の型引数は 2 番目に移動してください。型引数を指定しない場合でも型付きディスクリプターの検証は維持され、未登録の通常のディスクリプターは引き続き緩やかにチェックされます。Vue では設定済みの VNode 出力を使い、Svelte では文字列を使います。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};