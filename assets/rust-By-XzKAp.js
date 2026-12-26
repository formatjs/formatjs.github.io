import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`FormatJS proporciona crates de Rust para el formato de mensajes, la negociación de la configuración regional,
la extracción de mensajes, el lint, los analizadores de ICU, el análisis de la sintaxis de Java Formatter y las operaciones de fecha/hora de Temporal.`}),`
`,n.jsxs(r.h2,{id:`elige-un-crate`,children:[`Elige un crate`,n.jsx(r.a,{className:`header-link`,href:`#elige-un-crate`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Crate`}),n.jsx(r.th,{children:`Úsalo para`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`/docs/rust/temporal`,children:n.jsx(r.code,{children:`formatjs_temporal`})})}),n.jsxs(r.td,{children:[`Valores de Temporal tipados, aritmética de calendario y zonas horarias de IANA con un núcleo `,n.jsx(r.code,{children:`no_std`}),` sin asignaciones de memoria`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_intl`,children:n.jsx(r.code,{children:`formatjs_intl`})})}),n.jsx(r.td,{children:`Descriptores a nivel de aplicación, catálogos de traducción, negociación de la configuración regional y caché de mensajes compartida`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})})}),n.jsx(r.td,{children:`Formato de bajo nivel con ICU MessageFormat y una configuración regional proporcionada en cada llamada`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_intl_macros`,children:n.jsx(r.code,{children:`formatjs_intl_macros`})})}),n.jsxs(r.td,{children:[`Macro procedural que usa `,n.jsx(r.code,{children:`formatjs_intl::message_descriptor!`}),`; normalmente, las aplicaciones dependen de `,n.jsx(r.code,{children:`formatjs_intl`}),` en su lugar`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat_parser`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat_parser`})})}),n.jsx(r.td,{children:`Análisis de ICU MessageFormat en un AST fuertemente tipado`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_skeleton_parser`,children:n.jsx(r.code,{children:`formatjs_icu_skeleton_parser`})})}),n.jsx(r.td,{children:`Análisis de esqueletos ICU de números y de fecha/hora`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`/docs/rust/linter`,children:n.jsx(r.code,{children:`formatjs_linter`})})}),n.jsx(r.td,{children:`Linter nativo en Rust basado en OXC con las 26 reglas de FormatJS y corrección automática`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_cli`,children:n.jsx(r.code,{children:`formatjs_cli`})})}),n.jsxs(r.td,{children:[`Extracción, compilación, verificación y lint de mensajes desde el comando `,n.jsx(r.code,{children:`formatjs`})]})]})]})]}),`
`,n.jsxs(r.p,{children:[`Usa `,n.jsx(r.a,{href:`/docs/rust/intl`,children:n.jsx(r.code,{children:`formatjs_intl`})}),` para un backend de Rust con catálogos de
traducción. Usa
`,n.jsx(r.a,{href:`/docs/rust/icu-messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})}),` cuando la selección de
mensajes, la negociación de la configuración regional y la carga de catálogos ya se hagan en otro lugar.`]}),`
`,n.jsxs(r.p,{children:[`Para la sintaxis printf de estilo Android, usa
`,n.jsx(r.a,{href:`/docs/tooling/rust-java-printf-parser`,children:n.jsx(r.code,{children:`formatjs_java_printf_parser`})}),`. Analiza la
sintaxis de Java Formatter sin depender de ICU ni dar formato a valores en tiempo de ejecución.
Para los formatos de Foundation de iOS/macOS, usa
`,n.jsx(r.a,{href:`/docs/tooling/rust-apple-printf-parser`,children:n.jsx(r.code,{children:`formatjs_apple_printf_parser`})}),`, que incluye
marcadores de posición de objeto, modificadores de longitud y argumentos dinámicos de ancho/precisión.`]}),`
`,n.jsxs(r.h2,{id:`capas-del-entorno-de-ejecución`,children:[`Capas del entorno de ejecución`,n.jsx(r.a,{className:`header-link`,href:`#capas-del-entorno-de-ejecución`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-text`,children:n.jsxs(r.code,{className:`language-text code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_intl
`}),n.jsx(r.span,{className:`code-line`,children:`├── message_descriptor! and stable message IDs
`}),n.jsx(r.span,{className:`code-line`,children:`├── MessageCatalog and ICU4X locale negotiation
`}),n.jsx(r.span,{className:`code-line`,children:`├── IntlCache shared across requests
`}),n.jsx(r.span,{className:`code-line`,children:`└── formatjs_icu_messageformat
`}),n.jsx(r.span,{className:`code-line`,children:`    ├── ICU MessageFormat parser
`}),n.jsx(r.span,{className:`code-line`,children:`    ├── ICU skeleton parser
`}),n.jsx(r.span,{className:`code-line`,children:`    └── ICU4X number, date/time, and plural formatting
`})]})}),`
`,n.jsxs(r.h2,{id:`flujo-de-trabajo-de-mensajes-en-rust`,children:[`Flujo de trabajo de mensajes en Rust`,n.jsx(r.a,{className:`header-link`,href:`#flujo-de-trabajo-de-mensajes-en-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Declara los mensajes cerca del punto donde se usan:`}),`
`,n.jsx(r.pre,{className:`language-rust`,children:n.jsxs(r.code,{className:`language-rust code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`use`}),` `,n.jsxs(r.span,{className:`token namespace`,children:[`formatjs_intl`,n.jsx(r.span,{className:`token punctuation`,children:`::`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` message_descriptor`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token macro property`,children:`message_descriptor!`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    default_message`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Hello, {name}!"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    description`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Greeting shown after sign-in"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`Extrae los descriptores con la CLI nativa:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`cargo`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` formatjs_cli
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.rs"`}),` --out-file messages.json
`]})]})}),`
`,n.jsxs(r.p,{children:[`Cuando se omite `,n.jsx(r.code,{children:`id`}),`, la macro y el extractor generan el mismo ID con
`,n.jsx(r.code,{children:`[sha512:contenthash:base64:10]`}),`. Añade `,n.jsx(r.code,{children:`id: "greeting"`}),` si tu aplicación
usa ID semánticos.`]}),`
`,n.jsxs(r.h2,{id:`documentación-de-la-api`,children:[`Documentación de la API`,n.jsx(r.a,{className:`header-link`,href:`#documentación-de-la-api`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_temporal`,children:n.jsx(r.code,{children:`formatjs_temporal`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_intl`,children:n.jsx(r.code,{children:`formatjs_intl`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_messageformat_parser`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat_parser`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_skeleton_parser`,children:n.jsx(r.code,{children:`formatjs_icu_skeleton_parser`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_linter`,children:n.jsx(r.code,{children:`formatjs_linter`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_cli`,children:n.jsx(r.code,{children:`formatjs_cli`})})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};