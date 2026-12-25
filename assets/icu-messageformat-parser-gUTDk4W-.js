import{n as e,t}from"./index-CWQP8DLn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,img:`img`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`通过 JavaScript 将 `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 消息字符串`}),`解析为 AST。`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/npm/v/@formatjs/icu-messageformat-parser`,alt:`npm Version`})}),`
`,n.jsx(r.a,{href:`https://bundlephobia.com/result?p=@formatjs/icu-messageformat-parser`,children:n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/icu-messageformat-parser`,alt:`size`})})]}),`
`,n.jsxs(r.h2,{id:`概览`,children:[`概览`,n.jsx(r.a,{className:`header-link`,href:`#概览`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`本包使用 JavaScript 实现了一个解析器，可将用于国际化的行业标准 `,n.jsx(r.a,{href:`https://unicode-org.github.io/icu/userguide/format_parse/messages`,children:`ICU 消息字符串`}),`解析为 AST。生成的 AST 可交由编译器（例如 `,n.jsx(r.a,{href:`/docs/intl-messageformat`,children:n.jsx(r.code,{children:`intl-messageformat`})}),`）使用，从而生成面向用户展示的本地化格式化字符串。`]}),`
`,n.jsx(r.p,{children:`解析器会在启动时检测环境是否支持 Unicode 属性转义，并在不支持时回退到生成的字符范围。解析标识符无需正则表达式 Polyfill。`}),`
`,n.jsxs(r.p,{children:[`在 MicrosoftAjax 覆写了 `,n.jsx(r.code,{children:`String.prototype.startsWith`}),` 的 ASP.NET ScriptManager 页面上，富文本标签和 ICU 参数也能正常工作。`]}),`
`,n.jsxs(r.h2,{id:`用法`,children:[`用法`,n.jsx(r.a,{className:`header-link`,href:`#用法`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`this is {count, plural,
`})]})]}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  one{# dog}
`})})}),n.jsx(r.span,{className:`code-line`,children:n.jsx(r.span,{className:`token template-string`,children:n.jsx(r.span,{className:`token string`,children:`  other{# dogs}
`})})}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token string`,children:`}`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`保留转义`,children:[`保留转义`,n.jsx(r.a,{className:`header-link`,href:`#保留转义`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`当解析后续需要重新打印或转换的消息时，请使用 `,n.jsx(r.code,{children:`captureEscapes: true`}),`。字面量节点会保留其解码后的 `,n.jsx(r.code,{children:`value`}),`，并额外添加一个包含原始 ICU 拼写的 `,n.jsx(r.code,{children:`rawValue`}),` 字符串：`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`parse`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`printAST`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/icu-messageformat-parser/printer.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` message `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token string`,children:`"a''''{name}"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` ast `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`parse`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`message`,n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`captureEscapes`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token boolean`,children:`true`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`printAST`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`ast`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "a''''{name}"`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`rawValue`}),` 在 JSON 序列化后仍会保留。格式化时依然使用解码后的值。打印器在复用 `,n.jsx(r.code,{children:`rawValue`}),` 之前，会结合当前值和上下文对其进行校验；过时或不适用的拼写会被重新转义。将字面量移动到其他上下文可能需要不同的引号转义；选择器顺序和参数格式仍会保持规范化。如果没有 `,n.jsx(r.code,{children:`rawValue`}),`，打印器会输出等价的规范转义形式，而非保留源码拼写。`]}),`
`,n.jsxs(r.p,{children:[`为了保持运行时 AST 的紧凑，捕获功能默认关闭。Babel 插件、TypeScript 转换器、unplugin 和 Rust CLI 在展平消息时会自动启用该选项。Rust 调用方可使用 `,n.jsx(r.code,{children:`ParserOptions { capture_escapes: true, ..Default::default() }`}),`。`]}),`
`,n.jsxs(r.p,{children:[`选择器提升会保留复数 `,n.jsx(r.code,{children:`#`}),` 的作用域和偏移量。如果移动带偏移量调整的 `,n.jsx(r.code,{children:`#`}),` 会改变其含义，展平过程会将消息的该部分保留在其原始复数作用域内。`]}),`
`,n.jsxs(r.h3,{id:`示例`,children:[`示例`,n.jsx(r.a,{className:`header-link`,href:`#示例`,children:`#`})]}),`
`,n.jsx(r.pre,{live:!0,children:n.jsx(r.code,{className:`language-tsx`,children:`<pre>
  {JSON.stringify(
    IcuMessageFormatParser.parse(
      \`On {takenDate, date, short} <bold>{name}</bold> took {numPhotos, plural,
          =0 {no photos.}
          =1 {one photo.}
          other {# photos.}
        }\`
    ),
    undefined,
    2
  )}
</pre>
`})}),`
`,n.jsxs(r.h2,{id:`支持的-datetime-骨架`,children:[`支持的 DateTime 骨架`,n.jsx(r.a,{className:`header-link`,href:`#支持的-datetime-骨架`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`ICU 提供了`,n.jsx(r.a,{href:`https://www.unicode.org/reports/tr35/tr35-dates.html#Date_Field_Symbol_Table`,children:`丰富的模式`}),`用于自定义日期时间格式。但并非所有模式都能通过 ECMA402 的 Intl API 使用。因此，我们的解析器仅支持以下模式：`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`符号`}),n.jsx(r.th,{children:`含义`}),n.jsx(r.th,{children:`说明`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`G`}),n.jsx(r.td,{children:`纪元标识`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`y`}),n.jsx(r.td,{children:`年份`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`M`}),n.jsx(r.td,{children:`年中的月份`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`L`}),n.jsx(r.td,{children:`独立月份`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`d`}),n.jsx(r.td,{children:`月中的日期`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`E`}),n.jsx(r.td,{children:`星期几`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`e`}),n.jsx(r.td,{children:`本地星期几`}),n.jsxs(r.td,{children:[`不支持 `,n.jsx(r.code,{children:`e..eee`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`c`}),n.jsx(r.td,{children:`独立本地星期几`}),n.jsxs(r.td,{children:[`不支持 `,n.jsx(r.code,{children:`c..ccc`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`a`}),n.jsx(r.td,{children:`上午/下午标记`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`h`}),n.jsx(r.td,{children:`小时 [1-12]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`H`}),n.jsx(r.td,{children:`小时 [0-23]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`K`}),n.jsx(r.td,{children:`小时 [0-11]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`k`}),n.jsx(r.td,{children:`小时 [1-24]`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`m`}),n.jsx(r.td,{children:`分钟`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`s`}),n.jsx(r.td,{children:`秒`}),n.jsx(r.td,{})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`z`}),n.jsx(r.td,{children:`时区`}),n.jsx(r.td,{})]})]})]}),`
`,n.jsxs(r.p,{children:[`当提供 `,n.jsx(r.code,{children:`locale`}),` 解析选项时，`,n.jsx(r.code,{children:`j`}),` 会使用该区域设置偏好的小时制。显式指定的 `,n.jsx(r.code,{children:`hourCycle`}),` 选项和 `,n.jsx(r.code,{children:`u-hc`}),` 扩展优先级更高。解析器同时支持 `,n.jsx(r.code,{children:`Intl.Locale.getHourCycles()`}),` 和旧版 `,n.jsx(r.code,{children:`hourCycles`}),` 属性。`]}),`
`,n.jsxs(r.h2,{id:`结构比较`,children:[`结构比较`,n.jsx(r.a,{className:`header-link`,href:`#结构比较`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`来自 `,n.jsx(r.code,{children:`@formatjs/icu-messageformat-parser/manipulator.js`}),` 的 `,n.jsx(r.code,{children:`isStructurallySame`}),` 支持共享的日期/时间参数，例如 `,n.jsx(r.code,{children:`Resets {resetDate, date, ::EEE} at {resetDate, time, short}.`}),`。译文可以调整这些格式的顺序，但必须同时保留两个角色。`]}),`
`,n.jsxs(r.h2,{id:`基准测试`,children:[`基准测试`,n.jsx(r.a,{className:`header-link`,href:`#基准测试`,children:`#`})]}),`
`,n.jsx(r.pre,{children:n.jsxs(r.code,{className:`code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`complex_msg AST length 10861
`}),n.jsx(r.span,{className:`code-line`,children:`normal_msg AST length 1665
`}),n.jsx(r.span,{className:`code-line`,children:`simple_msg AST length 364
`}),n.jsx(r.span,{className:`code-line`,children:`string_msg AST length 131
`}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsx(r.span,{className:`code-line`,children:`complex_msg x 29,940 ops/sec ±1.23% (89 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`normal_msg x 253,612 ops/sec ±1.01% (92 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`simple_msg x 1,805,642 ops/sec ±0.70% (94 runs sampled)
`}),n.jsx(r.span,{className:`code-line`,children:`string_msg x 2,694,133 ops/sec ±1.05% (95 runs sampled)
`})]})})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};