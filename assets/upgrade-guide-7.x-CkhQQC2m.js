import{n as e,t}from"./index-BhHSN4Wq.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h2,{id:`破坏性-api-变更`,children:[`破坏性 API 变更`,(0,n.jsx)(r.a,{className:`header-link`,href:`#破坏性-api-变更`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`从依赖中移除-polyfill-包`,children:[`从依赖中移除 Polyfill 包`,(0,n.jsx)(r.a,{className:`header-link`,href:`#从依赖中移除-polyfill-包`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`@formatjs/intl-displaynames`}),` 和 `,(0,n.jsx)(r.code,{children:`@formatjs/intl-listformat`}),` 已从 `,(0,n.jsx)(r.code,{children:`react-intl`}),` 的依赖中移除。这减小了包体积，但也意味着如果你的目标环境不原生支持 `,(0,n.jsx)(r.code,{children:`Intl.DisplayNames`}),` 或 `,(0,n.jsx)(r.code,{children:`Intl.ListFormat`}),`，你需要单独安装这些 Polyfill。`]}),`
`,(0,n.jsxs)(r.h3,{id:`需要-typescript-5`,children:[`需要 TypeScript 5`,(0,n.jsx)(r.a,{className:`header-link`,href:`#需要-typescript-5`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`由于移除了这些 Polyfill 包，`,(0,n.jsx)(r.code,{children:`react-intl`}),` 现在依赖 TypeScript 原生提供的 `,(0,n.jsx)(r.code,{children:`Intl.DisplayNames`}),` 和 `,(0,n.jsx)(r.code,{children:`Intl.ListFormat`}),` 类型定义，而这些类型定义从 TypeScript 5 开始才可用。`]}),`
`,(0,n.jsx)(r.p,{children:`变更前：`}),`
`,(0,n.jsx)(r.pre,{className:`language-json`,children:(0,n.jsxs)(r.code,{className:`language-json code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"devDependencies"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token property`,children:`"typescript"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"^4.7"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`变更后：`}),`
`,(0,n.jsx)(r.pre,{className:`language-json`,children:(0,n.jsxs)(r.code,{className:`language-json code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token property`,children:`"devDependencies"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token property`,children:`"typescript"`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`"^5.0"`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h3,{id:`从直接依赖中移除-formatjsecma402-abstract`,children:[`从直接依赖中移除 `,(0,n.jsx)(r.code,{children:`@formatjs/ecma402-abstract`}),(0,n.jsx)(r.a,{className:`header-link`,href:`#从直接依赖中移除-formatjsecma402-abstract`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`react-intl`}),` 不再直接依赖 `,(0,n.jsx)(r.code,{children:`@formatjs/ecma402-abstract`}),`，而是改用 TypeScript 原生的 `,(0,n.jsx)(r.code,{children:`Intl`}),` 类型定义。如果你此前通过 `,(0,n.jsx)(r.code,{children:`react-intl`}),` 从 `,(0,n.jsx)(r.code,{children:`@formatjs/ecma402-abstract`}),` 导入类型，请改为直接导入。`]}),`
`,(0,n.jsxs)(r.h2,{id:`新功能`,children:[`新功能`,(0,n.jsx)(r.a,{className:`header-link`,href:`#新功能`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`支持-react-19`,children:[`支持 React 19`,(0,n.jsx)(r.a,{className:`header-link`,href:`#支持-react-19`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`从 7.0.2 开始，`,(0,n.jsx)(r.code,{children:`react-intl`}),` 支持将 React 19 作为对等依赖。7.1.4 放宽了 React 对等依赖的版本范围，使其包含 React 19。`]}),`
`,(0,n.jsxs)(r.h3,{id:`datetimerange-格式键`,children:[(0,n.jsx)(r.code,{children:`dateTimeRange`}),` 格式键`,(0,n.jsx)(r.a,{className:`header-link`,href:`#datetimerange-格式键`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`从 7.1.0 开始，新增了 `,(0,n.jsx)(r.code,{children:`dateTimeRange`}),` 格式键，可与 `,(0,n.jsx)(r.code,{children:`FormattedDateTimeRange`}),` 配合使用。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};