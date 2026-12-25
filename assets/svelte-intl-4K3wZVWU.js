import{n as e,t}from"./index-DYQJrtix.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`このライブラリは Svelte 5 向けに FormatJS の国際化バインディングを提供します。`}),`
`,n.jsxs(r.h2,{id:`インストール`,children:[`インストール`,n.jsx(r.a,{className:`header-link`,href:`#インストール`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-S`}),` @formatjs/svelte-intl
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`使い方`,children:[`使い方`,n.jsx(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`intl インスタンスを作成し、Svelte の `,n.jsx(r.a,{href:`https://svelte.dev/docs/svelte/context`,children:`Context API`}),` を使ってコンポーネントツリーに提供します。`]}),`
`,n.jsxs(r.h3,{id:`プロバイダーの設定`,children:[`プロバイダーの設定`,n.jsx(r.a,{className:`header-link`,href:`#プロバイダーの設定`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ルートコンポーネント（`,n.jsx(r.code,{children:`App.svelte`}),` など）で次のように設定します。`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {createIntl, provideIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = createIntl({
`}),n.jsx(r.span,{className:`code-line`,children:`    locale: 'en',
`}),n.jsx(r.span,{className:`code-line`,children:`    defaultLocale: 'en',
`}),n.jsx(r.span,{className:`code-line`,children:`    messages: {
`}),n.jsx(r.span,{className:`code-line`,children:`      greeting: 'Hello, {name}!',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`  })
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  provideIntl(intl)
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<slot />
`})]})}),`
`,n.jsxs(r.h3,{id:`intl-の利用`,children:[`intl の利用`,n.jsx(r.a,{className:`header-link`,href:`#intl-の利用`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`任意の子孫コンポーネントで `,n.jsx(r.code,{children:`useIntl()`}),` を使って intl オブジェクトにアクセスできます。`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {intl.formatMessage({id: 'greeting'}, {name: 'World'})}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {intl.formatNumber(1000, {style: 'currency', currency: 'USD'})}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {intl.formatDate(new Date(), {dateStyle: 'full'})}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`IntlShape`}),` のメソッドの一覧は `,n.jsx(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` を参照してください。`]}),`
`,n.jsxs(r.h3,{id:`単独での使用コンテキストなし`,children:[`単独での使用（コンテキストなし）`,n.jsx(r.a,{className:`header-link`,href:`#単独での使用コンテキストなし`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Svelte のコンテキストなしで `,n.jsx(r.code,{children:`createIntl`}),` を直接使うこともできます。ユーティリティファイルやサーバー側のコードで便利です。`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`createIntl`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` createIntlCache`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` cache `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntlCache`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` intl `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`greeting`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'Hello, {name}!'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`  cache
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`formatMessage`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'greeting'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`name`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'World'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`リッチテキストと-html-のフォーマット`,children:[`リッチテキストと HTML のフォーマット`,n.jsx(r.a,{className:`header-link`,href:`#リッチテキストと-html-のフォーマット`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`リッチテキストに React 要素を使う `,n.jsx(r.code,{children:`react-intl`}),` とは異なり、Svelte には VNode に相当する型がありません。次の 2 つの方法があります。`]}),`
`,n.jsxs(r.h3,{id:`html-の使用簡単`,children:[n.jsx(r.code,{children:`{@html}`}),` の使用（簡単）`,n.jsx(r.a,{className:`header-link`,href:`#html-の使用簡単`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{@html}`}),` を使って `,n.jsx(r.code,{children:`formatMessage`}),` が返した HTML をレンダリングします。`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`  // Message: "Welcome, <b>{name}</b>!"
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<p>
`}),n.jsx(r.span,{className:`code-line`,children:`  {@html intl.formatMessage(
`}),n.jsx(r.span,{className:`code-line`,children:`    {id: 'welcome', defaultMessage: 'Welcome, <b>{name}</b>!'},
`}),n.jsx(r.span,{className:`code-line`,children:`    {name: userName}
`}),n.jsx(r.span,{className:`code-line`,children:`  )}
`}),n.jsx(r.span,{className:`code-line`,children:`</p>
`})]})}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{@html}`}),` はエスケープされていない HTML をレンダリングします。XSS 脆弱性を防ぐため、補間する値が信頼できるか、サニタイズ済みであることを確認してください。`]})}),`
`,n.jsxs(r.h3,{id:`リッチテキストのコールバックの使用安全`,children:[`リッチテキストのコールバックの使用（安全）`,n.jsx(r.a,{className:`header-link`,href:`#リッチテキストのコールバックの使用安全`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`XSS を防いでリッチテキストを扱うには、`,n.jsx(r.code,{children:`formatMessage`}),` のタグコールバックでメッセージを分割してから、各部分を Svelte のマークアップでレンダリングします。`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`  // Message: "Read the <link>docs</link> for more info."
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const parts = intl.formatMessage(
`}),n.jsx(r.span,{className:`code-line`,children:`    {
`}),n.jsx(r.span,{className:`code-line`,children:`      id: 'info',
`}),n.jsx(r.span,{className:`code-line`,children:`      defaultMessage: 'Read the <link>docs</link> for more info.',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`    {
`}),n.jsx(r.span,{className:`code-line`,children:'      link: (chunks) => `<a href="/docs">${chunks}</a>`,\n'}),n.jsx(r.span,{className:`code-line`,children:`    }
`}),n.jsx(r.span,{className:`code-line`,children:`  )
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<p>{@html parts}</p>
`})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`T = string`}),` が `,n.jsx(r.code,{children:`@formatjs/svelte-intl`}),` での型指定なので、リッチテキストのタグコールバックは文字列を受け取って文字列を返します。結果のレンダリングには引き続き `,n.jsx(r.code,{children:`{@html}`}),` が必要ですが、翻訳者にはメッセージの構造が保持されます。`]}),`
`,n.jsxs(r.h2,{id:`メッセージの宣言`,children:[`メッセージの宣言`,n.jsx(r.a,{className:`header-link`,href:`#メッセージの宣言`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`静的解析と抽出には `,n.jsx(r.code,{children:`defineMessages`}),` と `,n.jsx(r.code,{children:`defineMessage`}),` を使います。`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-svelte code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<script>
`}),n.jsx(r.span,{className:`code-line`,children:`  import {defineMessages, useIntl} from '@formatjs/svelte-intl'
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const messages = defineMessages({
`}),n.jsx(r.span,{className:`code-line`,children:`    greeting: {
`}),n.jsx(r.span,{className:`code-line`,children:`      id: 'app.greeting',
`}),n.jsx(r.span,{className:`code-line`,children:`      defaultMessage: 'Hello, {name}!',
`}),n.jsx(r.span,{className:`code-line`,children:`      description: 'Greeting shown on homepage',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`    farewell: {
`}),n.jsx(r.span,{className:`code-line`,children:`      id: 'app.farewell',
`}),n.jsx(r.span,{className:`code-line`,children:`      defaultMessage: 'Goodbye!',
`}),n.jsx(r.span,{className:`code-line`,children:`    },
`}),n.jsx(r.span,{className:`code-line`,children:`  })
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`  const intl = useIntl()
`}),n.jsx(r.span,{className:`code-line`,children:`<\/script>
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`<h1>{intl.formatMessage(messages.greeting, {name: 'World'})}</h1>
`}),n.jsx(r.span,{className:`code-line`,children:`<p>{intl.formatMessage(messages.farewell)}</p>
`})]})}),`
`,n.jsxs(r.h2,{id:`api-リファレンス`,children:[`API リファレンス`,n.jsx(r.a,{className:`header-link`,href:`#api-リファレンス`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`エクスポート`}),n.jsx(r.th,{children:`説明`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`provideIntl`})}),n.jsxs(r.td,{children:[`Svelte の `,n.jsx(r.code,{children:`setContext`}),` で intl コンテキストを設定します。親コンポーネントで呼び出します。`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`useIntl`})}),n.jsxs(r.td,{children:[`Svelte の `,n.jsx(r.code,{children:`getContext`}),` で intl コンテキストを取得します。子孫コンポーネントで呼び出します。`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`intlKey`})}),n.jsx(r.td,{children:`コンテキストキーとして使う Symbol です。`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`createIntl`})}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`IntlShape`}),` インスタンスを作成します。`,n.jsx(r.code,{children:`@formatjs/intl`}),` から再エクスポートされます。`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`createIntlCache`})}),n.jsxs(r.td,{children:[n.jsx(r.code,{children:`createIntl`}),` 用のキャッシュを作成します。`,n.jsx(r.code,{children:`@formatjs/intl`}),` から再エクスポートされます。`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`defineMessages`})}),n.jsx(r.td,{children:`メッセージ抽出ツール用の恒等関数です。`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`defineMessage`})}),n.jsx(r.td,{children:`単一のメッセージを抽出するための恒等関数です。`})]})]})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`@formatjs/intl`}),` のすべての型とエラークラスも再エクスポートされます。`]}),`
`,n.jsxs(r.h2,{id:`ツール`,children:[`ツール`,n.jsx(r.a,{className:`header-link`,href:`#ツール`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs`}),` ツールチェーンは `,n.jsx(r.code,{children:`.svelte`}),` ファイルに対応しています。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: `,n.jsx(r.code,{children:`.svelte`}),` ファイルを `,n.jsx(r.code,{children:`eslint-plugin-svelte`}),` 経由で扱えます。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: `,n.jsx(r.code,{children:`.svelte`}),` SFC ファイル（`,n.jsx(r.code,{children:`<script>`}),` ブロックとテンプレート式の両方）からのメッセージ抽出に対応しています。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: `,n.jsx(r.code,{children:`babel`}),` のバンドル時にメッセージをコンパイルします。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: `,n.jsx(r.code,{children:`TypeScript`}),` のバンドル時にメッセージをコンパイルします。`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`メッセージの抽出`,children:[`メッセージの抽出`,n.jsx(r.a,{className:`header-link`,href:`#メッセージの抽出`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.{ts,svelte}"`}),` --out-file lang.json
`]})})}),`
`,n.jsx(r.p,{children:`CLI は次の箇所からメッセージを抽出します。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`<script>`}),` と `,n.jsx(r.code,{children:`<script module>`}),` のブロック`]}),`
`,n.jsxs(r.li,{children:[`テンプレート式: `,n.jsx(r.code,{children:`{intl.formatMessage(...)}`}),`、属性バインディング、`,n.jsx(r.code,{children:`{#if}`}),`、`,n.jsx(r.code,{children:`{#each}`}),`、`,n.jsx(r.code,{children:`{@const}`}),` など`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`型付きメッセージと移行`,children:[`型付きメッセージと移行`,n.jsx(r.a,{className:`header-link`,href:`#型付きメッセージと移行`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`バージョン 2 では TypeScript 5.4 以降が必要です。メッセージヘルパーは `,n.jsx(r.code,{children:`@formatjs/intl`}),` とコントラクトを共有するようになりました。返されるディスクリプターとカタログエントリーは読み取り専用です。変更せず、新しいディスクリプターを作成してください。`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`readonly`}),` count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'items'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, number} items'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`typed`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` はカタログの各エントリーに個別の値のコントラクトを付与します。実行時、ヘルパーは元のオブジェクトを返します。型引数はコントラクトを宣言するもので、ICU リテラルを解析するわけではありません。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatMessage`}),` と `,n.jsx(r.code,{children:`$t`}),` では、第 1 型引数が値のコントラクト、第 2 型引数がリッチテキストの出力型です。既存の出力型の型引数は 2 番目に移動してください。型引数を指定しない場合でも型付きディスクリプターの検証は維持され、未登録の通常のディスクリプターは引き続き緩やかにチェックされます。Vue では設定済みの VNode 出力を使い、Svelte では文字列を使います。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};