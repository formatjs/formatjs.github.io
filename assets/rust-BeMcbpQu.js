import{n as e,t}from"./index-BoEWNEmj.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`توفر FormatJS حزم Rust (crates) لتنسيق الرسائل، وتفاوض اللغات المحلية،
واستخراج الرسائل، والفحص (Linting)، ومحلّلات ICU، وتحليل Java Formatter، وعمليات التاريخ والوقت في Temporal.`}),`
`,n.jsxs(r.h2,{id:`اختر-حزمة-crate`,children:[`اختر حزمة (Crate)`,n.jsx(r.a,{className:`header-link`,href:`#اختر-حزمة-crate`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`الحزمة (Crate)`}),n.jsx(r.th,{children:`الاستخدام`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`/docs/rust/temporal`,children:n.jsx(r.code,{children:`formatjs_temporal`})})}),n.jsxs(r.td,{children:[`قيم Temporal ذات أنواع محدّدة، والحسابات التقويمية، والمناطق الزمنية IANA مع نواة `,n.jsx(r.code,{children:`no_std`}),` خالية من التخصيص`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_intl`,children:n.jsx(r.code,{children:`formatjs_intl`})})}),n.jsx(r.td,{children:`واصفات الرسائل على مستوى التطبيق، وفهارس الترجمة، وتفاوض اللغات المحلية، والتخزين المؤقت المشترك للرسائل`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})})}),n.jsx(r.td,{children:`تنسيق ICU MessageFormat منخفض المستوى مع تمرير اللغة المحلية عند كل استدعاء`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_intl_macros`,children:n.jsx(r.code,{children:`formatjs_intl_macros`})})}),n.jsxs(r.td,{children:[`ماكرو إجرائي يُستخدم بواسطة `,n.jsx(r.code,{children:`formatjs_intl::message_descriptor!`}),`؛ تعتمد التطبيقات عادةً على `,n.jsx(r.code,{children:`formatjs_intl`}),` بدلاً منه`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat_parser`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat_parser`})})}),n.jsx(r.td,{children:`تحليل ICU MessageFormat إلى شجرة AST صارمة الأنواع`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_skeleton_parser`,children:n.jsx(r.code,{children:`formatjs_icu_skeleton_parser`})})}),n.jsx(r.td,{children:`تحليل هياكل الأرقام والتاريخ/الوقت في ICU`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`/docs/rust/linter`,children:n.jsx(r.code,{children:`formatjs_linter`})})}),n.jsx(r.td,{children:`أداة فحص Rust أصلية مبنية على OXC تتضمن جميع قواعد FormatJS الـ 26 مع الإصلاح التلقائي`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_cli`,children:n.jsx(r.code,{children:`formatjs_cli`})})}),n.jsxs(r.td,{children:[`استخراج الرسائل وتصريفها والتحقق منها وفحصها عبر الأمر `,n.jsx(r.code,{children:`formatjs`})]})]})]})]}),`
`,n.jsxs(r.p,{children:[`استخدم `,n.jsx(r.a,{href:`/docs/rust/intl`,children:n.jsx(r.code,{children:`formatjs_intl`})}),` لخادم خلفي بلغة Rust يعتمد على فهارس
الترجمة. واستخدم
`,n.jsx(r.a,{href:`/docs/rust/icu-messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})}),` عندما يكون اختيار
الرسائل وتفاوض اللغات المحلية وتحميل الفهارس يتم بالفعل في مكان آخر.`]}),`
`,n.jsxs(r.p,{children:[`لصيغة printf الخاصة بنظام Android، استخدم
`,n.jsx(r.a,{href:`/docs/tooling/rust-java-printf-parser`,children:n.jsx(r.code,{children:`formatjs_java_printf_parser`})}),`. فهو يحلّل
صيغة Java Formatter دون الاعتماد على ICU أو تنسيق قيم وقت التشغيل.
ولصيغ Foundation على iOS/macOS، استخدم
`,n.jsx(r.a,{href:`/docs/tooling/rust-apple-printf-parser`,children:n.jsx(r.code,{children:`formatjs_apple_printf_parser`})}),`، بما في ذلك
العناصر النائبة للكائنات ومعدّلات الطول ومعاملات العرض والدقة الديناميكية.`]}),`
`,n.jsxs(r.h2,{id:`طبقات-بيئة-التشغيل`,children:[`طبقات بيئة التشغيل`,n.jsx(r.a,{className:`header-link`,href:`#طبقات-بيئة-التشغيل`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-text`,children:n.jsxs(r.code,{className:`language-text code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_intl
`}),n.jsx(r.span,{className:`code-line`,children:`├── message_descriptor! and stable message IDs
`}),n.jsx(r.span,{className:`code-line`,children:`├── MessageCatalog and ICU4X locale negotiation
`}),n.jsx(r.span,{className:`code-line`,children:`├── IntlCache shared across requests
`}),n.jsx(r.span,{className:`code-line`,children:`└── formatjs_icu_messageformat
`}),n.jsx(r.span,{className:`code-line`,children:`    ├── ICU MessageFormat parser
`}),n.jsx(r.span,{className:`code-line`,children:`    ├── ICU skeleton parser
`}),n.jsx(r.span,{className:`code-line`,children:`    └── ICU4X number, date/time, and plural formatting
`})]})}),`
`,n.jsxs(r.h2,{id:`سير-عمل-الرسائل-في-rust`,children:[`سير عمل الرسائل في Rust`,n.jsx(r.a,{className:`header-link`,href:`#سير-عمل-الرسائل-في-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`صرّح عن الرسائل بجوار موضع استخدامها:`}),`
`,n.jsx(r.pre,{className:`language-rust`,children:n.jsxs(r.code,{className:`language-rust code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`use`}),` `,n.jsxs(r.span,{className:`token namespace`,children:[`formatjs_intl`,n.jsx(r.span,{className:`token punctuation`,children:`::`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` message_descriptor`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token macro property`,children:`message_descriptor!`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    default_message`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Hello, {name}!"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    description`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Greeting shown after sign-in"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`استخرج الواصفات باستخدام أداة CLI الأصلية:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`cargo`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` formatjs_cli
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.rs"`}),` --out-file messages.json
`]})]})}),`
`,n.jsxs(r.p,{children:[`عند حذف `,n.jsx(r.code,{children:`id`}),`، يولّد كل من الماكرو وأداة الاستخراج المعرّف نفسه باستخدام
`,n.jsx(r.code,{children:`[sha512:contenthash:base64:10]`}),`. أضف `,n.jsx(r.code,{children:`id: "greeting"`}),` عندما يستخدم تطبيقك
معرّفات دلالية.`]}),`
`,n.jsxs(r.h2,{id:`توثيق-واجهة-البرمجة-api`,children:[`توثيق واجهة البرمجة (API)`,n.jsx(r.a,{className:`header-link`,href:`#توثيق-واجهة-البرمجة-api`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_temporal`,children:n.jsx(r.code,{children:`formatjs_temporal`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_intl`,children:n.jsx(r.code,{children:`formatjs_intl`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_messageformat_parser`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat_parser`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_skeleton_parser`,children:n.jsx(r.code,{children:`formatjs_icu_skeleton_parser`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_linter`,children:n.jsx(r.code,{children:`formatjs_linter`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_cli`,children:n.jsx(r.code,{children:`formatjs_cli`})})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};