import{n as e,t}from"./index-CP3Ic-jn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,img:`img`,li:`li`,p:`p`,ul:`ul`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.p,{children:[`我们的目标之一是让开发者能够使用最新的 ECMA-402 Intl API。因此，FormatJS 套件还提供了多个高质量的 Polyfill，它们都经过了`,(0,n.jsx)(r.a,{href:`https://github.com/tc39/test262`,children:`官方 ECMAScript 一致性测试套件`}),`的完整测试。`]}),`
`,(0,n.jsx)(r.p,{children:`目前提供的 Polyfill 包括：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/temporal`,children:`Temporal`}),`，用于处理日期、时间、日历和时区`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`Intl.RelativeTimeFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-listformat`,children:`Intl.ListFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`Intl.DisplayNames`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`}),`（ES2020）`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-collator`,children:`Intl.Collator`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-localematcher`,children:`Intl.LocaleMatcher`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`}),`（ES2020）`]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-segmenter`,children:`Intl.Segmenter`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`Intl.DurationFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-supportedvaluesof`,children:`Intl.supportedValuesOf`})}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:`/img/polyfills.svg`,alt:`Polyfill 层级结构`})}),`
`,(0,n.jsxs)(r.h1,{id:`区域设置数据`,children:[`区域设置数据`,(0,n.jsx)(r.a,{className:`header-link`,href:`#区域设置数据`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Polyfill 数据使用 `,(0,n.jsx)(r.a,{href:`https://cldr.unicode.org/downloads/cldr-49`,children:`CLDR 49`}),`。
DateTimeFormat、NumberFormat、DisplayNames、ListFormat 和 RelativeTimeFormat
共提供 657 个区域设置数据文件。与 CLDR 48.2 相比，上游新增了 5 个区域设置，移除了 114 个；已移除区域设置的导入（例如 `,(0,n.jsx)(r.code,{children:`locale-data/aa`}),`）将不再可用。升级时请检查可用的区域设置数据文件。本地化名称和格式化模式也可能随 CLDR 版本发布而变化。`]}),`
`,(0,n.jsx)(r.p,{children:`区域设置脚本会在 Polyfill 已安装时立即注册数据，否则会将数据排入队列，等到安装后再注册。每个脚本只包含一份数据载荷，并将临时变量限制在局部作用域内，因此可以同时加载多个区域设置脚本。`}),`
`,(0,n.jsxs)(r.h1,{id:`数值输入`,children:[`数值输入`,(0,n.jsx)(r.a,{className:`header-link`,href:`#数值输入`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`DateTimeFormat、RelativeTimeFormat、时长字段以及数值选项使用
ECMAScript Number 转换，并会拒绝 BigInt 输入。NumberFormat 和
PluralRules 在格式化值时通过各自独立的数学值转换支持 BigInt。`}),`
`,(0,n.jsxs)(r.h1,{id:`polyfill-fastlyio-集成`,children:[`polyfill-fastly.io 集成`,(0,n.jsx)(r.a,{className:`header-link`,href:`#polyfill-fastlyio-集成`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`对于基本用例，我们建议使用 `,(0,n.jsx)(r.a,{href:`https://polyfill-fastly.io/`,children:`polyfill-fastly.io`}),` 或 `,(0,n.jsx)(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),` 来生成 Polyfill 包，因为它们会自动为你解析上述依赖关系。`]}),`
`,(0,n.jsxs)(r.h2,{id:`一致性测试`,children:[`一致性测试`,(0,n.jsx)(r.a,{className:`header-link`,href:`#一致性测试`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`仓库会分别在单独安装每个 Polyfill 以及同时安装全部十二个 Polyfill 的情况下运行 Test262。组合测试覆盖了各 Polyfill 之间的交互，否则隔离测试可能会把这些交互委托给原生 Intl 实现。`}),`
`,(0,n.jsxs)(r.p,{children:[`运行 `,(0,n.jsx)(r.code,{children:`bazel test //tools/test262:combined`}),` 可执行组合回归检查。经过审查的失败基线并不代表完全符合规范；如需零失败检查，请使用包的
`,(0,n.jsx)(r.code,{children:`test262-strict`}),` 目标或 `,(0,n.jsx)(r.code,{children:`//tools/test262:combined-<polyfill>-strict`}),`。相关计数和剩余失败项记录在
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:(0,n.jsx)(r.code,{children:`knowledge-base/014-test262-conformance.md`})}),` 中。`]}),`
`,(0,n.jsx)(r.p,{children:`组合测试套件使用四个测试工具 worker，并预留相应数量的 CPU。这样既能让完整套件在 CI 时间限制内执行完毕，又能保留每个测试的进程隔离以及完整的测试选择。`}),`
`,(0,n.jsx)(r.p,{children:`Test262 前置脚本会加载共享的区域设置测试夹具，用于提供上游区域设置元数据，其中包括同时安装所有 Polyfill 时所用到的依赖。`})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};