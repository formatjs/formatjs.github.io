import{n as e,t}from"./index-BYhftKF9.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components},{TabItem:i,Tabs:o}=r;return i||a(`TabItem`,!0),o||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`本库包含我们面向 Vue 的插件。`}),`
`,(0,n.jsxs)(r.h2,{id:`安装`,children:[`安装`,(0,n.jsx)(r.a,{className:`header-link`,href:`#安装`,children:`#`})]}),`
`,(0,n.jsxs)(o,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(i,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-S`}),` vue-intl
`]})})})}),(0,n.jsx)(i,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` vue-intl
`]})})})}),(0,n.jsx)(i,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` vue-intl
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`用法`,children:[`用法`,(0,n.jsx)(r.a,{className:`header-link`,href:`#用法`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`使用 `,(0,n.jsx)(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` 中记载的相同 `,(0,n.jsx)(r.code,{children:`IntlConfig`}),` 初始化 `,(0,n.jsx)(r.code,{children:`VueIntl`}),` 插件。`]}),`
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
`,(0,n.jsx)(r.p,{children:`之后你可以用 2 种方式使用我们的 API：`}),`
`,(0,n.jsxs)(r.h3,{id:`inject`,children:[`inject`,(0,n.jsx)(r.a,{className:`header-link`,href:`#inject`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`通过指定 `,(0,n.jsx)(r.code,{children:`inject: {intl: intlKey}`}),`，你可以使用 `,(0,n.jsx)(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),` 中记载的完整 `,(0,n.jsx)(r.code,{children:`IntlFormatters`}),` API。`]}),`
`,(0,n.jsxs)(r.p,{children:[`注意：`,(0,n.jsx)(r.code,{children:`intlKey`}),` 需要从 `,(0,n.jsx)(r.code,{children:`vue-intl`}),` 导入。`]}),`
`,(0,n.jsxs)(r.h3,{id:`组合式-api`,children:[`组合式 API`,(0,n.jsx)(r.a,{className:`header-link`,href:`#组合式-api`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`我们还通过 `,(0,n.jsx)(r.code,{children:`provideIntl`}),` 和 `,(0,n.jsx)(r.code,{children:`useIntl`}),` 支持 Vue 的`,(0,n.jsx)(r.a,{href:`https://composition-api.vuejs.org/`,children:`组合式 API`}),`。`]}),`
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
`,(0,n.jsxs)(r.h3,{id:`方法`,children:[`方法`,(0,n.jsx)(r.a,{className:`header-link`,href:`#方法`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`你也可以在 Vue 模板中通过添加 `,(0,n.jsx)(r.code,{children:`$`}),` 前缀来使用我们的格式化器，如下所示：`]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`language-vue code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`<template>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`  <p>{{ $formatNumber(3, {style: 'currency', currency: 'USD'}) }}</p>
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`</template>
`})]})}),`
`,(0,n.jsx)(r.p,{children:`我们目前支持：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatMessage`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatDate`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatTime`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatRelativeTime`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatTimeRange`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatDisplayName`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.code,{children:`$formatList`})}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`完整的 API 签名列表请参阅 `,(0,n.jsx)(r.a,{href:`/docs/intl`,children:`@formatjs/intl`}),`。`]}),`
`,(0,n.jsxs)(r.h2,{id:`工具链`,children:[`工具链`,(0,n.jsx)(r.a,{className:`header-link`,href:`#工具链`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatjs`}),` 工具链完全支持 `,(0,n.jsx)(r.code,{children:`vue`}),`：`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`：完全支持 `,(0,n.jsx)(r.code,{children:`.vue`}),` 以及 JS/TS。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`：现已支持从 `,(0,n.jsx)(r.code,{children:`.vue`}),` SFC 文件中提取消息。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`：在使用 `,(0,n.jsx)(r.code,{children:`babel`}),` 打包期间编译消息。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`：在使用 `,(0,n.jsx)(r.code,{children:`TypeScript`}),` 打包期间编译消息。`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`注意事项`,children:[`注意事项`,(0,n.jsx)(r.a,{className:`header-link`,href:`#注意事项`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`在-vue-sfc-中使用-icu`,children:[`在 Vue SFC 中使用 ICU`,(0,n.jsx)(r.a,{className:`header-link`,href:`#在-vue-sfc-中使用-icu`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`由于 `,(0,n.jsx)(r.code,{children:`}}`}),` 和 `,(0,n.jsx)(r.code,{children:`{{`}),` 在 `,(0,n.jsx)(r.code,{children:`.vue`}),` 的 `,(0,n.jsx)(r.code,{children:`<template>`}),` 中是特殊标记，这可能会与 ICU MessageFormat 语法产生潜在冲突，例如：`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`template`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`p`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`    {{ $formatMessage({ defaultMessage: '{count, selectordinal, offset:1 one {#}
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`    other {# more}}', }) }}
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`p`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`template`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`请注意结尾为 `,(0,n.jsx)(r.code,{children:`}}`}),` 的 `,(0,n.jsx)(r.code,{children:`{# more}}`}),`。这会在你的 `,(0,n.jsx)(r.code,{children:`vue`}),` 模板中引发解析问题。为了解决该问题，我们建议使用空格将 `,(0,n.jsx)(r.code,{children:`}}`}),` 改写为 `,(0,n.jsx)(r.code,{children:`} }`}),`。`]}),`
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
`,(0,n.jsxs)(r.h2,{id:`强类型消息与迁移`,children:[`强类型消息与迁移`,(0,n.jsx)(r.a,{className:`header-link`,href:`#强类型消息与迁移`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`版本 8 需要 TypeScript 5.4 或更高版本。消息辅助函数现已共享 `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` 的契约。返回的描述符和目录条目均为只读；请构造新的描述符，而不要修改现有描述符。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'vue-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`defineMessage`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`readonly`}),` count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, number} items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`typed`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` 会为每个目录条目附加各自的值契约。辅助函数在运行时返回原始对象。泛型仅用于声明契约，并不会解析 ICU 字面量。`]}),`
`,(0,n.jsxs)(r.p,{children:[`对于 `,(0,n.jsx)(r.code,{children:`formatMessage`}),` 和 `,(0,n.jsx)(r.code,{children:`$t`}),`，第一个泛型参数为值契约，第二个为富文本输出类型。请将现有的输出泛型移至第二个位置。不传泛型时，带类型的描述符会保留其检查；未注册的普通描述符保持宽松模式。Vue 使用其配置的 VNode 输出；Svelte 使用字符串。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};