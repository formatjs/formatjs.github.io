import{n as e,t}from"./index-DQ_yvHrQ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.h1,{id:`temporal`,children:[`Temporal`,n.jsx(r.a,{className:`header-link`,href:`#temporal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`@formatjs/temporal`}),` 在 JavaScript 中提供了 Temporal 的八种值类型、`,n.jsx(r.code,{children:`Now`}),` 以及 16 种日历。`]}),`
`,n.jsxs(r.h2,{id:`安装`,children:[`安装`,n.jsx(r.a,{className:`header-link`,href:`#安装`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` @formatjs/temporal
`]})})}),`
`,n.jsxs(r.p,{children:[`对于运行在 Hermes 上的 React Native 应用（0.76+ 且启用新架构），请改用由 Rust 驱动的原生
`,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),` 包装库；请参阅
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`Hermes Intl 与 Temporal 指南`}),`。`]}),`
`,n.jsx(r.p,{children:`导入命名空间，而不修改全局对象：`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` meeting `,n.jsx(r.span,{className:`token operator`,children:`=`}),` Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`ZonedDateTime`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`from`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'2020-03-07T12:00-05:00[America/New_York]'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`meeting`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`add`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`days`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '2020-03-08T12:00:00-04:00[America/New_York]'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`meeting`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`add`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),`hours`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`24`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '2020-03-08T13:00:00-04:00[America/New_York]'`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`当时区偏移量发生变化时，一个日历日可能不等于 24 小时。`}),`
`,n.jsxs(r.h2,{id:`选择入口`,children:[`选择入口`,n.jsx(r.a,{className:`header-link`,href:`#选择入口`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`入口`}),n.jsx(r.th,{children:`用途`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal`})}),n.jsx(r.td,{children:`使用已安装 Intl 数据的隔离命名空间`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/polyfill.js`})}),n.jsx(r.td,{children:`当宿主环境的 Temporal API 缺失或不完整时进行全局安装`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/polyfill-force.js`})}),n.jsx(r.td,{children:`无条件进行全局安装`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/standalone.js`})}),n.jsx(r.td,{children:`内置日历和时区数据的隔离命名空间`})]})]})]}),`
`,n.jsxs(r.p,{children:[`这些安装入口还会提供 `,n.jsx(r.code,{children:`Date.prototype.toTemporalInstant`}),`。`]}),`
`,n.jsxs(r.h2,{id:`日历与时区数据`,children:[`日历与时区数据`,n.jsx(r.a,{className:`header-link`,href:`#日历与时区数据`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`请在 `,n.jsx(r.strong,{children:`导入 Temporal 之前`}),` 加载所需的 Intl Polyfill 及其数据。默认入口会捕获已安装的 DateTimeFormat，用于命名时区和
Umm al-Qura（乌姆库拉）历数据。UTC 和数字偏移量无需 Intl 即可使用。`]}),`
`,n.jsx(r.p,{children:`偏移量由原生 Intl 提供，因此默认入口会对其进行采样以查找时区转换。如果某个采样区间两端的偏移量相同，间隔很近的多次变化可能无法被检测到。如需内置的 IANA 历史数据以及 2100 年以后的周期性规则，请使用 standalone 入口。当这些规则发生变化时，请更新该包。`}),`
`,n.jsx(r.p,{children:`中国农历（Chinese）和檀纪历（Dangi）在 1900–2102 年范围内使用精简的 ICU4X 数据，超出该范围则使用算术近似。默认入口在 AH 1300–1600 范围内使用宿主环境的 Umm al-Qura 数据，超出该范围则使用民用历算法。`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Temporal.Now`}),` 使用系统时区。在没有 DateTimeFormat 的情况下，它会使用
`,n.jsx(r.code,{children:`Date`}),` 提供的当前偏移量。如果查找失败或标识符不可用，则会回退到 UTC。如果配置的时钟抛出异常，Now 会使用运行时的挂钟时间。显式传入的无效时区参数仍然会抛出异常。`]}),`
`,n.jsxs(r.p,{children:[`以日历单位计算的 Duration 总量会同时校验插值的两个端点。在接近日期极限时，精确结果或带时区的零总量仍可能抛出 `,n.jsx(r.code,{children:`RangeError`}),`。`]}),`
`,n.jsxs(r.h2,{id:`区域设置格式化`,children:[`区域设置格式化`,n.jsx(r.a,{className:`header-link`,href:`#区域设置格式化`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`PlainDate`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`from`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'2026-11-17'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toLocaleString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  dateStyle`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// 'November 17, 2026'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`日期和时间值使用 `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`DateTimeFormat`}),`。
Duration 使用 `,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`DurationFormat`}),`。如果格式化器不可用，`,n.jsx(r.code,{children:`toLocaleString()`}),` 会返回 ISO 表示形式。`]}),`
`,n.jsxs(r.p,{children:[`请在全局安装 Temporal 之后再创建格式化器。如需在 FormatJS 格式化器中使用隔离命名空间，请在所使用的 FormatJS 类上通过
`,n.jsx(r.code,{children:`DateTimeFormat.__addTemporalNamespace(Temporal)`}),` 或
`,n.jsx(r.code,{children:`DurationFormat.__addTemporalNamespace(Temporal)`}),` 注册该命名空间。`]}),`
`,n.jsxs(r.h2,{id:`hermes-与-rust`,children:[`Hermes 与 Rust`,n.jsx(r.a,{className:`header-link`,href:`#hermes-与-rust`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`在 Hermes 上可以使用 TypeScript 实现，或者使用
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`原生 Hermes SDK`}),` 重新构建应用，以获得由 Rust 驱动的 Temporal。对于原生 Rust 应用，请参阅 `,n.jsx(r.a,{href:`/docs/rust/temporal`,children:`Rust 版 Temporal`}),`。`]}),`
`,n.jsxs(r.h2,{id:`一致性与验证`,children:[`一致性与验证`,n.jsx(r.a,{className:`header-link`,href:`#一致性与验证`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Test262 覆盖了 Node.js 和 Hermes 上的 JavaScript 行为。独立的 ICU
测试夹具覆盖了日历运算、偏移量、时区转换、舍入以及格式化。日历测试夹具会验证特定权威数据源的适用范围。
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/015-temporal.md`,children:`实现指南`}),`
提供了测试配置、已记录的数据版本排除项以及数据提供方限制的链接。`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};