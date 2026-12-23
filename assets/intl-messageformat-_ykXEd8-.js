import{n as e,t}from"./index-DowCoH6o.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`使用数字、日期、复数和选择占位符格式化 ICU 消息字符串，以生成本地化消息。`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.org/package/intl-messageformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/intl-messageformat.svg?style=flat-square`,alt:`npm Version`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/intl-messageformat`,alt:`intl-messageformat minzipped size`})]}),`
`,(0,n.jsxs)(r.h2,{id:`概览`,children:[`概览`,(0,n.jsx)(r.a,{className:`header-link`,href:`#概览`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`目标`,children:[`目标`,(0,n.jsx)(r.a,{className:`header-link`,href:`#目标`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`本包旨在为你提供一种管理和格式化 JavaScript 应用字符串消息的方法，从而为应用用户呈现本地化字符串。你可以在浏览器端以及基于 Node.js 的服务端使用本包。`}),`
`,(0,n.jsxs)(r.p,{children:[`本实现基于 `,(0,n.jsx)(r.a,{href:`https://web.archive.org/web/20170121112743/http://wiki.ecmascript.org/doku.php?id=globalization:messageformatting`,children:`Strawman 提案`}),`，但在少数细节上有所差异。`]}),`
`,(0,n.jsx)(i,{type:`info`,title:`未来变更`,children:(0,n.jsxs)(r.p,{children:[`此 `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` API 可能会为了与 ECMA-402
保持同步而发生变更，但本包将严格遵循 `,(0,n.jsx)(r.a,{href:`http://semver.org/`,children:`semver`}),` 规范。`]})}),`
`,(0,n.jsxs)(r.h3,{id:`工作原理`,children:[`工作原理`,(0,n.jsx)(r.a,{className:`header-link`,href:`#工作原理`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`消息可以作为 `,(0,n.jsx)(r.code,{children:`String`}),` 消息或`,(0,n.jsx)(r.a,{href:`/docs/icu-messageformat-parser`,children:`预解析的 AST`}),` 对象传入构造函数。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` locales`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`formats`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),`opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`字符串 `,(0,n.jsx)(r.code,{children:`message`}),` 会被解析并在内部存储为编译后的形式，专门针对 `,(0,n.jsx)(r.code,{children:`format()`}),` 方法进行优化，以便高效地生成展示给用户的格式化字符串。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` output `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` msg`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`values`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`常见用法示例`,children:[`常见用法示例`,(0,n.jsx)(r.a,{className:`header-link`,href:`#常见用法示例`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`一个非常常见的场景是格式化包含数字和复数标签的消息。借助本包，你可以确保字符串能够根据用户的区域设置正确格式化，例如：`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {You have no photos.}
      =1 {You have one photo.}
      other {You have # photos.}
    }\`,
  'en-US'
).format({numPhotos: 1000})
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  \`{numPhotos, plural,
      =0 {Usted no tiene fotos.}
      =1 {Usted tiene una foto.}
      other {Usted tiene # fotos.}
    }\`,
  'es-ES'
).format({numPhotos: 1000})
`})}),`
`,(0,n.jsxs)(r.h3,{id:`消息语法`,children:[`消息语法`,(0,n.jsx)(r.a,{className:`header-link`,href:`#消息语法`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`本包使用的消息语法并非私有格式，而是一种跨编程语言通用、专业译者十分熟悉的标准消息语法。本包采用 `,(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 消息语法`})}),`，适用于所有定义了复数规则的 `,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR 语言`}),`。`]}),`
`,(0,n.jsxs)(r.h3,{id:`特性`,children:[`特性`,(0,n.jsx)(r.a,{className:`header-link`,href:`#特性`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`采用行业标准：`,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 消息语法`}),`与 `,(0,n.jsx)(r.a,{href:`http://cldr.unicode.org/`,children:`CLDR 区域设置数据`}),`。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`支持 `,(0,n.jsx)(r.strong,{children:`plural`}),`、`,(0,n.jsx)(r.strong,{children:`select`}),` 和 `,(0,n.jsx)(r.strong,{children:`selectordinal`}),` 消息参数。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`分别使用 `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` 和 `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`})}),` 格式化消息中的数字与日期/时间。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`针对重复调用 `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` 实例的 `,(0,n.jsx)(r.code,{children:`format()`}),` 方法进行了优化。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:`支持定义自定义格式样式和选项。`}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`支持对消息语法字符进行转义，例如：`,(0,n.jsx)(r.code,{children:`"'{foo}'"`}),` 在格式化后会输出 `,(0,n.jsx)(r.code,{children:`"{foo}"`}),`，而不会被解析为 `,(0,n.jsx)(r.code,{children:`foo`}),` 参数。`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`用法`,children:[`用法`,(0,n.jsx)(r.a,{className:`header-link`,href:`#用法`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`现代-intl-依赖`,children:[`现代 `,(0,n.jsx)(r.code,{children:`Intl`}),` 依赖`,(0,n.jsx)(r.a,{className:`header-link`,href:`#现代-intl-依赖`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`本包假定运行时环境中存在 `,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl`,children:(0,n.jsx)(r.code,{children:`Intl`})}),` 全局对象。所有现代浏览器以及 Node（含完整 ICU）均提供 `,(0,n.jsx)(r.code,{children:`Intl`}),`。我们依赖的 `,(0,n.jsx)(r.code,{children:`Intl`}),` 方法包括：`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),` 用于数字格式化（可使用 `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`@formatjs/intl-numberformat`}),` 提供 Polyfill）`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.DateTimeFormat`}),` 用于日期时间格式化（可使用 `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`@formatjs/intl-datetimeformat`}),` 提供 Polyfill）`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`Intl.PluralRules`}),` 用于复数/序数格式化（可使用 `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`@formatjs/intl-pluralrules`}),` 提供 Polyfill）`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`在浏览器中加载-intl-messageformat`,children:[`在浏览器中加载 Intl MessageFormat`,(0,n.jsx)(r.a,{className:`header-link`,href:`#在浏览器中加载-intl-messageformat`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsx)(r.code,{className:`language-html code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,(0,n.jsx)(r.span,{className:`token attr-name`,children:`src`}),(0,n.jsxs)(r.span,{className:`token attr-value`,children:[(0,n.jsx)(r.span,{className:`token punctuation attr-equals`,children:`=`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`}),`intl-messageformat/intl-messageformat.iife.js`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`"`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`该脚本会定义一个包含该包导出的 `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` 全局变量，因此构造函数为 `,(0,n.jsx)(r.code,{children:`IntlMessageFormat.IntlMessageFormat`}),`：`]}),`
`,(0,n.jsx)(r.pre,{className:`language-html`,children:(0,n.jsxs)(r.code,{className:`language-html code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`<`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`,children:`
`})})]}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`IntlMessageFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'Hello {name}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`    `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsx)(r.span,{className:`code-line`,children:(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsxs)(r.span,{className:`token language-javascript`,children:[`  `,(0,n.jsx)(r.span,{className:`token console class-name`,children:`console`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`log`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`name`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'Ada'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token script`,children:(0,n.jsx)(r.span,{className:`token language-javascript`})}),(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsxs)(r.span,{className:`token tag`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`</`}),`script`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`在-nodejs-中加载-intl-messageformat`,children:[`在 Node.js 中加载 Intl MessageFormat`,(0,n.jsx)(r.a,{className:`header-link`,href:`#在-nodejs-中加载-intl-messageformat`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token imports`,children:(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`IntlMessageFormat`})}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]})})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsxs)(r.strong,{children:[`注意：你的 Node 必须包含`,(0,n.jsx)(r.a,{href:`https://nodejs.org/api/intl.html`,children:`完整 ICU`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`公共-api`,children:[`公共 API`,(0,n.jsx)(r.a,{className:`header-link`,href:`#公共-api`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`intlmessageformat-构造函数`,children:[(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` 构造函数`,(0,n.jsx)(r.a,{className:`header-link`,href:`#intlmessageformat-构造函数`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`要创建待格式化的消息，请使用 `,(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` 构造函数。该构造函数接受四个参数：`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`message: string | AST`})}),` - 作为格式化模板的字符串消息（或预解析的 AST）。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`locales: string | string[]`})}),` - 包含 BCP 47 语言标签的字符串，或此类字符串的数组。如果未提供区域设置，将使用默认区域设置。当传入区域设置数组时，会依次检查每一项及其祖先区域设置，并返回第一个已注册区域设置数据的项。`,(0,n.jsxs)(r.strong,{children:[`详见：`,(0,n.jsx)(r.a,{href:`#%E5%8C%BA%E5%9F%9F%E8%AE%BE%E7%BD%AE%E8%A7%A3%E6%9E%90`,children:`区域设置解析`}),`。`]})]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formats?: object`})}),` - 可选对象，包含用户自定义的格式样式选项。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`opts?: { formatters?: Formatters, ignoreTag?: boolean }`})}),` - 可选配置项。`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`formatters`}),`：包含已记忆化格式化器的映射表，用于提升性能。`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`ignoreTag`}),`：是否将 HTML/XML 标签视为普通字符串字面量，而非解析为标签 token。当设为 `,(0,n.jsx)(r.code,{children:`false`}),` 时，仅允许不带任何属性的简单标签。`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` msg `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'My name is {name}.'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en-US'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`区域设置解析`,children:[`区域设置解析`,(0,n.jsx)(r.a,{className:`header-link`,href:`#区域设置解析`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`IntlMessageFormat`}),` 使用 `,(0,n.jsx)(r.code,{children:`Intl.NumberFormat.supportedLocalesOf()`}),`，根据传入构造函数的 `,(0,n.jsx)(r.code,{children:`locales`}),` 值决定使用哪份区域设置数据。该解析过程的结果可通过调用原型方法 `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` 获取。`]}),`
`,(0,n.jsxs)(r.h3,{id:`resolvedoptions-方法`,children:[(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` 方法`,(0,n.jsx)(r.a,{className:`header-link`,href:`#resolvedoptions-方法`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`该方法返回一个对象，包含实例创建期间解析得到的选项值。目前仅包含一个 `,(0,n.jsx)(r.code,{children:`locale`}),` 属性；示例如下：`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('', 'en-us').resolvedOptions().locale
`})}),`
`,(0,n.jsxs)(r.p,{children:[`可以看到，传入的区域设置是全小写的 `,(0,n.jsx)(r.code,{children:`"en-us"`}),`，但解析并规范化后的结果为 `,(0,n.jsx)(r.code,{children:`"en-US"`}),`。`]}),`
`,(0,n.jsxs)(r.h3,{id:`formatvalues-方法`,children:[(0,n.jsx)(r.code,{children:`format(values)`}),` 方法`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatvalues-方法`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`创建消息后，通过调用实例上的 `,(0,n.jsx)(r.code,{children:`format()`}),` 方法并传入 `,(0,n.jsx)(r.code,{children:`values`}),` 集合即可完成消息格式化：`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('My name is {name}.', 'en-US').format({name: 'Eric'})
`})}),`
`,(0,n.jsx)(i,{type:`danger`,title:`占位符`,children:(0,n.jsxs)(r.p,{children:[`对于构造实例所用消息模板中的每一个参数，都`,(0,n.jsx)(r.strong,{children:`必须`}),`提供对应的值。`]})}),`
`,(0,n.jsxs)(r.h4,{id:`富文本支持`,children:[`富文本支持`,(0,n.jsx)(r.a,{className:`header-link`,href:`#富文本支持`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('hello <b>world</b>', 'en').format({
  b: chunks => <strong>{chunks}</strong>,
})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`我们支持在消息中嵌入 XML 标签，例如 `,(0,n.jsx)(r.code,{children:`this is a <b>strong</b> tag`}),`。这并非旨在成为完整嵌入 HTML 的方案，而是用于标记特定文本片段，从而为翻译提供更清晰的上下文。因此存在以下限制：`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:`HTML 标签上的任何属性都会被忽略。`}),`
`,(0,n.jsxs)(r.li,{children:[`自闭合标签会被视为字符串字面量且不受支持，请改用常规 ICU 占位符，例如 `,(0,n.jsx)(r.code,{children:`{placeholder}`}),`。`]}),`
`,(0,n.jsx)(r.li,{children:`所有指定的标签都必须提供对应的值，缺失时将抛出错误，例如：`}),`
`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`function () {
  try {
    return new IntlMessageFormat('a <foo>strong</foo>').format()
  } catch (e) {
    return String(e)
  }
}
`})}),`
`,(0,n.jsxs)(r.ol,{start:`4`,children:[`
`,(0,n.jsx)(r.li,{children:`XML/HTML 标签与其他 ICU 语法结构一样，使用单引号进行转义。你可以按如下方式转义：`}),`
`]}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("I '<'3 cats").format()
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>'").format()
`})}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat("raw '<b>HTML</b>' with '<a>'{placeholder}'</a>'").format(
  {placeholder: 'some word'}
)
`})}),`
`,(0,n.jsxs)(r.ol,{start:`5`,children:[`
`,(0,n.jsx)(r.li,{children:`由于我们并未支持完整的 HTML/XHTML/XML 规范，嵌入合法 HTML 标签目前仍属于灰色地带。`}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`getast-方法`,children:[(0,n.jsx)(r.code,{children:`getAst`}),` 方法`,(0,n.jsx)(r.a,{className:`header-link`,href:`#getast-方法`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`返回已编译消息对应的底层 AST。`}),`
`,(0,n.jsxs)(r.h3,{id:`日期时间数字骨架`,children:[`日期/时间/数字骨架`,(0,n.jsx)(r.a,{className:`header-link`,href:`#日期时间数字骨架`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`我们支持 ICU 数字骨架以及日期/时间骨架的子集，以便进一步自定义格式。`}),`
`,(0,n.jsxs)(r.h4,{id:`数字骨架`,children:[`数字骨架`,(0,n.jsx)(r.a,{className:`header-link`,href:`#数字骨架`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`示例：`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat(
  'The price is: {price, number, ::currency/EUR}',
  'en-GB'
).format({price: 100})
`})}),`
`,(0,n.jsxs)(r.p,{children:[`完整的选项和语法可参阅`,(0,n.jsx)(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/numbers/skeletons.html`,children:`此处`}),`。`]}),`
`,(0,n.jsxs)(r.h4,{id:`日期时间骨架`,children:[`日期/时间骨架`,(0,n.jsx)(r.a,{className:`header-link`,href:`#日期时间骨架`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`ICU 提供了`,(0,n.jsx)(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`丰富的模式`}),`用于自定义日期时间格式。但并非所有模式都能通过 ECMA402 的 Intl API 使用。因此，我们的解析器仅支持以下模式：`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`符号`}),(0,n.jsx)(r.th,{children:`含义`}),(0,n.jsx)(r.th,{children:`说明`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`G`}),(0,n.jsx)(r.td,{children:`纪元标识`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`y`}),(0,n.jsx)(r.td,{children:`年份`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`M`}),(0,n.jsx)(r.td,{children:`年中的月份`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`L`}),(0,n.jsx)(r.td,{children:`独立月份`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`d`}),(0,n.jsx)(r.td,{children:`月中的日期`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`E`}),(0,n.jsx)(r.td,{children:`星期几`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`e`}),(0,n.jsx)(r.td,{children:`本地星期几`}),(0,n.jsxs)(r.td,{children:[`不支持 `,(0,n.jsx)(r.code,{children:`e..eee`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`c`}),(0,n.jsx)(r.td,{children:`独立本地星期几`}),(0,n.jsxs)(r.td,{children:[`不支持 `,(0,n.jsx)(r.code,{children:`c..ccc`})]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`a`}),(0,n.jsx)(r.td,{children:`上午/下午标记`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`h`}),(0,n.jsx)(r.td,{children:`小时 [1-12]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`H`}),(0,n.jsx)(r.td,{children:`小时 [0-23]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`K`}),(0,n.jsx)(r.td,{children:`小时 [0-11]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`k`}),(0,n.jsx)(r.td,{children:`小时 [1-24]`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`m`}),(0,n.jsx)(r.td,{children:`分钟`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`s`}),(0,n.jsx)(r.td,{children:`秒`}),(0,n.jsx)(r.td,{})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`z`}),(0,n.jsx)(r.td,{children:`时区`}),(0,n.jsx)(r.td,{})]})]})]}),`
`,(0,n.jsx)(r.p,{children:`示例：`}),`
`,(0,n.jsx)(r.pre,{live:!0,children:(0,n.jsx)(r.code,{className:`language-tsx`,children:`new IntlMessageFormat('Today is: {now, date, ::yyyyMMdd}', 'en-GB').format({
  now: new Date(),
})
`})}),`
`,(0,n.jsxs)(r.h2,{id:`进阶用法`,children:[`进阶用法`,(0,n.jsx)(r.a,{className:`header-link`,href:`#进阶用法`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`传入-ast`,children:[`传入 AST`,(0,n.jsx)(r.a,{className:`header-link`,href:`#传入-ast`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`你可以按如下方式向 IntlMessageFormat 传入预解析的 AST：`}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// is equivalent to`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`parse`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// prints out hello`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`由于 `,(0,n.jsx)(r.code,{children:`AST`}),` 可以缓存，这有助于提升 SSR 或支持预加载/预编译的平台的性能。`]}),`
`,(0,n.jsxs)(r.p,{children:[`如果所有消息都已是 AST，请将 `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser`}),` 设置别名为 `,(0,n.jsx)(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),` 以排除解析器。请参阅`,(0,n.jsx)(r.a,{href:`/docs/guides/advanced-usage#%E4%B8%8D%E5%90%AB%E8%A7%A3%E6%9E%90%E5%99%A8%E7%9A%84-react-intl`,children:`打包工具配置`}),`。`]}),`
`,(0,n.jsxs)(r.h3,{id:`格式化器`,children:[`格式化器`,(0,n.jsx)(r.a,{className:`header-link`,href:`#格式化器`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`对于复杂消息，初始化 `,(0,n.jsx)(r.code,{children:`Intl.*`}),` 构造函数的开销可能较高。因此，我们允许用户传入 `,(0,n.jsx)(r.code,{children:`formatters`}),` 以提供这些 `,(0,n.jsx)(r.code,{children:`Intl`}),` 对象的记忆化实例。根据下方的基准测试结果，将该选项与`,(0,n.jsx)(r.a,{href:`#%E4%BC%A0%E5%85%A5-ast`,children:`传入 AST`}),` 以及 `,(0,n.jsx)(r.code,{children:`fast-memoize`}),` 结合使用，性能可提升 30 倍。`]}),`
`,(0,n.jsx)(r.p,{children:`例如：`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatters `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getNumberFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`NumberFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getDateTimeFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`DateTimeFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  getPluralRules`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`memoize`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`Intl`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`PluralRules`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`locale`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` opts`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`IntlMessageFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'hello {number, number}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`undefined`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  formatters`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:"// prints out `hello, 3`"}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`基准测试`,children:[`基准测试`,(0,n.jsx)(r.a,{className:`header-link`,href:`#基准测试`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{children:(0,n.jsxs)(r.code,{className:`code-highlight`,children:[(0,n.jsx)(r.span,{className:`code-line`,children:`format_cached_complex_msg x 153,868 ops/sec ±1.13% (85 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`format_cached_string_msg x 21,661,621 ops/sec ±4.06% (84 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_complex_msg_preparsed x 719,056 ops/sec ±2.83% (78 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_complex_msg x 12,844 ops/sec ±1.97% (85 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`new_string_msg x 409,770 ops/sec ±2.57% (79 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex msg format x 12,065 ops/sec ±1.66% (81 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex msg w/ formatters format x 11,649 ops/sec ±2.05% (78 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex preparsed msg w/ formatters format x 597,153 ops/sec ±1.46% (90 runs sampled)
`}),(0,n.jsx)(r.span,{className:`code-line`,children:`complex preparsed msg w/ new formatters format x 684,263 ops/sec ±1.37% (89 runs sampled)
`})]})}),`
`,(0,n.jsxs)(r.h2,{id:`带类型的参数契约`,children:[`带类型的参数契约`,(0,n.jsx)(r.a,{className:`header-link`,href:`#带类型的参数契约`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`带类型的 API 需要 TypeScript 5.4 或更高版本。`}),`
`,(0,n.jsxs)(r.p,{children:[`将参数契约作为类泛型传入，即可校验 `,(0,n.jsx)(r.code,{children:`format`}),` 和 `,(0,n.jsx)(r.code,{children:`formatToParts`}),`。省略泛型将保持现有的宽松 API：TypeScript 不会从消息字面量推断必需参数及其类型，缺失值仍可能导致运行时格式化错误。`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` message `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`number`}),` `,(0,n.jsx)(r.span,{className:`token operator`,children:`|`}),` bigint`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'{count, plural, one {# item} other {# items}}'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// OK`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`count`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'two'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// TypeScript error`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`message`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`formatToParts`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// TypeScript error: missing count`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`该契约同时适用于消息字符串和已解析的 AST。可选启用的 `,(0,n.jsx)(r.a,{href:`/docs/tooling/linter#enforce-message-types`,children:(0,n.jsx)(r.code,{children:`formatjs/enforce-message-types`})}),` 规则会使用 ICU 解析器为静态字符串生成并更新泛型。TypeScript 本身不会验证手写的契约是否与消息匹配。`]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`MessageValue`}),` 用于描述未格式化的参数，`,(0,n.jsx)(r.code,{children:`MessageTag`}),` 用于描述富文本回调函数。对于富文本对象，请向 `,(0,n.jsx)(r.code,{children:`format<T>`}),` 或 `,(0,n.jsx)(r.code,{children:`formatToParts<T>`}),` 提供输出类型：`]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token keyword`,children:`type`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`MessageTag`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'intl-messageformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` rich `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`IntlMessageFormat`,(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`b`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` MessageTag`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'<b>Hello</b>'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` result `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` rich`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsxs)(r.span,{className:`token generic-function`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsxs)(r.span,{className:`token generic class-name`,children:[(0,n.jsx)(r.span,{className:`token operator`,children:`<`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token builtin`,children:`unknown`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`[`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`]`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token operator`,children:`>`})]})]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token function-variable function`,children:`b`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks `,(0,n.jsx)(r.span,{className:`token operator`,children:`=>`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`children`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` chunks`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`这些契约同时也是 `,(0,n.jsx)(r.code,{children:`@formatjs/intl`}),` 和 React Intl 带类型描述符的底层基础。各框架集成会提供各自的富文本值类型；共享契约本身不依赖 React 或消息描述符。`]}),`
`,(0,n.jsxs)(r.p,{children:[`与框架方法不同，此类在 `,(0,n.jsx)(r.code,{children:`IntlMessageFormat<Values>`}),` 上接受 `,(0,n.jsx)(r.code,{children:`Values`}),`，在 `,(0,n.jsx)(r.code,{children:`format<RichOutput>`}),` 或 `,(0,n.jsx)(r.code,{children:`formatToParts<RichOutput>`}),` 上接受富文本输出类型。关于 `,(0,n.jsx)(r.code,{children:`formatMessage<Values, RichOutput>`}),` 和 `,(0,n.jsx)(r.code,{children:`$t<Values, RichOutput>`}),`，请参阅`,(0,n.jsx)(r.a,{href:`/docs/intl#%E5%B8%A6%E7%B1%BB%E5%9E%8B%E7%9A%84%E6%B6%88%E6%81%AF%E5%8F%82%E6%95%B0`,children:`核心 Intl`}),` 和 `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#%E5%B8%A6%E7%B1%BB%E5%9E%8B%E7%9A%84%E6%B6%88%E6%81%AF%E5%8F%82%E6%95%B0`,children:`React Intl`}),` 指南。`]}),`
`,(0,n.jsxs)(r.p,{children:[`契约属性可以是可选的，例如 `,(0,n.jsx)(r.code,{children:`{count?: number}`}),` 或 `,(0,n.jsx)(r.code,{children:`{b?: MessageTag}`}),`。传入时会检查其类型。如果所有属性都是可选的，则可以省略 values 参数；但运行时 ICU 要求仍然适用。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};