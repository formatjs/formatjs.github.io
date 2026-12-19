import{n as e,t}from"./index-PKzl0Nci.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`该库为 Svelte 5 提供 FormatJS 国际化绑定。`}),`
`,(0,n.jsxs)(r.h2,{id:`安装`,children:[`安装`,(0,n.jsx)(r.a,{className:`header-link`,href:`#安装`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i `,(0,n.jsx)(r.span,{className:`token parameter variable`,children:`-S`}),` @formatjs/svelte-intl
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/svelte-intl
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`用法`,children:[`用法`,(0,n.jsx)(r.a,{className:`header-link`,href:`#用法`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`创建一个 intl 实例，并通过 Svelte 的 `,(0,n.jsx)(r.a,{href:`https://svelte.dev/docs/svelte/context`,children:`Context API`}),` 将其提供给组件树。`]}),`
`,(0,n.jsxs)(r.h3,{id:`设置-provider`,children:[`设置 Provider`,(0,n.jsx)(r.a,{className:`header-link`,href:`#设置-provider`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`在你的根组件中（例如 `,(0,n.jsx)(r.code,{children:`App.svelte`}),`）：`]}),`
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
`,(0,n.jsxs)(r.h3,{id:`使用-intl`,children:[`使用 intl`,(0,n.jsx)(r.a,{className:`header-link`,href:`#使用-intl`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`在任意后代组件中，使用 `,(0,n.jsx)(r.code,{children:`useIntl()`}),` 访问 intl 对象：`]}),`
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
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`IntlShape`}),` 方法的完整列表请参阅 `,(0,n.jsx)(r.a,{href:`/docs/intl#intlshape`,children:`@formatjs/intl`}),`。`]}),`
`,(0,n.jsxs)(r.h3,{id:`独立使用不依赖-context`,children:[`独立使用（不依赖 context）`,(0,n.jsx)(r.a,{className:`header-link`,href:`#独立使用不依赖-context`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`你也可以不借助 Svelte context，直接使用 `,(0,n.jsx)(r.code,{children:`createIntl`}),`，这适用于工具函数文件或服务端代码：`]}),`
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
`,(0,n.jsxs)(r.h2,{id:`富文本--html-格式化`,children:[`富文本 / HTML 格式化`,(0,n.jsx)(r.a,{className:`header-link`,href:`#富文本--html-格式化`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`react-intl`}),` 使用 React 元素来实现富文本，而 Svelte 没有类似 VNode 的类型。因此有两种做法：`]}),`
`,(0,n.jsxs)(r.h3,{id:`使用-html简单`,children:[`使用 `,(0,n.jsx)(r.code,{children:`{@html}`}),`（简单）`,(0,n.jsx)(r.a,{className:`header-link`,href:`#使用-html简单`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`使用 `,(0,n.jsx)(r.code,{children:`{@html}`}),` 渲染 `,(0,n.jsx)(r.code,{children:`formatMessage`}),` 返回的 HTML：`]}),`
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
`,(0,n.jsx)(i,{type:`caution`,children:(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`{@html}`}),` 会渲染未经转义的 HTML。请确保插值的值是可信的或
已经过清理，以避免 XSS 漏洞。`]})}),`
`,(0,n.jsxs)(r.h3,{id:`使用富文本回调安全`,children:[`使用富文本回调（安全）`,(0,n.jsx)(r.a,{className:`header-link`,href:`#使用富文本回调安全`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`如需防范 XSS 的富文本，请使用 `,(0,n.jsx)(r.code,{children:`formatMessage`}),` 的标签回调将消息拆分为多个部分，然后使用 Svelte 标记分别渲染每个部分：`]}),`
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
`,(0,n.jsxs)(r.p,{children:[`由于 `,(0,n.jsx)(r.code,{children:`@formatjs/svelte-intl`}),` 中 `,(0,n.jsx)(r.code,{children:`T = string`}),`，富文本标签回调接收和返回的都是字符串。你仍然需要使用 `,(0,n.jsx)(r.code,{children:`{@html}`}),` 来渲染结果，但消息结构对译者而言得以保留。`]}),`
`,(0,n.jsxs)(r.h2,{id:`消息声明`,children:[`消息声明`,(0,n.jsx)(r.a,{className:`header-link`,href:`#消息声明`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`使用 `,(0,n.jsx)(r.code,{children:`defineMessages`}),` 和 `,(0,n.jsx)(r.code,{children:`defineMessage`}),` 以便进行静态分析和提取：`]}),`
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
`,(0,n.jsxs)(r.h2,{id:`api-参考`,children:[`API 参考`,(0,n.jsx)(r.a,{className:`header-link`,href:`#api-参考`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`导出`}),(0,n.jsx)(r.th,{children:`说明`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`provideIntl`})}),(0,n.jsxs)(r.td,{children:[`通过 Svelte 的 `,(0,n.jsx)(r.code,{children:`setContext`}),` 设置 intl 上下文。在父组件中调用。`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`useIntl`})}),(0,n.jsxs)(r.td,{children:[`通过 Svelte 的 `,(0,n.jsx)(r.code,{children:`getContext`}),` 获取 intl 上下文。在后代组件中调用。`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`intlKey`})}),(0,n.jsx)(r.td,{children:`用作上下文键的 Symbol。`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`createIntl`})}),(0,n.jsxs)(r.td,{children:[`创建 `,(0,n.jsx)(r.code,{children:`IntlShape`}),` 实例。从 `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` 重新导出。`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`createIntlCache`})}),(0,n.jsxs)(r.td,{children:[`为 `,(0,n.jsx)(r.code,{children:`createIntl`}),` 创建缓存。从 `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` 重新导出。`]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`defineMessages`})}),(0,n.jsx)(r.td,{children:`供消息提取工具使用的恒等函数。`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`defineMessage`})}),(0,n.jsx)(r.td,{children:`用于提取单条消息的恒等函数。`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` 中的所有类型和错误类也都会被重新导出。`]}),`
`,(0,n.jsxs)(r.h2,{id:`工具链`,children:[`工具链`,(0,n.jsx)(r.a,{className:`header-link`,href:`#工具链`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`formatjs`}),` 工具链支持 `,(0,n.jsx)(r.code,{children:`.svelte`}),` 文件：`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/linter`,children:`eslint-plugin-formatjs`}),`：通过 `,(0,n.jsx)(r.code,{children:`eslint-plugin-svelte`}),` 支持 `,(0,n.jsx)(r.code,{children:`.svelte`}),` 文件。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/cli`,children:`@formatjs/cli`}),`：支持从 `,(0,n.jsx)(r.code,{children:`.svelte`}),` SFC 文件中提取消息（包括 `,(0,n.jsx)(r.code,{children:`<script>`}),` 块和模板表达式）。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),`：在使用 `,(0,n.jsx)(r.code,{children:`babel`}),` 打包时编译消息。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),`：在使用 `,(0,n.jsx)(r.code,{children:`TypeScript`}),` 打包时编译消息。`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`提取消息`,children:[`提取消息`,(0,n.jsx)(r.a,{className:`header-link`,href:`#提取消息`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatjs extract `,(0,n.jsx)(r.span,{className:`token string`,children:`"src/**/*.{ts,svelte}"`}),` --out-file lang.json
`]})})}),`
`,(0,n.jsx)(r.p,{children:`CLI 会从以下位置提取消息：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`<script>`}),` 和 `,(0,n.jsx)(r.code,{children:`<script module>`}),` 块`]}),`
`,(0,n.jsxs)(r.li,{children:[`模板表达式：`,(0,n.jsx)(r.code,{children:`{intl.formatMessage(...)}`}),`、属性绑定、`,(0,n.jsx)(r.code,{children:`{#if}`}),`、`,(0,n.jsx)(r.code,{children:`{#each}`}),`、`,(0,n.jsx)(r.code,{children:`{@const}`}),` 等。`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`带类型的消息与迁移`,children:[`带类型的消息与迁移`,(0,n.jsx)(r.a,{className:`header-link`,href:`#带类型的消息与迁移`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`版本 2 需要 TypeScript 5.4 或更高版本。消息辅助函数现在与
`,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` 共享同一套类型契约。返回的描述符和消息目录条目都是只读的；请构造新的描述符，而不要修改已有的描述符。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`defineMessage`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/svelte-intl'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`defineMessage`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`readonly`}),` count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`id`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` defaultMessage`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, number} items'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`typed`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token boolean`,children:`true`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// intl.formatMessage(message, {count: 3})`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`defineMessages<Contracts>(catalog, {typed: true})`}),` 会为每个消息目录条目附加一个独立的 values
契约。这些辅助函数在运行时会返回原始对象。泛型参数只用于声明契约，并不会解析 ICU 字面量。`]}),`
`,(0,n.jsxs)(r.p,{children:[`对于 `,(0,n.jsx)(r.code,{children:`formatMessage`}),` 和 `,(0,n.jsx)(r.code,{children:`$t`}),`，第一个泛型参数是 values 契约，第二个是富文本输出类型。请将已有的输出类型泛型参数移到第二个位置。在不提供泛型参数时，带类型的描述符仍会保留其检查；普通的未注册描述符则保持宽松。Vue 使用其配置的 VNode 输出类型；
Svelte 使用字符串。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};