import{n as e,t}from"./index-BoEWNEmj.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Intl.Locale 的 Polyfill/Ponyfill，已通过`,n.jsx(r.a,{href:`https://github.com/tc39/test262`,children:`官方 ECMAScript 一致性测试套件`}),`的测试`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-locale`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-locale.svg?style=flat-square`,alt:`npm Version`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-locale`,alt:`size`})]}),`
`,n.jsxs(r.h2,{id:`ecma-402-规范符合性`,children:[`ECMA-402 规范符合性`,n.jsx(r.a,{className:`header-link`,href:`#ecma-402-规范符合性`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`本包实现了 `,n.jsx(r.code,{children:`Intl.Locale`}),`。已测试的覆盖范围和已知限制请参阅`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`一致性报告`}),`。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`-u-kn-false`}),` 会将 `,n.jsx(r.code,{children:`numeric`}),` 设置为 `,n.jsx(r.code,{children:`false`}),`；扩展比较遵循
`,n.jsx(r.a,{href:`https://tc39.es/ecma262/#sec-samevalue`,children:`ECMA-262 §7.2.9 SameValue`}),`。`]}),`
`,n.jsxs(r.h3,{id:`-已实现的功能`,children:[`✅ 已实现的功能`,n.jsx(r.a,{className:`header-link`,href:`#-已实现的功能`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`核心属性`,children:[`核心属性`,n.jsx(r.a,{className:`header-link`,href:`#核心属性`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`baseName`})}),` - 不含扩展的基础区域设置（例如 "en-US"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`language`})}),` - 语言子标签（例如 "en"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`script`})}),` - 书写系统子标签（例如 "Latn"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`region`})}),` - 地区子标签（例如 "US"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`calendar`})}),` - 日历标识符（例如 "gregory"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`collation`})}),` - 排序规则标识符（例如 "emoji"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`hourCycle`})}),` - 小时制（例如 "h12"、"h23"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numberingSystem`})}),` - 数字系统（例如 "latn"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numeric`})}),` - 数字排序标志`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`caseFirst`})}),` - 大小写优先排序选项`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`核心方法`,children:[`核心方法`,n.jsx(r.a,{className:`header-link`,href:`#核心方法`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`maximize()`})}),` - 添加可能的子标签（例如 "en" → "en-Latn-US"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`minimize()`})}),` - 移除可能的子标签（例如 "en-Latn-US" → "en"）`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`toString()`})}),` - 返回完整的区域设置字符串`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getCalendars()`})}),` - 返回该区域设置支持的日历`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getCollations()`})}),` - 返回该区域设置支持的排序规则`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getHourCycles()`})}),` - 返回该区域设置支持的小时制`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getNumberingSystems()`})}),` - 返回该区域设置支持的数字系统`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getTimeZones()`})}),` - 返回该区域设置所在地区支持的时区`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getTextInfo()`})}),` - 返回文本方向信息`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`getWeekInfo()`})}),` - 返回与星期相关的信息`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`使用示例`,children:[`使用示例`,n.jsx(r.a,{className:`header-link`,href:`#使用示例`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`全局导入`,children:[`全局导入`,n.jsx(r.a,{className:`header-link`,href:`#全局导入`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Create locale`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` locale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`language`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`region`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "US"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`baseName`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en-US"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// With Unicode extensions`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` localeWithExt `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-US-u-ca-buddhist-nu-thai'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`localeWithExt`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`calendar`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "buddhist"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`localeWithExt`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`numberingSystem`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "thai"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Maximize/minimize`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` minimal `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` maximized `,n.jsx(r.span,{className:`token operator`,children:`=`}),` minimal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`maximize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`maximized`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en-Latn-US"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` full `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`Locale`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-Latn-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` minimized `,n.jsx(r.span,{className:`token operator`,children:`=`}),` full`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`minimize`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`minimized`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Get locale capabilities`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getCalendars`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["gregory"]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getNumberingSystems`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["latn"]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getHourCycles`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["h12"]`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getTimeZones`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// ["America/Adak", "America/Anchorage", ...]`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Text and week info`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getTextInfo`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// {direction: "ltr"}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`getWeekInfo`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// {firstDay: 7, weekend: [6, 7]}`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`全局导入不包含 TypeScript 类型声明。
对于 TypeScript 项目，我们建议改用 ES 模块导入。`}),n.jsx(r.p,{children:`如果你选择使用全局导入，为了避免类型错误，你必须在项目中手动引入相应的类型声明文件（.d.ts）。`})]}),`
`,n.jsxs(r.h4,{id:`es-模块`,children:[`ES 模块`,n.jsx(r.a,{className:`header-link`,href:`#es-模块`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`Locale`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Create locale`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` locale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Locale`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en-US'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`locale`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`language`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "en"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`安装`,children:[`安装`,n.jsx(r.a,{className:`header-link`,href:`#安装`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-locale
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-locale
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-locale
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`要求`,children:[`要求`,n.jsx(r.a,{className:`header-link`,href:`#要求`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` 或其 `,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`Polyfill`})]}),`
`]}),`
`,n.jsxs(r.h2,{id:`用法`,children:[`用法`,n.jsx(r.a,{className:`header-link`,href:`#用法`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`通过-polyfill-fastlyio`,children:[`通过 polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#通过-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`你可以使用 `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io URL 生成器`}),`为 `,n.jsx(r.code,{children:`Intl.Locale`}),` 创建 Polyfill 的 script 标签。例如：`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`<!-- Polyfill Intl.Locale & its dependencies -->`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.Locale`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`简单用法`,children:[`简单用法`,n.jsx(r.a,{className:`header-link`,href:`#简单用法`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`动态导入--能力检测`,children:[`动态导入 + 能力检测`,n.jsx(r.a,{className:`header-link`,href:`#动态导入--能力检测`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This platform already supports Intl.Locale`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Alternatively, force the polyfill regardless of support`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-locale/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`当本包安装 `,n.jsx(r.code,{children:`Intl.Locale`}),` 时，它还会将 Locale 值与
`,n.jsx(r.code,{children:`Intl.getCanonicalLocales`}),` 关联起来。如果已安装的规范化函数无法识别
FormatJS 的私有 Locale 槽，安装过程会将其替换为导入的
FormatJS 规范化函数。替换之前创建的原生 Locale 值仍然可以被识别。单独导入 `,n.jsx(r.code,{children:`Locale`}),` ponyfill 则会保留原生的全局 API。`]}),`
`,n.jsxs(r.h2,{id:`测试`,children:[`测试`,n.jsx(r.a,{className:`header-link`,href:`#测试`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Bazel `,n.jsx(r.code,{children:`:test262`}),` 目标会基于经过审查的失败基线运行上游测试套件。基线检查通过并不意味着所有测试都已通过。请参阅`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`一致性报告`}),`；如需要求零失败，请运行 `,n.jsx(r.code,{children:`bazel test //packages/intl-locale:test262-strict`}),`。`]}),`
`,n.jsxs(r.p,{children:[`Locale Info 的测试覆盖包括排序规则顺序、格式化器默认值、书写系统方向元数据以及 Unicode 扩展别名。隔离测试套件会测试
Locale 的安装过程，包括其与规范化函数的关联。
`,n.jsx(r.code,{children:`bazel test //tools/test262:combined-locale`}),` 会安装所有 FormatJS Polyfill，以检查它们共同运行时的行为。`]}),`
`,n.jsxs(r.h2,{id:`星期与数字选项`,children:[`星期与数字选项`,n.jsx(r.a,{className:`header-link`,href:`#星期与数字选项`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`firstDayOfWeek`}),` 接受 `,n.jsx(r.code,{children:`mon`}),` 等 Unicode 类型标识符。数字字符串
`,n.jsx(r.code,{children:`0`}),` 和 `,n.jsx(r.code,{children:`7`}),` 都会变为 `,n.jsx(r.code,{children:`sun`}),`；`,n.jsx(r.code,{children:`1`}),` 到 `,n.jsx(r.code,{children:`6`}),` 分别变为 `,n.jsx(r.code,{children:`mon`}),` 到 `,n.jsx(r.code,{children:`sat`}),`。
`,n.jsx(r.code,{children:`en-u-kn`}),` 中空的 Unicode numeric 关键字会将 `,n.jsx(r.code,{children:`numeric`}),` 设置为 `,n.jsx(r.code,{children:`true`}),`。`]}),`
`,n.jsxs(r.h2,{id:`星期信息兼容性`,children:[`星期信息兼容性`,n.jsx(r.a,{className:`header-link`,href:`#星期信息兼容性`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getWeekInfo()`}),` 遵循当前的 ECMA-402 草案：返回 `,n.jsx(r.code,{children:`{firstDay, weekend}`}),`，其中使用
ISO 星期编号（星期一 = 1，星期日 = 7），并且每次调用都会返回新的 weekend 数组。
`,n.jsx(r.strong,{children:`破坏性变更`}),`：已移除早期提案中的 `,n.jsx(r.code,{children:`minimalDays`}),` 属性。需要计算本地周数的使用方必须另行获取该值。星期数据会遵循可用的 `,n.jsx(r.code,{children:`rg`}),` 地区覆盖设置；在未显式指定地区时，会遵循 `,n.jsx(r.code,{children:`sd`}),` 行政区划偏好；此外还会遵循可识别的 `,n.jsx(r.code,{children:`fw`}),` 每周首日覆盖设置。`]}),`
`,n.jsxs(r.h3,{id:`接收者校验`,children:[`接收者校验`,n.jsx(r.a,{className:`header-link`,href:`#接收者校验`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Locale 的 getter 和方法要求接收者必须是真正经过初始化的 Locale 实例。继承自 `,n.jsx(r.code,{children:`Locale.prototype`}),` 的对象以及包装 Locale 实例的代理都会抛出 `,n.jsx(r.code,{children:`TypeError`}),`。调用失败不会让接收者获得 Locale 标记。`]}),`
`,n.jsxs(r.p,{children:[`对象形式的区域设置标签使用标准的字符串强制转换，包括带字符串提示的 `,n.jsx(r.code,{children:`Symbol.toPrimitive`}),`
以及常规的 `,n.jsx(r.code,{children:`valueOf`}),` 回退。可调用对象也会被接受；除字符串以外的原始值会被拒绝。`]}),`
`,n.jsxs(r.p,{children:[`构造函数选项 `,n.jsx(r.code,{children:`variants`}),` 会替换现有的变体子标签，同时保留扩展部分。空的、格式错误的以及重复的变体会抛出 `,n.jsx(r.code,{children:`RangeError`}),`。`]}),`
`,n.jsx(r.p,{children:`区域设置标签会在应用构造函数覆盖选项之前进行规范化，因此别名解析使用的是原始的语言和书写系统上下文。`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`minimize()`}),` 会尝试对最大化后的区域设置进行缩减，同时保留变体和扩展。例如，`,n.jsx(r.code,{children:`und-Thai`}),` 会最小化为 `,n.jsx(r.code,{children:`th`}),`，`,n.jsx(r.code,{children:`zh-Hant`}),` 会最小化为 `,n.jsx(r.code,{children:`zh-TW`}),`。`]}),`
`,n.jsxs(r.p,{children:[`日历和小时制偏好会依次遵循可用的 `,n.jsx(r.code,{children:`rg`}),` 覆盖数据、显式指定的地区、`,n.jsx(r.code,{children:`sd`}),` 行政区划、可能的地区，最后是全球回退值。没有对应数据的覆盖设置会回退到常规的首选地区。`]}),`
`,n.jsxs(r.p,{children:[`Locale 选项的 getter 会返回规范化的 Unicode 值，与序列化后的标签保持一致。例如，日历选项 `,n.jsx(r.code,{children:`islamicc`}),` 会解析为 `,n.jsx(r.code,{children:`islamic-civil`}),`。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`maximize()`}),` 会保留已提供的组成部分，对于无法匹配的标签则保持不变。它只会在所请求语言的可能子标签候选中进行搜索。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getCollations()`}),` 会根据所请求的区域设置筛选全局候选项。如果有显式的 `,n.jsx(r.code,{children:`co`}),` 扩展，则返回该值；对于无法匹配的区域设置，则返回
`,n.jsx(r.code,{children:`emoji`}),` 和 `,n.jsx(r.code,{children:`eor`}),`。`]}),`
`,n.jsxs(r.h2,{id:`区域设置信息的变更`,children:[`区域设置信息的变更`,n.jsx(r.a,{className:`header-link`,href:`#区域设置信息的变更`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getTextInfo()`}),` 遵循书写系统元数据。Unicode 扩展不会改变文本方向；未知的或没有方向的书写系统会返回 `,n.jsx(r.code,{children:`{direction: undefined}`}),`。使用方必须处理这种可能性。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getNumberingSystems()`}),` 会为匹配到的
`,n.jsx(r.code,{children:`Intl.NumberFormat`}),` 区域设置返回一个默认数字系统，除非有显式的 `,n.jsx(r.code,{children:`nu`}),` 扩展对其进行限制。如果没有匹配的格式化器区域设置，则返回 `,n.jsx(r.code,{children:`['latn']`}),`。`]}),`
`,n.jsxs(r.h2,{id:`rust-hermes-扩展`,children:[`Rust Hermes 扩展`,n.jsx(r.a,{className:`header-link`,href:`#rust-hermes-扩展`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Hermes SDK 包含 Rust 版的 `,n.jsx(r.code,{children:`Intl.Locale`}),` 实现。请在 Linux 上构建压缩包，解压后将其 Bazel `,n.jsx(r.code,{children:`:locale`}),` 目标与 Hermes
运行时一起链接。请参阅 `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/native/hermes/package/README.md`,children:`SDK 安装`}),`
和`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/examples/hermes-intl`,children:`独立示例`}),`。`]}),`
`,n.jsx(r.pre,{className:`language-cpp`,children:n.jsxs(r.code,{className:`language-cpp code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/canonical_locales.h>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/supported_values.h>`})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token macro property`,children:[n.jsx(r.span,{className:`token directive-hash`,children:`#`}),n.jsx(r.span,{className:`token directive keyword`,children:`include`}),` `,n.jsx(r.span,{className:`token string`,children:`<formatjs/hermes/intl_locale.h>`})]}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installCanonicalLocales`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Install any trusted formatter backends here.`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installSupportedValuesOf`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installLocale`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs`,n.jsx(r.span,{className:`token double-colon punctuation`,children:`::`}),n.jsx(r.span,{className:`token function`,children:`installCanonicalLocales`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`*`}),`runtime`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),` `,n.jsx(r.span,{className:`token comment`,children:`// Capture the new Locale brand.`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`如果启动时只使用字节码，请编译 SDK 的 `,n.jsx(r.code,{children:`js/extensions.js`}),`，并将其求值得到的 setup 对象作为第二个参数传给每个安装器。Core/contrib
集成使用 `,n.jsx(r.code,{children:`js/32-IntlLocale.js`}),` 以及显式的 C++ 注册。`]}),`
`,n.jsxs(r.p,{children:[`在对应的 JS 实例被回收之前，Locale 记录由 Rust 持有。偏好元数据是静态的；数字系统和排序规则能力会在方法调用时查询。已有的实例也能看到之后加载的格式化器区域设置数据。如果没有格式化器支持，数字系统会回退到 `,n.jsx(r.code,{children:`latn`}),`，排序规则会回退到 `,n.jsx(r.code,{children:`emoji`}),`/`,n.jsx(r.code,{children:`eor`}),`；显式的 `,n.jsx(r.code,{children:`nu`}),`/`,n.jsx(r.code,{children:`co`}),` 限制仍然有效。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`getTimeZones()`}),` 返回唯一的规范化时区标识符。已弃用的地区别名会使用可能语言回退：即使没有 `,n.jsx(r.code,{children:`hy-Latn`}),` 的可能子标签条目，`,n.jsx(r.code,{children:`hye-Latn-SU`}),` 也会规范化为
`,n.jsx(r.code,{children:`hy-Latn-AM`}),`。`]}),`
`,n.jsxs(r.h2,{id:`性能实测`,children:[`性能实测`,n.jsx(r.a,{className:`header-link`,href:`#性能实测`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-与原生-javascript`,children:[`TypeScript 与原生 JavaScript`,n.jsx(r.a,{className:`header-link`,href:`#typescript-与原生-javascript`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`测量于 2026-10-31，环境为 Apple M4 Max、macOS arm64、Node 24.14.0 / ICU 78.2；源码版本 `,n.jsx(r.code,{children:`56d15e997`}),`。取七轮预热后测量的中位数。`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`操作`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS 完整辅助函数 ops/s`}),n.jsx(r.th,{style:{textAlign:`right`},children:`原生 JS ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`构造 + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`153,508`}),n.jsx(r.td,{style:{textAlign:`right`},children:`212,989`}),n.jsx(r.td,{style:{textAlign:`right`},children:`495,987`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`maximize`}),n.jsx(r.td,{style:{textAlign:`right`},children:`129,910`}),n.jsx(r.td,{style:{textAlign:`right`},children:`167,115`}),n.jsx(r.td,{style:{textAlign:`right`},children:`926,798`})]})]})]}),`
`,n.jsxs(r.p,{children:[`“TS”使用宿主环境的 Intl 辅助函数；“TS 完整辅助函数”会安装所有 FormatJS Intl API。模块加载和数据注册不计入测量。构造相关的行包含
`,n.jsx(r.code,{children:`resolvedOptions()`}),`。这些都是桌面端微基准测试；原生区域设置数据可能有所不同。† 标记噪声较大的行（各轮最大值/最小值 > 1.5）。请参阅`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`工作负载、命令和原始结果`}),`。`]}),`
`,n.jsxs(r.h3,{id:`rust-核心`,children:[`Rust 核心`,n.jsx(r.a,{className:`header-link`,href:`#rust-核心`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Rust 核心操作`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/调用`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Rust 核心 ops/s`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`构造 + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.168`}),n.jsx(r.td,{style:{textAlign:`right`},children:`5,948,875`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`maximize`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.218`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4,578,961`})]})]})]}),`
`,n.jsxs(r.p,{children:[`测量机器与源码版本相同，使用优化的 Rust 构建，七轮预热。
Rust 核心耗时不包括 Hermes/JSI 以及 JS 边界的开销；输入为预先准备好的
Rust 字符串/UTF-16。由于数据和 API 边界存在差异，无法直接与 TS/原生 JS
比较加速比。† 标记各轮最大值/最小值 > 1.5 的行。
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`工作负载详情和原始结果`}),`。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};