import{n as e,t}from"./index-C0meO3Bl.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`このライブラリには、Vue 向けのプラグインが含まれています。`}),`
`,n.jsxs(r.h2,{id:`インストール`,children:[`インストール`,n.jsx(r.a,{className:`header-link`,href:`#インストール`,children:`#`})]}),`
`,n.jsxs(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(i,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i `,n.jsx(r.span,{className:`token parameter variable`,children:`-S`}),` vue-intl
`]})})})}),n.jsx(i,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` vue-intl
`]})})})}),n.jsx(i,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` vue-intl
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`使い方`,children:[`使い方`,n.jsx(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` に記載されているものと同じ `,n.jsx(r.code,{children:`IntlConfig`}),` を使って、`,n.jsx(r.code,{children:`VueIntl`}),` プラグインを初期化します。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` app `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`createApp`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`App`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`app`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`use`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token function`,children:`createIntl`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    defaultLocale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    messages`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      foo`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'bar'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`その後、API は 2 通りの方法で使用できます。`}),`
`,n.jsxs(r.h3,{id:`inject`,children:[`inject`,n.jsx(r.a,{className:`header-link`,href:`#inject`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`inject: {intl: intlKey}`}),` を指定すると、`,n.jsx(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` に記載されている `,n.jsx(r.code,{children:`IntlFormatters`}),` API をすべて使用できます。`]}),`
`,n.jsxs(r.p,{children:[`注: `,n.jsx(r.code,{children:`intlKey`}),` は `,n.jsx(r.code,{children:`vue-intl`}),` からインポートする必要があります。`]}),`
`,n.jsxs(r.h3,{id:`composition-api`,children:[`Composition API`,n.jsx(r.a,{className:`header-link`,href:`#composition-api`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`provideIntl`}),` と `,n.jsx(r.code,{children:`useIntl`}),` による Vue の `,n.jsx(r.a,{href:`https://composition-api.vuejs.org/`,children:`Composition API`}),` もサポートしています。`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` Ancestor `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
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
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),` `,n.jsx(r.span,{className:`token function`,children:`h`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Descendant`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` Descendant `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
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
`]})]})}),`
`,n.jsxs(r.h3,{id:`メソッド`,children:[`メソッド`,n.jsx(r.a,{className:`header-link`,href:`#メソッド`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`次のように `,n.jsx(r.code,{children:`$`}),` を先頭に付けることで、Vue のテンプレート内でもフォーマッターを使用できます。`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-vue code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<template>
`}),n.jsx(r.span,{className:`code-line`,children:`  <p>{{ $formatNumber(3, {style: 'currency', currency: 'USD'}) }}</p>
`}),n.jsx(r.span,{className:`code-line`,children:`</template>
`})]})}),`
`,n.jsx(r.p,{children:`現在サポートしているのは次のとおりです。`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatMessage`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatDate`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatTime`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatRelativeTime`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatDateTimeRange`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatNumber`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatDisplayName`})}),`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`$formatList`})}),`
`]}),`
`,n.jsxs(r.p,{children:[`API シグネチャの一覧については、`,n.jsx(r.a,{href:`/docs/intl`,children:`@formatjs/intl`}),` を参照してください。`]}),`
`,n.jsxs(r.h2,{id:`ツール`,children:[`ツール`,n.jsx(r.a,{className:`header-link`,href:`#ツール`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatjs`}),` のツールチェーンは `,n.jsx(r.code,{children:`vue`}),` を完全にサポートしています。`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: `,n.jsx(r.code,{children:`.vue`}),` と JS/TS を完全にサポートしています。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: `,n.jsx(r.code,{children:`.vue`}),` の SFC ファイルからのメッセージの抽出をサポートしました。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: `,n.jsx(r.code,{children:`babel`}),` でのバンドル時にメッセージをコンパイルします。`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: `,n.jsx(r.code,{children:`TypeScript`}),` でのバンドル時にメッセージをコンパイルします。`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`注意事項`,children:[`注意事項`,n.jsx(r.a,{className:`header-link`,href:`#注意事項`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`vue-sfc-で-icu-を使う`,children:[`Vue SFC で ICU を使う`,n.jsx(r.a,{className:`header-link`,href:`#vue-sfc-で-icu-を使う`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`}}`}),` と `,n.jsx(r.code,{children:`{{`}),` は `,n.jsx(r.code,{children:`.vue`}),` の `,n.jsx(r.code,{children:`<template>`}),` における特殊なトークンであるため、ICU MessageFormat の構文と競合する可能性があります。例:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`template`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`p`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`    {{ $formatMessage({ defaultMessage: '{count, selectordinal, offset:1 one {#}
`}),n.jsx(r.span,{className:`code-line`,children:`    other {# more}}', }) }}
`}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`p`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`template`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`{# more}}`}),` が `,n.jsx(r.code,{children:`}}`}),` で終わっていることに注目してください。これにより、`,n.jsx(r.code,{children:`vue`}),` のテンプレートで解析の問題が発生します。この問題を回避するには、スペースを使って `,n.jsx(r.code,{children:`}}`}),` を `,n.jsx(r.code,{children:`} }`}),` にすることをおすすめします。`]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`language-vue code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`<template>
`}),n.jsx(r.span,{className:`code-line`,children:`  <p>
`}),n.jsx(r.span,{className:`code-line`,children:`    {{
`}),n.jsx(r.span,{className:`code-line`,children:`      $formatMessage({
`}),n.jsx(r.span,{className:`code-line`,children:`        defaultMessage:
`}),n.jsx(r.span,{className:`code-line`,children:`          '{count, selectordinal, offset:1 one {#} other {# more} }',
`}),n.jsx(r.span,{className:`code-line`,children:`      })
`}),n.jsx(r.span,{className:`code-line`,children:`    }}
`}),n.jsx(r.span,{className:`code-line`,children:`  </p>
`}),n.jsx(r.span,{className:`code-line`,children:`</template>
`})]})}),`
`,n.jsxs(r.h2,{id:`型付きメッセージと移行`,children:[`型付きメッセージと移行`,n.jsx(r.a,{className:`header-link`,href:`#型付きメッセージと移行`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`バージョン 8 では TypeScript 5.4 以降が必要です。メッセージのヘルパーは、
`,n.jsx(r.code,{children:`@formatjs/intl`}),` のコントラクトを共有するようになりました。返されるディスクリプターとカタログのエントリーは読み取り専用です。ディスクリプターを変更するのではなく、新しいディスクリプターを作成してください。`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'vue-intl'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsxs(r.span,{className:`token generic-function`,children:[n.jsx(r.span,{className:`token function`,children:`defineMessage`}),n.jsxs(r.span,{className:`token generic class-name`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token keyword`,children:`readonly`}),` count`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`id`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'items'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'{count, number} items'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`typed`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` は、カタログの各エントリーに個別の値のコントラクトを付与します。ヘルパーは実行時には元のオブジェクトを返します。ジェネリクスはコントラクトを宣言するだけで、ICU のリテラルを解析するわけではありません。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatMessage`}),` と `,n.jsx(r.code,{children:`$t`}),` では、1 つ目のジェネリクスが値のコントラクトで、
2 つ目がリッチな出力の型です。既存の出力のジェネリクスは 2 つ目の位置に移動してください。ジェネリクスがない場合でも、型付きのディスクリプターはチェックを維持します。登録されていない通常のディスクリプターは引き続き制約が緩いままです。Vue は設定された VNode の出力を使用し、
Svelte は文字列を使用します。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};