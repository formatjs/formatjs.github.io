import{n as e,t}from"./index-awfBsjAX.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||a(`Admonition`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h2,{id:`浏览器`,children:[`浏览器`,(0,n.jsx)(r.a,{className:`header-link`,href:`#浏览器`,children:`#`})]}),`
`,(0,n.jsx)(i,{type:`info`,title:`浏览器支持`,children:(0,n.jsxs)(r.p,{children:[`我们支持 `,(0,n.jsx)(r.strong,{children:`Edge、Chrome、Firefox 和 Safari 的最近 2
个版本`}),`。如果你需要支持更旧的浏览器，可以看看
`,(0,n.jsx)(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),`，它 同样使用了
`,(0,n.jsx)(r.code,{children:`formatjs`}),`，并且预先打包了我们用到的其他 Polyfill。`]})}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl 依赖以下 `,(0,n.jsx)(r.code,{children:`Intl`}),` API：`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:`Intl.NumberFormat`})}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:`Intl.DateTimeFormat`})}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:`Intl.PluralRules`}),`：可以使用`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`这个包`}),`进行 Polyfill。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`（可选）`,(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`：如果你使用 `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:(0,n.jsx)(r.code,{children:`formatRelativeTime`})}),`
或 `,(0,n.jsx)(r.a,{href:`/docs/react-intl/components#formattedrelativetime`,children:(0,n.jsx)(r.code,{children:`FormattedRelativeTime`})}),`，则需要此 API。可以使用`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`这个包`}),`进行 Polyfill。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`（可选）`,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-displaynames/`,children:`Intl.DisplayNames`}),`：如果你使用 `,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:(0,n.jsx)(r.code,{children:`formatDisplayName`})}),`
或 `,(0,n.jsx)(r.a,{href:`/docs/react-intl/components#formatteddisplayname`,children:(0,n.jsx)(r.code,{children:`FormattedDisplayName`})}),`，则需要此 API。可以使用`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`这个包`}),`进行 Polyfill。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`（可选）`,(0,n.jsx)(r.code,{children:`Intl.DurationFormat`}),`：`,(0,n.jsx)(r.a,{href:`/docs/react-intl/api#formatduration`,children:(0,n.jsx)(r.code,{children:`formatDuration`})}),`、
`,(0,n.jsx)(r.code,{children:`formatDurationToParts`}),`、`,(0,n.jsx)(r.a,{href:`/docs/react-intl/components#formattedduration`,children:(0,n.jsx)(r.code,{children:`FormattedDuration`})}),` 和
`,(0,n.jsx)(r.code,{children:`FormattedDurationParts`}),` 需要此 API。可以使用
`,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:(0,n.jsx)(r.code,{children:`@formatjs/intl-durationformat`})}),` 进行 Polyfill。`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:`nodejs`,children:[`Node.js`,(0,n.jsx)(r.a,{className:`header-link`,href:`#nodejs`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`React Intl 需要 `,(0,n.jsx)(r.strong,{children:`Node.js 16 或更高版本`}),`，这些版本默认包含完整的国际化支持。如果你的 Node.js 版本缺少上述任何 `,(0,n.jsx)(r.code,{children:`Intl`}),` API，你需要相应地进行 Polyfill。`]}),`
`,(0,n.jsxs)(r.h2,{id:`react-native`,children:[`React Native`,(0,n.jsx)(r.a,{className:`header-link`,href:`#react-native`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`对于 Hermes 应用，我们推荐使用原生的 `,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes Intl SDK`}),`
（即开即用的 `,(0,n.jsx)(r.code,{children:`@formatjs/react-native-hermes-intl`}),` 包，以及可选的
`,(0,n.jsx)(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` 包，适用于启用新架构的 React Native 0.76+）。请在入口文件顶部、
`,(0,n.jsx)(r.code,{children:`react-intl`}),` 之前导入它们。如果你无法添加原生代码或重新构建应用，请使用
`,(0,n.jsx)(r.a,{href:`/docs/guides/react-native-hermes`,children:`TypeScript Polyfill 回退方案`}),`。`]}),`
`,(0,n.jsxs)(r.p,{children:[`对于其他 React Native 运行时，请确保你的运行时内置 `,(0,n.jsx)(r.code,{children:`Intl`}),` 支持（类似于 `,(0,n.jsx)(r.a,{href:`https://github.com/react-native-community/jsc-android-buildscripts#international-variant`,children:`JSC 国际化变体`}),`）。更多详情请参阅以下 issue：`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/issues/1356`,children:`https://github.com/formatjs/formatjs/issues/1356`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/issues/992`,children:`https://github.com/formatjs/formatjs/issues/992`})}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`不使用-hermes-的-ios-版-react-native`,children:[`不使用 Hermes 的 iOS 版 React Native`,(0,n.jsx)(r.a,{className:`header-link`,href:`#不使用-hermes-的-ios-版-react-native`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`如果你无法使用 JSC 的 Intl 变体（例如在 iOS 上），请按照 `,(0,n.jsx)(r.a,{href:`/docs/polyfills`,children:`Polyfill`}),` 中的说明，按以下顺序为这些 API 添加 Polyfill：`]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};