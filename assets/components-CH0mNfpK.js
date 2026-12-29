import{n as e,t}from"./index-DtfLQ7Uv.js";var n=e();function r(e){let r={a:`a`,code:`code`,em:`em`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`React Intl 提供了一组 React 组件，以声明式的方式设置 i18n 上下文，并格式化日期、数字和字符串，以便在 Web UI 中显示。这些组件基于 React Intl 的命令式 `,n.jsx(r.a,{href:`api`,children:`API`}),` 来渲染 React 元素。`]}),`
`,n.jsxs(r.h2,{id:`为什么使用组件`,children:[`为什么使用组件？`,n.jsx(r.a,{className:`header-link`,href:`#为什么使用组件`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`除了提供一种符合 React 习惯的方式来将国际化集成到 React 应用中之外，`,n.jsx(r.code,{children:`<Formatted*>`}),` 组件相比始终直接使用命令式 API 还有以下优势：`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:`渲染 React 元素，可与其他 React 组件无缝组合。`}),`
`,n.jsxs(r.li,{children:[`在 `,n.jsx(r.code,{children:`<FormattedMessage>`}),` 中支持富文本字符串/消息格式化。`]}),`
`,n.jsxs(r.li,{children:[`实现高级功能，例如 `,n.jsx(r.code,{children:`<FormattedRelativeTime>`}),` 会随时间推移自动更新。`]}),`
`,n.jsx(r.li,{children:`提供 TypeScript 类型定义。`}),`
`]}),`
`,n.jsxs(r.h2,{id:`intlprovider`,children:[`IntlProvider`,n.jsx(r.a,{className:`header-link`,href:`#intlprovider`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl 使用 provider 模式将 i18n 上下文的作用域限定在一棵组件树中。这样就可以在组件树的根部提供当前区域设置和已翻译的字符串/消息等配置，并让 `,n.jsx(r.code,{children:`<Formatted*>`}),` 组件使用这些配置。这与 `,n.jsx(r.a,{href:`http://redux.js.org/`,children:`Redux`}),` 等 Flux 框架在组件树中提供 store 访问的概念相同。`]}),`
`,n.jsx(i,{type:`caution`,children:n.jsxs(r.p,{children:[`所有使用 React Intl 的应用都必须使用 `,n.jsx(r.code,{children:`<IntlProvider>`}),` 或 `,n.jsx(r.code,{children:`<RawIntlProvider>`}),` 组件。`]})}),`
`,n.jsx(r.p,{children:`此组件用于为组件树设置 i18n 上下文。通常，此组件会包裹应用的根组件，使整个应用都处于已配置的 i18n 上下文中。可以设置的 i18n 配置属性如下：`}),`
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
`,n.jsxs(r.h3,{id:`localeformats-和-messages`,children:[`locale、formats 和 messages`,n.jsx(r.a,{className:`header-link`,href:`#localeformats-和-messages`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`用户当前的区域设置，以及应用应当使用什么来渲染。而 `,n.jsx(r.code,{children:`defaultLocale`}),` 和 `,n.jsx(r.code,{children:`defaultFormats`}),` 则用于回退或开发阶段，表示应用的默认值。请注意，这里没有 `,n.jsx(r.code,{children:`defaultMessages`}),`，因为每个`,n.jsx(r.a,{href:`#%E6%B6%88%E6%81%AF%E6%8F%8F%E8%BF%B0%E7%AC%A6`,children:`消息描述符`}),`都提供了 `,n.jsx(r.code,{children:`defaultMessage`}),`。`]}),`
`,n.jsxs(r.h3,{id:`defaultlocale-和-defaultformats`,children:[`defaultLocale 和 defaultFormats`,n.jsx(r.a,{className:`header-link`,href:`#defaultlocale-和-defaultformats`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`当消息未被翻译（`,n.jsx(r.code,{children:`messages`}),` 中缺失该消息）时使用的默认区域设置和格式。`,n.jsx(r.code,{children:`defaultLocale`}),` 应当是声明 `,n.jsx(r.code,{children:`defaultMessage`}),` 时所用的区域设置，这样一个句子才能在单一区域设置中保持连贯。如果没有设置 `,n.jsx(r.code,{children:`defaultLocale`}),` 或设置不正确，可能会出现句子是英文、但其中嵌入的日期/时间却是西班牙语的情况。`]}),`
`,n.jsxs(r.h3,{id:`textcomponent`,children:[`textComponent`,n.jsx(r.a,{className:`header-link`,href:`#textcomponent`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`提供一种方式来配置 React Intl 的 `,n.jsx(r.code,{children:`<Formatted*>`}),` 组件的默认包装元素。如果未指定，则使用 `,n.jsx(r.a,{href:`https://reactjs.org/docs/fragments.html`,children:n.jsx(r.code,{children:`<React.Fragment>`})}),`。在 V3 之前使用的是 `,n.jsx(r.code,{children:`span`}),`；更多信息请参阅`,n.jsx(r.a,{href:`upgrade-guide-3.x`,children:`迁移指南`}),`。`]}),`
`,n.jsxs(r.h3,{id:`onerror`,children:[`onError`,n.jsx(r.a,{className:`header-link`,href:`#onerror`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`允许用户提供自定义错误处理函数。默认情况下，如果 `,n.jsx(r.code,{children:`NODE_ENV`}),` 未设置为 `,n.jsx(r.code,{children:`production`}),`，错误消息会通过 `,n.jsx(r.code,{children:`console.error`}),` 输出。`]}),`
`,n.jsxs(r.h3,{id:`onwarn`,children:[`onWarn`,n.jsx(r.a,{className:`header-link`,href:`#onwarn`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`允许用户提供自定义警告处理函数。默认情况下，如果 `,n.jsx(r.code,{children:`NODE_ENV`}),` 未设置为 `,n.jsx(r.code,{children:`production`}),`，警告消息会通过 `,n.jsx(r.code,{children:`console.warn`}),` 输出。`]}),`
`,n.jsxs(r.h3,{id:`wraprichtextchunksinfragment`,children:[`wrapRichTextChunksInFragment`,n.jsx(r.a,{className:`header-link`,href:`#wraprichtextchunksinfragment`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`格式化富文本消息时，我们生成的输出类型为 `,n.jsx(r.code,{children:`Array<string | React.ReactElement>`}),`，这会触发 key 错误。此选项会将输出包裹在单个 `,n.jsx(r.code,{children:`React.Fragment`}),` 中以避免该错误。`]}),`
`,n.jsxs(r.h3,{id:`defaultrichtextelements`,children:[`defaultRichTextElements`,n.jsx(r.a,{className:`header-link`,href:`#defaultrichtextelements`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`从标签到富文本格式化函数的映射。其目的是提供一种集中化的方式来格式化 `,n.jsx(r.code,{children:`<b>`}),`、`,n.jsx(r.code,{children:`<p>`}),` 等常用标签，或者在代码库中强制使用特定的设计系统（例如标准化的 `,n.jsx(r.code,{children:`<a>`}),` 或 `,n.jsx(r.code,{children:`<button>`}),` 等）。请参阅 `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1752`,children:`https://github.com/formatjs/formatjs/issues/1752`}),` 了解更多背景信息。`]}),`
`,n.jsxs(r.p,{children:[`这些配置属性会与 `,n.jsx(r.code,{children:`<IntlProvider>`}),` 组件特有的属性组合在一起：`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlConfig`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    children`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactNode`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`最后，`,n.jsx(r.em,{children:`必须`}),` 为 `,n.jsx(r.code,{children:`<IntlProvider>`}),` 提供子元素。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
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
`,n.jsxs(r.p,{children:[`假设 `,n.jsx(r.code,{children:`navigator.language`}),` 为 `,n.jsx(r.code,{children:`"fr"`}),`：`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsx(r.code,{className:`language-html code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`mardi 5 avril 2016`,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`div`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,n.jsxs(r.h2,{id:`rawintlprovider`,children:[`RawIntlProvider`,n.jsx(r.a,{className:`header-link`,href:`#rawintlprovider`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`这是 `,n.jsx(r.code,{children:`IntlProvider`}),` 所使用的底层 `,n.jsx(r.code,{children:`React.Context.Provider`}),` 对象。它可以与 `,n.jsx(r.code,{children:`createIntl`}),` 结合使用：`]}),`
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
`,n.jsxs(r.p,{children:[`当运行时格式化器支持时，日期/时间、parts 和范围组件可以接受 `,n.jsx(r.a,{href:`./api#temporal-%E8%BE%93%E5%85%A5`,children:`Temporal 输入`}),`。`]}),`
`,n.jsxs(r.p,{children:[`此组件使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdate`,children:n.jsx(r.code,{children:`formatDate`})}),` 和 `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` API，其 `,n.jsx(r.code,{children:`props`}),` 与上面指定的 `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` 相对应。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DateTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`默认情况下，`,n.jsx(r.code,{children:`<FormattedDate>`}),` 会将格式化后的日期渲染到 `,n.jsx(r.code,{children:`<React.Fragment>`}),` 中。如果需要自定义渲染，可以用另一个 React 元素包裹它（推荐），或者传入一个函数作为子元素。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDate value={new Date(1459832991883)} />
`})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`带选项的示例：`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDate
  value={new Date(1459832991883)}
  year="numeric"
  month="long"
  day="2-digit"
/>
`})}),`
`,n.jsxs(r.h2,{id:`formatteddateparts`,children:[`FormattedDateParts`,n.jsx(r.a,{className:`header-link`,href:`#formatteddateparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`浏览器支持`,children:n.jsxs(r.p,{children:[`此功能需要
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`，
而较旧的浏览器中没有该 API。如果你计划支持这些浏览器，请使用我们的
`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Polyfill`}),`。`]})}),`
`,n.jsxs(r.p,{children:[`此组件允许子函数访问格式化后日期的底层各个部分，从而为 `,n.jsx(r.code,{children:`FormattedDate`}),` 提供更多自定义能力。可用的部分列在`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`这里`})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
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
`,n.jsxs(r.p,{children:[`此组件使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#formattime`,children:n.jsx(r.code,{children:`formatTime`})}),` 和 `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` API，其 `,n.jsx(r.code,{children:`props`}),` 与上面指定的 `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` 相对应，并具有以下默认值：`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    hour`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    minute`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`any`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`默认情况下，`,n.jsx(r.code,{children:`<FormattedTime>`}),` 会将格式化后的时间渲染到 `,n.jsx(r.code,{children:`React.Fragment`}),` 中。如果需要自定义渲染，可以用另一个 React 元素包裹它（推荐），或者传入一个函数作为子元素。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedTime value={new Date(1459832991883)} />
`})}),`
`,n.jsxs(r.h2,{id:`formattedtimeparts`,children:[`FormattedTimeParts`,n.jsx(r.a,{className:`header-link`,href:`#formattedtimeparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`浏览器支持`,children:n.jsxs(r.p,{children:[`此功能需要
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts`,children:`Intl.DateTimeFormat.prototype.formatToParts`}),`，
而较旧的浏览器中没有该 API。如果你计划支持这些浏览器，请使用我们的
`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Polyfill`}),`。`]})}),`
`,n.jsxs(r.p,{children:[`此组件允许子函数访问格式化后日期的底层各个部分，从而为 `,n.jsx(r.code,{children:`FormattedTime`}),` 提供更多自定义能力。可用的部分列在`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat/formatToParts`,children:`这里`})]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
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
`,n.jsx(i,{type:`caution`,title:`浏览器支持`,children:n.jsxs(r.p,{children:[`此功能需要 stage-3 API
`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-DateTimeFormat-formatRange`,children:`Intl.DateTimeFormat.prototype.formatRange`}),`，
其浏览器支持有限。如果你计划支持这些浏览器，请使用我们的
`,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Polyfill`}),`。`]})}),`
`,n.jsxs(r.p,{children:[`此组件使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdatetimerange`,children:n.jsx(r.code,{children:`formatDateTimeRange`})}),` 和 `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:n.jsx(r.code,{children:`Intl.DateTimeFormat`})}),` API，其 `,n.jsx(r.code,{children:`props`}),` 与上面指定的 `,n.jsx(r.code,{children:`DateTimeFormatOptions`}),` 相对应`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`DateTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    from`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    to`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Date`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`默认情况下，`,n.jsx(r.code,{children:`<FormattedDateTimeRange>`}),` 会将格式化后的时间渲染到 `,n.jsx(r.code,{children:`React.Fragment`}),` 中。如果需要自定义渲染，可以用另一个 React 元素包裹它（推荐），或者传入一个函数作为子元素。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDateTimeRange
  from={new Date('2020-1-1')}
  to={new Date('2020-1-15')}
/>
`})}),`
`,n.jsxs(r.h2,{id:`formattedrelativetime`,children:[`FormattedRelativeTime`,n.jsx(r.a,{className:`header-link`,href:`#formattedrelativetime`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`浏览器支持`,children:n.jsxs(r.p,{children:[`此功能需要
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`，
其浏览器支持有限。如果你计划支持这些浏览器，请使用我们的
`,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Polyfill`}),`。`]})}),`
`,n.jsxs(r.p,{children:[`此组件使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),` API，其 `,n.jsx(r.code,{children:`props`}),` 与以下相对时间格式化选项相对应：`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`RelativeTimeFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  numeric`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'always'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'auto'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  style`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'short'`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'narrow'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性类型：`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` RelativeTimeFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    unit`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Unit`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    updateIntervalInSeconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedDate`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`默认情况下，`,n.jsx(r.code,{children:`<FormattedRelativeTime>`}),` 会将格式化后的相对时间渲染到 `,n.jsx(r.code,{children:`React.Fragment`}),` 中。如果需要自定义渲染，可以用另一个 React 元素包裹它（推荐），或者传入一个函数作为子元素。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={0} numeric="auto" updateIntervalInSeconds={1} />
`})}),`
`,n.jsx(i,{type:`info`,title:`最大间隔`,children:n.jsxs(r.p,{children:[`你可以通过设置 `,n.jsx(r.code,{children:`updateIntervalInSeconds`}),` 来调整组件重新渲染的
最大间隔。设置为假值（falsy）会关闭自动更新。
更新机制很智能，会将下一次更新安排在下一个 `,n.jsx(r.em,{children:`有意义的时刻`}),`。`]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.em,{children:`有意义的时刻`}),` 定义为该 `,n.jsx(r.code,{children:`unit`}),` 下一个非小数的 `,n.jsx(r.code,{children:`value`}),`。例如：`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedRelativeTime value={-59} updateIntervalInSeconds={1} />
`})}),`
`,n.jsxs(r.p,{children:[`这会先渲染 `,n.jsx(r.code,{children:`59 seconds ago`}),`，1 秒后渲染 `,n.jsx(r.code,{children:`1 minute ago`}),`，然后直到整整一分钟过去之前都不会重新渲染，届时会渲染 `,n.jsx(r.code,{children:`2 minutes ago`}),`。它不会尝试渲染 `,n.jsx(r.code,{children:`1.2 minutes ago`}),`。`]}),`
`,n.jsx(i,{type:`caution`,title:`限制`,children:n.jsxs(r.p,{children:[`对于比 `,n.jsx(r.code,{children:`hour`}),` 更长的 `,n.jsx(r.code,{children:`unit`}),`（即 `,n.jsx(r.code,{children:`day`}),`、`,n.jsx(r.code,{children:`week`}),`、`,n.jsx(r.code,{children:`quarter`}),`、`,n.jsx(r.code,{children:`year`}),`），无法启用
`,n.jsx(r.code,{children:`updateIntervalInSeconds`}),`。这主要是因为以 `,n.jsx(r.code,{children:`day`}),` 为单位
安排超时没有意义，而且一天的 `,n.jsx(r.code,{children:`ms`}),` 数超过了 `,n.jsx(r.code,{children:`setTimeout`}),` 所接受的最大超时值。`]})}),`
`,n.jsxs(r.h2,{id:`formattednumber`,children:[`FormattedNumber`,n.jsx(r.a,{className:`header-link`,href:`#formattednumber`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`此组件使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#formatnumber`,children:n.jsx(r.code,{children:`formatNumber`})}),` 和 `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` API，其 `,n.jsx(r.code,{children:`props`}),` 与 `,n.jsx(r.code,{children:`Intl.NumberFormatOptions`}),` 相对应。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`formattedNumber`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`默认情况下，`,n.jsx(r.code,{children:`<FormattedNumber>`}),` 会将格式化后的数字渲染到 `,n.jsx(r.code,{children:`React.Fragment`}),` 中。如果需要自定义渲染，可以用另一个 React 元素包裹它（推荐），或者传入一个函数作为子元素。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} />
`})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`格式化货币值的示例`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedNumber value={1000} style="currency" currency="USD" />
`})}),`
`,n.jsx(r.p,{children:n.jsxs(r.strong,{children:[`使用 `,n.jsx(r.code,{children:`unit`}),` 格式化数字`]})}),`
`,n.jsxs(r.p,{children:[`目前这是 ES2020 `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:`NumberFormat`}),` 的一部分。我们在`,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`这里`}),`提供了 Polyfill，并且 `,n.jsx(r.code,{children:`react-intl`}),` 的类型允许用户传入
`,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat#%E6%94%AF%E6%8C%81%E7%9A%84%E5%8D%95%E4%BD%8D`,children:`认可的单位`}),`。例如：`]}),`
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
`,n.jsx(i,{type:`caution`,title:`浏览器支持`,children:n.jsxs(r.p,{children:[`此功能需要
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/formatToParts`,children:`Intl.NumberFormat.prototype.formatToParts`}),`，
而较旧的浏览器中没有该 API。如果你计划支持这些浏览器，请使用我们的
`,n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Polyfill`}),`。`]})}),`
`,n.jsxs(r.p,{children:[`此组件允许子函数访问格式化后数字的底层各个部分，从而为 `,n.jsx(r.code,{children:`FormattedNumber`}),` 提供更多自定义能力。可用的部分列在`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat/formatToParts`,children:`这里`}),`。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` NumberFormatOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    format`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`parts`,n.jsx(r.span,{className:`token operator`,children:`:`}),` Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormatPart`,n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token operator`,children:`=>`}),` ReactElement`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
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
`,n.jsxs(r.p,{children:[`此组件使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#formatplural`,children:n.jsx(r.code,{children:`formatPlural`})}),` API 和 `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:n.jsx(r.code,{children:`Intl.PluralRules`})}),`，其 `,n.jsx(r.code,{children:`props`}),` 与 `,n.jsx(r.code,{children:`Intl.PluralRulesOptions`}),` 相对应。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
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
`,n.jsxs(r.p,{children:[`默认情况下，`,n.jsx(r.code,{children:`<FormattedPlural>`}),` 会选择一个`,n.jsx(r.a,{href:`http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html`,children:`复数类别`}),`（`,n.jsx(r.code,{children:`zero`}),`、`,n.jsx(r.code,{children:`one`}),`、`,n.jsx(r.code,{children:`two`}),`、`,n.jsx(r.code,{children:`few`}),`、`,n.jsx(r.code,{children:`many`}),` 或 `,n.jsx(r.code,{children:`other`}),`），并将对应的 React 元素渲染到 `,n.jsx(r.code,{children:`React.Fragment`}),` 中。如果需要自定义渲染，可以用另一个 React 元素包裹它（推荐），或者传入一个函数作为子元素。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedPlural value={10} one="message" other="messages" />
`})}),`
`,n.jsxs(r.h2,{id:`formattedlist`,children:[`FormattedList`,n.jsx(r.a,{className:`header-link`,href:`#formattedlist`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`浏览器支持`,children:n.jsxs(r.p,{children:[`此功能需要
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`，
其浏览器支持有限。如果你计划支持这些浏览器，请使用我们的
`,n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Polyfill`}),`。`]})}),`
`,n.jsxs(r.p,{children:[`此组件使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#formatlist`,children:n.jsx(r.code,{children:`formatList`})}),` API 和 `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`。其属性与 `,n.jsx(r.code,{children:`Intl.ListFormatOptions`}),` 相对应。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunksOrString`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`React`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),n.jsx(r.span,{className:`token punctuation`,children:`[`}),n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsxs(r.p,{children:[`当区域设置为 `,n.jsx(r.code,{children:`en`}),` 时：`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', 'myself', 'I']} />
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedList type="conjunction" value={['Me', <b>myself</b>, 'I']} />
`})}),`
`,n.jsxs(r.h2,{id:`formattedlistparts`,children:[`FormattedListParts`,n.jsx(r.a,{className:`header-link`,href:`#formattedlistparts`,children:`#`})]}),`
`,n.jsx(i,{type:`caution`,title:`浏览器支持`,children:n.jsxs(r.p,{children:[`此功能需要
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:`Intl.ListFormat`}),`，
其浏览器支持有限。如果你计划支持这些浏览器，请使用我们的
`,n.jsx(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Polyfill`}),`。`]})}),`
`,n.jsxs(r.p,{children:[`此组件使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#intlshape`,children:n.jsx(r.code,{children:`formatListToParts`})}),` API 和 `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/ListFormat`,children:`Intl.ListFormat`}),`。其属性与 `,n.jsx(r.code,{children:`Intl.ListFormatOptions`}),` 相对应。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ListFormatOptions`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunks`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Array`}),n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`React`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`})}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token operator`,children:`>`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsxs(r.p,{children:[`当区域设置为 `,n.jsx(r.code,{children:`en`}),` 时：`]}),`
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
`,n.jsx(i,{type:`caution`,title:`浏览器支持`,children:n.jsxs(r.p,{children:[`此功能需要
`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:`Intl.DisplayNames`}),`，
其浏览器支持有限。如果你计划支持这些浏览器，请使用我们的
`,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Polyfill`}),`。`]})}),`
`,n.jsxs(r.p,{children:[`此组件使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),` 和 `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DisplayNames`,children:n.jsx(r.code,{children:`Intl.DisplayNames`})}),`，其 `,n.jsx(r.code,{children:`props`}),` 与 `,n.jsx(r.code,{children:`DisplayNameOptions`}),` 相对应。你可能需要一个 `,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Polyfill`}),`。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` FormatDisplayNameOptions `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    value`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token builtin`,children:`number`}),` `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Record`,n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token builtin`,children:`unknown`}),n.jsx(r.span,{className:`token operator`,children:`>`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsxs(r.p,{children:[`当区域设置为 `,n.jsx(r.code,{children:`en`}),` 时：`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="language" value="zh-Hans-SG" />
`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedDisplayName type="currency" value="JPY" />
`})}),`
`,n.jsxs(r.h2,{id:`formattedmessage`,children:[`FormattedMessage`,n.jsx(r.a,{className:`header-link`,href:`#formattedmessage`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`此组件使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#formatmessage`,children:n.jsx(r.code,{children:`formatMessage`})}),` API，其 `,n.jsx(r.code,{children:`props`}),` 与`,n.jsx(r.a,{href:`#%E6%B6%88%E6%81%AF%E6%8F%8F%E8%BF%B0%E7%AC%A6`,children:`消息描述符`}),`相对应。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`属性：`})}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`props`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`&`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    values`,n.jsx(r.span,{className:`token operator`,children:`:`}),` object`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    tagName`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function-variable function`,children:`children`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),`chunks`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token maybe-class-name`,children:`ReactElement`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`消息语法`,children:[`消息语法`,n.jsx(r.a,{className:`header-link`,href:`#消息语法`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`字符串/消息格式化是 React Intl 的一项核心功能，它通过使用 `,n.jsx(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`ICU 消息语法`}),`，构建在 `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 消息格式化`}),`之上。这种消息语法可以定义从简单到复杂的各种消息，对其进行翻译，然后在运行时进行格式化。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`简单消息：`})}),`
`,n.jsx(r.pre,{children:n.jsx(r.code,{className:`code-highlight`,children:n.jsx(r.span,{className:`code-line`,children:`Hello, {name}
`})})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`复杂消息：`})}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`Hello, {name}, you have {itemCount, plural,
`}),n.jsx(r.span,{className:`code-line`,children:`    =0 {no items}
`}),n.jsx(r.span,{className:`code-line`,children:`    one {# item}
`}),n.jsx(r.span,{className:`code-line`,children:`    other {# items}
`}),n.jsx(r.span,{className:`code-line`,children:`}.
`})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`另请参阅：`}),n.jsx(r.a,{href:`/docs/core-concepts/icu-syntax`,children:`消息语法指南`}),`。`]}),`
`,n.jsxs(r.h3,{id:`消息描述符`,children:[`消息描述符`,n.jsx(r.a,{className:`header-link`,href:`#消息描述符`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl 有一个“消息描述符”的概念，用于定义应用的默认消息/字符串。`,n.jsx(r.code,{children:`<FormattedMessage>`}),` 的属性与消息描述符相对应。消息描述符非常适合用来提供翻译字符串/消息所需的数据，它们包含以下属性：`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`id`}),`：`]}),` 消息的唯一且稳定的标识符`]}),`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`description`}),`：`]}),` 为译者提供的上下文，说明该消息在 UI 中的使用方式`]}),`
`,n.jsxs(r.li,{children:[n.jsxs(r.strong,{children:[n.jsx(r.code,{children:`defaultMessage`}),`：`]}),` 默认消息（通常为英文）`]}),`
`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  id`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  defaultMessage`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  description`,n.jsx(r.span,{className:`token operator`,children:`?`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(i,{type:`info`,title:`编译消息描述符`,children:n.jsxs(r.p,{children:[n.jsx(r.a,{href:`/docs/tooling/babel-plugin`,children:`babel-plugin-formatjs`}),` 和
`,n.jsx(r.a,{href:`/docs/tooling/ts-transformer`,children:`@formatjs/ts-transformer`}),` 包可用于将 JavaScript
源文件中定义的消息描述符编译为 AST，以提升性能。`]})}),`
`,n.jsxs(r.h3,{id:`消息格式化回退机制`,children:[`消息格式化回退机制`,n.jsx(r.a,{className:`header-link`,href:`#消息格式化回退机制`,children:`#`})]}),`
`,n.jsx(r.p,{children:`消息格式化 API 会尽力为格式化失败的常见情况提供回退；至少应始终返回一个非空字符串。消息格式化回退算法如下：`}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsxs(r.li,{children:[`查找传给 `,n.jsx(r.a,{href:`#intlprovider`,children:n.jsx(r.code,{children:`<IntlProvider>`})}),` 的、位于 `,n.jsx(r.code,{children:`id`}),` 处的已翻译消息并进行格式化。`]}),`
`,n.jsxs(r.li,{children:[`回退到格式化 `,n.jsx(r.code,{children:`defaultMessage`}),`。`]}),`
`,n.jsxs(r.li,{children:[`回退到 `,n.jsx(r.code,{children:`id`}),` 处已翻译消息的原文。`]}),`
`,n.jsxs(r.li,{children:[`回退到 `,n.jsx(r.code,{children:`defaultMessage`}),` 原文。`]}),`
`,n.jsxs(r.li,{children:[`回退到字面量的消息 `,n.jsx(r.code,{children:`id`}),`。`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`用法`,children:[`用法`,n.jsx(r.a,{className:`header-link`,href:`#用法`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`默认情况下，`,n.jsx(r.code,{children:`<FormattedMessage>`}),` 会将格式化后的字符串渲染到 `,n.jsx(r.code,{children:`<React.Fragment>`}),` 中。如果需要自定义渲染，可以用另一个 React 元素包裹它（推荐），指定不同的 `,n.jsx(r.code,{children:`tagName`}),`（例如 `,n.jsx(r.code,{children:`'div'`}),`），或者传入一个函数作为子元素。`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`示例：`})}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage
  id="app.greeting"
  description="Greeting to welcome the user to the app"
  defaultMessage="Hello, {name}!"
  values={{
    name: 'Eric',
  }}
/>
`})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.strong,{children:`示例：`}),` 函数作为子元素`]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<FormattedMessage id="title">{txt => <h1>{txt}</h1>}</FormattedMessage>
`})}),`
`,n.jsx(i,{type:`info`,title:`简单消息`,children:n.jsxs(r.p,{children:[`消息可以是 `,n.jsx(r.em,{children:`不含`}),` 占位符的简单字符串，这也是最常见的
消息类型。这种情况经过了高度优化，但仍然能享受
`,n.jsx(r.a,{href:`#%E6%B6%88%E6%81%AF%E6%A0%BC%E5%BC%8F%E5%8C%96%E5%9B%9E%E9%80%80%E6%9C%BA%E5%88%B6`,children:`回退流程`}),`带来的好处。`]})}),`
`,n.jsxs(r.h3,{id:`富文本格式化`,children:[`富文本格式化`,n.jsx(r.a,{className:`header-link`,href:`#富文本格式化`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`对于带类型的描述符，`,n.jsx(r.code,{children:`MessageTag`}),` 契约会将回调参数推断为
`,n.jsx(r.code,{children:`React.ReactNode[]`}),`；无需为回调添加类型注解：`]}),`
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
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`<FormattedMessage>`}),` 还支持富文本格式化：在消息中指定一个 XML 标签，然后在 `,n.jsx(r.code,{children:`values`}),` 属性中解析该标签。示例如下：`]}),`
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
`,n.jsx(r.p,{children:`通过允许嵌入 XML 标签，我们希望确保在需要为字符串的一部分设置样式时，上下文信息不会丢失。在更复杂的示例中，例如：`}),`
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
`,n.jsxs(r.h3,{id:`函数作为子元素`,children:[`函数作为子元素`,n.jsx(r.a,{className:`header-link`,href:`#函数作为子元素`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`由于富文本格式化允许嵌入 `,n.jsx(r.code,{children:`ReactElement`}),`，在函数作为子元素的场景中，该函数会以单个参数的形式接收格式化后的消息片段。`]}),`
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
`,n.jsxs(r.p,{children:[`所有富文本会被一起翻译，从而得到更高质量的输出。这也使其在功能上与其他翻译库保持一致，例如 Mozilla 的 `,n.jsx(r.a,{href:`https://projectfluent.org/`,children:`fluent`}),`（使用 `,n.jsx(r.code,{children:`overlays`}),` 概念）。`]}),`
`,n.jsxs(r.p,{children:[`对此进行扩展后，用户还有可能使用其他富文本格式，例如 `,n.jsx(r.a,{href:`https://daringfireball.net/projects/markdown/`,children:`Markdown`}),`。`]}),`
`,n.jsxs(r.h2,{id:`formattedduration`,children:[`FormattedDuration`,n.jsx(r.a,{className:`header-link`,href:`#formattedduration`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`使用 `,n.jsx(r.a,{href:`./api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),` 渲染一个时长。其 `,n.jsx(r.code,{children:`value`}),`
是一个包含各时长单位的对象。格式化选项可以通过属性提供，也可以通过 `,n.jsx(r.code,{children:`format`}),` 从 provider 的 `,n.jsx(r.code,{children:`formats.duration`}),` 中选择。`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token operator`,children:`<`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`IntlProvider`}),` locale`,n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token string`,children:`"en"`}),` formats`,n.jsx(r.span,{className:`token operator`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`clock`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`style`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token operator`,children:`>`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`hours`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`format`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`clock`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),` `,n.jsx(r.span,{className:`token punctuation`,children:`/>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`value`}),n.jsxs(r.span,{className:`token script language-javascript`,children:[n.jsx(r.span,{className:`token script-punctuation punctuation`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`minutes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` seconds`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`42`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsxs(r.span,{className:`token special-attr`,children:[n.jsx(r.span,{className:`token attr-name`,children:`style`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),n.jsx(r.span,{className:`token value css language-css`,children:`long`}),n.jsx(r.span,{className:`token punctuation`,children:`"`})]})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`    `}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`duration`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`strong`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token plain-text`,children:`
`})]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token plain-text`,children:`  `}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`FormattedDuration`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),n.jsx(r.span,{className:`token class-name`,children:`IntlProvider`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`在没有渲染函数的情况下，该组件会使用 provider 的 `,n.jsx(r.code,{children:`textComponent`}),`
（或 React fragment）。当区域设置或格式发生变化时，它会更新。需要原生的 `,n.jsx(r.code,{children:`Intl.DurationFormat`}),` 支持或
`,n.jsxs(r.a,{href:`/docs/polyfills/intl-durationformat`,children:[n.jsx(r.code,{children:`@formatjs/intl-durationformat`}),` Polyfill`]}),`。`]}),`
`,n.jsxs(r.h2,{id:`formatteddurationparts`,children:[`FormattedDurationParts`,n.jsx(r.a,{className:`header-link`,href:`#formatteddurationparts`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`使用与 `,n.jsx(r.code,{children:`FormattedDuration`}),` 相同的属性调用 `,n.jsx(r.a,{href:`./api#formatdurationtoparts`,children:n.jsx(r.code,{children:`formatDurationToParts`})}),`。必须提供一个函数作为子元素，它会接收本地化后的各个部分，其中数值部分还包含时长单位的元数据。`]}),`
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