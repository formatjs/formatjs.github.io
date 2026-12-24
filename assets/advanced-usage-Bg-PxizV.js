import{n as e,t}from"./index-Y_J4vS23.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,span:`span`,...t(),...e.components},{Admonition:i}=r;return i||function(e,t){throw Error("Expected component `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}(`Admonition`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[n.jsx(r.code,{children:`react-intl`}),` 针对运行时和编译时渲染都进行了优化。如果你的应用有严格的性能预算，可以参考以下几项建议。`]}),`
`,n.jsxs(r.h2,{id:`预编译消息`,children:[`预编译消息`,n.jsx(r.a,{className:`header-link`,href:`#预编译消息`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`你也可以使用 `,n.jsx(r.a,{href:`/docs/tooling/cli`,children:n.jsx(r.code,{children:`@formatjs/cli`})}),` 的 `,n.jsx(r.code,{children:`compile`}),` 命令将所有消息预编译为 `,n.jsx(r.code,{children:`AST`}),`，然后传入 `,n.jsx(r.code,{children:`IntlProvider`}),`。这种方式性能明显更高，因为它省去了在运行时将 `,n.jsx(r.code,{children:`string`}),` 解析为 `,n.jsx(r.code,{children:`AST`}),` 的开销。适用场景包括：`]}),`
`,n.jsxs(r.ol,{children:[`
`,n.jsx(r.li,{children:`服务端渲染或预编译场景，你可以缓存 AST，无需重复承担编译开销。`}),`
`,n.jsx(r.li,{children:`基于 Electron 或 CEF 的桌面应用，你可以在运行时之前提前预加载和预编译内容。`}),`
`]}),`
`,n.jsx(i,{type:`caution`,title:`缓存`,children:n.jsxs(r.p,{children:[`由于该方案使用 `,n.jsx(r.code,{children:`AST`}),` 作为数据源，当 `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),` 的
`,n.jsx(r.code,{children:`AST`}),` 发生变化时，需要使缓存失效。`]})}),`
`,n.jsx(i,{type:`caution`,title:`资源体积`,children:n.jsxs(r.p,{children:[n.jsx(r.code,{children:`AST`}),` 的体积比普通 `,n.jsx(r.code,{children:`string`}),` 消息略大，但可以被高效压缩。`]})}),`
`,n.jsxs(r.h2,{id:`不含解析器的-react-intl`,children:[`不含解析器的 `,n.jsx(r.code,{children:`react-intl`}),n.jsx(r.a,{className:`header-link`,href:`#不含解析器的-react-intl`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`预编译可以跳过运行时解析，但不会将解析器从打包产物中移除。在预编译所有消息和 `,n.jsx(r.code,{children:`defaultMessage`}),` 后，可以将 `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser`}),` 设置别名为 `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/no-parser.js`}),`。这会保留 AST 格式化能力，并在需要解析时抛出错误。`]}),`
`,n.jsxs(r.h3,{id:`viteconfigjs`,children:[`vite.config.js`,n.jsx(r.a,{className:`header-link`,href:`#viteconfigjs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`export`}),` `,n.jsx(r.span,{className:`token keyword module`,children:`default`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`resolve`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token literal-property property`,children:`alias`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token string-property property`,children:`'@formatjs/icu-messageformat-parser'`}),n.jsx(r.span,{className:`token operator`,children:`:`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/no-parser.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`webpackconfigjs`,children:[`webpack.config.js`,n.jsx(r.a,{className:`header-link`,href:`#webpackconfigjs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`module`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`exports`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`//...`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`resolve`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token literal-property property`,children:`alias`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token string-property property`,children:`'@formatjs/icu-messageformat-parser'`}),n.jsx(r.span,{className:`token operator`,children:`:`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/no-parser.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`rollupconfigjs`,children:[`rollup.config.js`,n.jsx(r.a,{className:`header-link`,href:`#rollupconfigjs`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[`module`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token property-access`,children:`exports`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`//...`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`plugins`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`[`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token function`,children:`alias`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token literal-property property`,children:`entries`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`        `,n.jsx(r.span,{className:`token string-property property`,children:`'@formatjs/icu-messageformat-parser'`}),n.jsx(r.span,{className:`token operator`,children:`:`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`          `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/no-parser.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`      `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`]`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`未来，我们计划将此设为默认行为。`}),`
`,n.jsxs(r.h2,{id:`命令式-api`,children:[`命令式 API`,n.jsx(r.a,{className:`header-link`,href:`#命令式-api`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`命令式 API（例如 `,n.jsx(r.code,{children:`formatMessage`}),` 等）通常比 `,n.jsx(r.code,{children:`Formatted`}),` 组件更快，因为它们不会创建额外的 `,n.jsx(r.code,{children:`ReactElement`}),` 节点，同时具备与 `,n.jsx(r.code,{children:`Formatted`}),` 组件完全一致的功能。`]}),`
`,n.jsxs(r.h2,{id:`更多示例`,children:[`更多示例`,n.jsx(r.a,{className:`header-link`,href:`#更多示例`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`前往 `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/packages/react-intl/examples`,children:`https://github.com/formatjs/formatjs/tree/main/packages/react-intl/examples`}),` 查看更多关于如何使用我们库的代码示例。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};