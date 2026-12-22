import{n as e,t}from"./index-CP3Ic-jn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`このライブラリには、Vue 向けのプラグインが含まれています。`}),`
`,(0,n.jsxs)(r.h2,{id:`インストール`,children:[`インストール`,(0,n.jsx)(r.a,{className:`header-link`,href:`#インストール`,children:`#`})]}),`
`,(0,n.jsxs)(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(i,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-S`}),` vue-intl
`]})})})}),(0,n.jsx)(i,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` vue-intl
`]})})})}),(0,n.jsx)(i,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` vue-intl
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`使い方`,children:[`使い方`,(0,n.jsx)(r.a,{className:`header-link`,href:`#使い方`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` に記載されているものと同じ `,(0,n.jsx)(r.code,{children:`IntlConfig`}),` を使って、`,(0,n.jsx)(r.code,{children:`VueIntl`}),` プラグインを初期化します。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` app `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`createApp`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`App`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`app`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`use`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    defaultLocale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      foo`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'bar'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`その後、API は 2 通りの方法で使用できます。`}),`
`,(0,n.jsxs)(r.h3,{id:`inject`,children:[`inject`,(0,n.jsx)(r.a,{className:`header-link`,href:`#inject`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`inject: {intl: intlKey}`}),` を指定すると、`,(0,n.jsx)(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` に記載されている `,(0,n.jsx)(r.code,{children:`IntlFormatters`}),` API をすべて使用できます。`]}),`
`,(0,n.jsxs)(r.p,{children:[`注: `,(0,n.jsx)(r.code,{children:`intlKey`}),` は `,(0,n.jsx)(r.code,{children:`vue-intl`}),` からインポートする必要があります。`]}),`
`,(0,n.jsxs)(r.h3,{id:`composition-api`,children:[`Composition API`,(0,n.jsx)(r.a,{className:`header-link`,href:`#composition-api`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`provideIntl`}),` と `,(0,n.jsx)(r.code,{children:`useIntl`}),` による Vue の `,(0,n.jsx)(r.a,{href:`https://composition-api.vuejs.org/`,children:`Composition API`}),` もサポートしています。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` Ancestor `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`setup`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token function`,children:`provideIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token function`,children:`createIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        locale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        defaultLocale`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        messages`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`          foo`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Composed'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`render`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`h`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`Descendant`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` Descendant `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function`,children:`setup`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` intl `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`useIntl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`return`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token function`,children:`h`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        `,(0,n.jsx)(r.span,{className:`token string`,children:`'p'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`formatMessage`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`          id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'foo'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`          defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`        `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`      `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`メソッド`,children:[`メソッド`,(0,n.jsx)(r.a,{className:`header-link`,href:`#メソッド`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`次のように `,(0,n.jsx)(r.code,{children:`$`}),` を先頭に付けることで、Vue のテンプレート内でもフォーマッターを使用できます。`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-vue code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<template>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  <p>{{ $formatNumber(3, {style: 'currency', currency: 'USD'}) }}</p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</template>
`})]})}),`
`,(0,n.jsx)(r.p,{children:`現在サポートしているのは次のとおりです。`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatMessage`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatDate`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatTime`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatRelativeTime`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatTimeRange`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatDisplayName`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatList`})}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`API シグネチャの一覧については、`,(0,n.jsx)(r.a,{href:`/docs/intl`,children:`@formatjs/intl`}),` を参照してください。`]}),`
`,(0,n.jsxs)(r.h2,{id:`ツール`,children:[`ツール`,(0,n.jsx)(r.a,{className:`header-link`,href:`#ツール`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatjs`}),` のツールチェーンは `,(0,n.jsx)(r.code,{children:`vue`}),` を完全にサポートしています。`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`: `,(0,n.jsx)(r.code,{children:`.vue`}),` と JS/TS を完全にサポートしています。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`: `,(0,n.jsx)(r.code,{children:`.vue`}),` の SFC ファイルからのメッセージの抽出をサポートしました。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`: `,(0,n.jsx)(r.code,{children:`babel`}),` でのバンドル時にメッセージをコンパイルします。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`: `,(0,n.jsx)(r.code,{children:`TypeScript`}),` でのバンドル時にメッセージをコンパイルします。`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`注意事項`,children:[`注意事項`,(0,n.jsx)(r.a,{className:`header-link`,href:`#注意事項`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`vue-sfc-で-icu-を使う`,children:[`Vue SFC で ICU を使う`,(0,n.jsx)(r.a,{className:`header-link`,href:`#vue-sfc-で-icu-を使う`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`}}`}),` と `,(0,n.jsx)(r.code,{children:`{{`}),` は `,(0,n.jsx)(r.code,{children:`.vue`}),` の `,(0,n.jsx)(r.code,{children:`<template>`}),` における特殊なトークンであるため、ICU MessageFormat の構文と競合する可能性があります。例:`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`template`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`p`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {{ $formatMessage({ defaultMessage: '{count, selectordinal, offset:1 one {#}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    other {# more}}', }) }}
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`p`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`template`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{# more}}`}),` が `,(0,n.jsx)(r.code,{children:`}}`}),` で終わっていることに注目してください。これにより、`,(0,n.jsx)(r.code,{children:`vue`}),` のテンプレートで解析の問題が発生します。この問題を回避するには、スペースを使って `,(0,n.jsx)(r.code,{children:`}}`}),` を `,(0,n.jsx)(r.code,{children:`} }`}),` にすることをおすすめします。`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-vue code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<template>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  <p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {{
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      $formatMessage({
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`        defaultMessage:
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`          '{count, selectordinal, offset:1 one {#} other {# more} }',
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`      })
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    }}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  </p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</template>
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`型付きメッセージと移行`,children:[`型付きメッセージと移行`,(0,n.jsx)(r.a,{className:`header-link`,href:`#型付きメッセージと移行`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`バージョン 8 では TypeScript 5.4 以降が必要です。メッセージのヘルパーは、
`,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` のコントラクトを共有するようになりました。返されるディスクリプターとカタログのエントリーは読み取り専用です。ディスクリプターを変更するのではなく、新しいディスクリプターを作成してください。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'vue-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`defineMessage`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`readonly`}),` count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, number} items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`typed`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` は、カタログの各エントリーに個別の値のコントラクトを付与します。ヘルパーは実行時には元のオブジェクトを返します。ジェネリクスはコントラクトを宣言するだけで、ICU のリテラルを解析するわけではありません。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatMessage`}),` と `,(0,n.jsx)(r.code,{children:`$t`}),` では、1 つ目のジェネリクスが値のコントラクトで、
2 つ目がリッチな出力の型です。既存の出力のジェネリクスは 2 つ目の位置に移動してください。ジェネリクスがない場合でも、型付きのディスクリプターはチェックを維持します。登録されていない通常のディスクリプターは引き続き制約が緩いままです。Vue は設定された VNode の出力を使用し、
Svelte は文字列を使用します。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};