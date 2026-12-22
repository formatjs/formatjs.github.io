import{n as e,t}from"./index-CP3Ic-jn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h2,{id:`什么是国际化为什么它很重要`,children:[`什么是国际化？为什么它很重要？`,(0,n.jsx)(r.a,{className:`header-link`,href:`#什么是国际化为什么它很重要`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`国际化的软件支持世界各地人们的语言和文化习俗。Web 覆盖了世界的每个角落。国际化的 Web 应用能为各地的人们提供出色的用户体验。`}),`
`,(0,n.jsx)(r.p,{children:`本地化的软件会适配特定的语言和文化：将文本翻译成用户的语言，并按照用户的习惯来格式化数据。一个应用通常只针对少数几个区域设置进行本地化。`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://github.com/tc39/ecma402`,children:`ECMA-402 JavaScript 国际化规范`}),`对此有非常好的概述。`]}),`
`,(0,n.jsxs)(r.h2,{id:`区域设置语言与地区`,children:[`区域设置：语言与地区`,(0,n.jsx)(r.a,{className:`header-link`,href:`#区域设置语言与地区`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`“区域设置”（locale）指的是某个地区在语言和文化方面的习惯。它使用 `,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35.html#Identifiers`,children:`UTS LDML`}),` 中定义的“区域设置代码”来表示。`]}),`
`,(0,n.jsx)(r.p,{children:`该代码由用连字符（-）分隔的若干部分组成。第一部分是表示语言的短字符串。第二部分是可选的，是表示地区的短字符串。此外，还可以指定各种扩展和变体。`}),`
`,(0,n.jsxs)(r.p,{children:[`关于如何选择合适的区域设置组成部分，请参阅 `,(0,n.jsx)(r.a,{href:`https://www.w3.org/International/questions/qa-choosing-language-tags`,children:`W3C 关于选择语言标签的文章`}),`。`]}),`
`,(0,n.jsx)(r.p,{children:`通常，Web 应用只会针对语言或“语言-地区”组合进行本地化。此类区域设置代码的示例如下：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en`}),` 表示英语`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-US`}),` 表示美国使用的英语`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`en-GB`}),` 表示英国使用的英语`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`es-AR`}),` 表示阿根廷使用的西班牙语`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-001`}),` 表示全世界通用的阿拉伯语`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ar-AE`}),` 表示阿拉伯联合酋长国使用的阿拉伯语`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`大多数国际化应用只支持少量的区域设置。`}),`
`,(0,n.jsxs)(r.h2,{id:`翻译字符串`,children:[`翻译字符串`,(0,n.jsx)(r.a,{className:`header-link`,href:`#翻译字符串`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`你的应用中很可能有一些使用英语或日语等自然语言编写的文本。为了支持其他区域设置，你需要翻译这些字符串。`}),`
`,(0,n.jsx)(r.p,{children:`FormatJS 提供了一种机制，让你在编写应用的核心“软件”时无需为不同的翻译编写特殊代码。每个区域设置需要考虑的细节都封装在你的翻译字符串和我们的库中。`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` messages `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  en`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  fr`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token constant`,children:`GREETING`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Bonjour {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`我们使用 `,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 消息语法`}),`，该语法也被 `,(0,n.jsx)(r.a,{href:`http://docs.oracle.com/javase/7/docs/api/java/text/MessageFormat.html`,children:`Java`}),`、C、PHP 以及其他多种平台所采用。`]}),`
`,(0,n.jsxs)(r.h2,{id:`打包翻译字符串`,children:[`打包翻译字符串`,(0,n.jsx)(r.a,{className:`header-link`,href:`#打包翻译字符串`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`通常会主要按区域设置来组织翻译内容，因为你只需要用户当前区域设置的翻译。我们的模板和组件库集成都设计为配合单个区域设置的翻译使用。如果你的应用比较复杂，还可以进一步细分翻译内容，例如按页面或网站的版块来划分。`}),`
`,(0,n.jsxs)(r.h2,{id:`代码结构`,children:[`代码结构`,(0,n.jsx)(r.a,{className:`header-link`,href:`#代码结构`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`数据和翻译字符串的实际格式化与呈现通常包括以下步骤：`}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`确定用户的区域设置，具体方法见“运行时环境”指南。`}),`
`,(0,n.jsxs)(r.li,{children:[`使用以下数据设置 FormatJS 的某个集成：`,`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:`用户当前的区域设置`}),`
`,(0,n.jsx)(r.li,{children:`该区域设置的翻译字符串`}),`
`,(0,n.jsx)(r.li,{children:`（可选）任何自定义格式`}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.li,{children:`调用模板引擎，传入需要格式化的数据。`}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`关于编写便于翻译的消息的实用指导，请参阅`,(0,n.jsx)(r.a,{href:`/docs/guides/best-practices`,children:`国际化最佳实践`}),`。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};