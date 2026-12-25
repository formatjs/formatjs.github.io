import{n as e,t}from"./index-VwdlCgs2.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.h2,{id:`浏览器`,children:[`浏览器`,n.jsx(r.a,{className:`header-link`,href:`#浏览器`,children:`#`})]}),`
`,n.jsx(i,{type:`info`,title:`浏览器支持`,children:n.jsxs(r.p,{children:[`我们支持 `,n.jsx(r.strong,{children:`Edge、Chrome、Firefox 和 Safari 的最近 2
个版本`}),`。如果你需要支持更旧的浏览器，可以看看
`,n.jsx(r.a,{href:`https://github.com/mrhenry/polyfill-library`,children:`polyfill-library`}),`，它 同样使用了
`,n.jsx(r.code,{children:`formatjs`}),`，并且预先打包了我们用到的其他 Polyfill。`]})}),`
`,n.jsxs(r.p,{children:[`React Intl 依赖以下 `,n.jsx(r.code,{children:`Intl`}),` API：`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat`,children:`Intl.NumberFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsx(r.p,{children:n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat`,children:`Intl.DateTimeFormat`})}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:`Intl.PluralRules`}),`：可以使用`,n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`这个包`}),`进行 Polyfill。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`（可选）`,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/RelativeTimeFormat`,children:`Intl.RelativeTimeFormat`}),`：如果你使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#formatrelativetime`,children:n.jsx(r.code,{children:`formatRelativeTime`})}),`
或 `,n.jsx(r.a,{href:`/docs/react-intl/components#formattedrelativetime`,children:n.jsx(r.code,{children:`FormattedRelativeTime`})}),`，则需要此 API。可以使用`,n.jsx(r.a,{href:`/docs/polyfills/intl-relativetimeformat`,children:`这个包`}),`进行 Polyfill。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`（可选）`,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-displaynames/`,children:`Intl.DisplayNames`}),`：如果你使用 `,n.jsx(r.a,{href:`/docs/react-intl/api#formatdisplayname`,children:n.jsx(r.code,{children:`formatDisplayName`})}),`
或 `,n.jsx(r.a,{href:`/docs/react-intl/components#formatteddisplayname`,children:n.jsx(r.code,{children:`FormattedDisplayName`})}),`，则需要此 API。可以使用`,n.jsx(r.a,{href:`/docs/polyfills/intl-displaynames`,children:`这个包`}),`进行 Polyfill。`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`（可选）`,n.jsx(r.code,{children:`Intl.DurationFormat`}),`：`,n.jsx(r.a,{href:`/docs/react-intl/api#formatduration`,children:n.jsx(r.code,{children:`formatDuration`})}),`、
`,n.jsx(r.code,{children:`formatDurationToParts`}),`、`,n.jsx(r.a,{href:`/docs/react-intl/components#formattedduration`,children:n.jsx(r.code,{children:`FormattedDuration`})}),` 和
`,n.jsx(r.code,{children:`FormattedDurationParts`}),` 需要此 API。可以使用
`,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:n.jsx(r.code,{children:`@formatjs/intl-durationformat`})}),` 进行 Polyfill。`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`nodejs`,children:[`Node.js`,n.jsx(r.a,{className:`header-link`,href:`#nodejs`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`React Intl 需要 `,n.jsx(r.strong,{children:`Node.js 16 或更高版本`}),`，这些版本默认包含完整的国际化支持。如果你的 Node.js 版本缺少上述任何 `,n.jsx(r.code,{children:`Intl`}),` API，你需要相应地进行 Polyfill。`]}),`
`,n.jsxs(r.h2,{id:`react-native`,children:[`React Native`,n.jsx(r.a,{className:`header-link`,href:`#react-native`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`对于 Hermes 应用，我们推荐使用原生的 `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`Hermes Intl SDK`}),`
（即开即用的 `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-intl`}),` 包，以及可选的
`,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` 包，适用于启用新架构的 React Native 0.76+）。请在入口文件顶部、
`,n.jsx(r.code,{children:`react-intl`}),` 之前导入它们。如果你无法添加原生代码或重新构建应用，请使用
`,n.jsx(r.a,{href:`/docs/guides/react-native-hermes`,children:`TypeScript Polyfill 回退方案`}),`。`]}),`
`,n.jsxs(r.p,{children:[`对于其他 React Native 运行时，请确保你的运行时内置 `,n.jsx(r.code,{children:`Intl`}),` 支持（类似于 `,n.jsx(r.a,{href:`https://github.com/react-native-community/jsc-android-buildscripts#international-variant`,children:`JSC 国际化变体`}),`）。更多详情请参阅以下 issue：`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/1356`,children:`https://github.com/formatjs/formatjs/issues/1356`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/issues/992`,children:`https://github.com/formatjs/formatjs/issues/992`})}),`
`]}),`
`,n.jsxs(r.h3,{id:`不使用-hermes-的-ios-版-react-native`,children:[`不使用 Hermes 的 iOS 版 React Native`,n.jsx(r.a,{className:`header-link`,href:`#不使用-hermes-的-ios-版-react-native`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`如果你无法使用 JSC 的 Intl 变体（例如在 iOS 上），请按照 `,n.jsx(r.a,{href:`/docs/polyfills`,children:`Polyfill`}),` 中的说明，按以下顺序为这些 API 添加 Polyfill：`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-getcanonicallocales`,children:`Intl.getCanonicalLocales`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-locale`,children:`Intl.Locale`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-pluralrules`,children:`Intl.PluralRules`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-numberformat`,children:`Intl.NumberFormat`})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`Intl.DateTimeFormat`})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};