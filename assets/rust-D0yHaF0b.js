import{n as e,t}from"./index-CWQP8DLn.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`FormatJS bietet Rust-Crates für Nachrichtenformatierung, Aushandlung des Gebietsschemas,
Nachrichtenextraktion, Linting, ICU-Parser, das Parsen der Java-Formatter-Syntax sowie Datums-
und Uhrzeitoperationen mit Temporal.`}),`
`,n.jsxs(r.h2,{id:`crate-auswählen`,children:[`Crate auswählen`,n.jsx(r.a,{className:`header-link`,href:`#crate-auswählen`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Crate`}),n.jsx(r.th,{children:`Verwendungszweck`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`/docs/rust/temporal`,children:n.jsx(r.code,{children:`formatjs_temporal`})})}),n.jsxs(r.td,{children:[`Typisierte Temporal-Werte, Kalenderberechnungen und IANA-Zeitzonen mit einem `,n.jsx(r.code,{children:`no_std`}),`-Kern ohne dynamische Speicherzuweisung`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_intl`,children:n.jsx(r.code,{children:`formatjs_intl`})})}),n.jsx(r.td,{children:`Deskriptoren auf Anwendungsebene, Übersetzungskataloge, Aushandlung des Gebietsschemas und gemeinsamer Nachrichtencache`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})})}),n.jsx(r.td,{children:`Grundlegende Formatierung mit ICU MessageFormat und einem pro Aufruf angegebenen Gebietsschema`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_intl_macros`,children:n.jsx(r.code,{children:`formatjs_intl_macros`})})}),n.jsxs(r.td,{children:[`Prozedurales Makro für `,n.jsx(r.code,{children:`formatjs_intl::message_descriptor!`}),`. Anwendungen verwenden in der Regel stattdessen `,n.jsx(r.code,{children:`formatjs_intl`}),` als Abhängigkeit.`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat_parser`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat_parser`})})}),n.jsx(r.td,{children:`Parsen von ICU MessageFormat zu einem stark typisierten AST`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_skeleton_parser`,children:n.jsx(r.code,{children:`formatjs_icu_skeleton_parser`})})}),n.jsx(r.td,{children:`Parsen von ICU-Zahlen-, Datums- und Zeitskeletten`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`/docs/rust/linter`,children:n.jsx(r.code,{children:`formatjs_linter`})})}),n.jsx(r.td,{children:`Nativer Rust-Linter auf OXC-Basis mit allen 26 FormatJS-Regeln und Autofix`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_cli`,children:n.jsx(r.code,{children:`formatjs_cli`})})}),n.jsxs(r.td,{children:[`Extraktion, Kompilierung, Überprüfung und Linting von Nachrichten mit dem Befehl `,n.jsx(r.code,{children:`formatjs`})]})]})]})]}),`
`,n.jsxs(r.p,{children:[`Verwenden Sie `,n.jsx(r.a,{href:`/docs/rust/intl`,children:n.jsx(r.code,{children:`formatjs_intl`})}),` für ein Rust-Backend mit Übersetzungskatalogen.
Verwenden Sie `,n.jsx(r.a,{href:`/docs/rust/icu-messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})}),`, wenn die
Nachrichtenauswahl, die Aushandlung des Gebietsschemas und das Laden der Kataloge bereits an
anderer Stelle erfolgen.`]}),`
`,n.jsxs(r.p,{children:[`Verwenden Sie für die printf-Syntax von Android
`,n.jsx(r.a,{href:`/docs/tooling/rust-java-printf-parser`,children:n.jsx(r.code,{children:`formatjs_java_printf_parser`})}),`. Dieses Crate parst die
Syntax von Java Formatter ohne Abhängigkeit von ICU und ohne Laufzeitwerte zu formatieren. Für
Foundation-Formate unter iOS und macOS verwenden Sie
`,n.jsx(r.a,{href:`/docs/tooling/rust-apple-printf-parser`,children:n.jsx(r.code,{children:`formatjs_apple_printf_parser`})}),`. Es unterstützt auch
Objektplatzhalter, Längenmodifikatoren und Argumente für dynamische Breite und Genauigkeit.`]}),`
`,n.jsxs(r.h2,{id:`schichten-der-laufzeitumgebung`,children:[`Schichten der Laufzeitumgebung`,n.jsx(r.a,{className:`header-link`,href:`#schichten-der-laufzeitumgebung`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-text`,children:n.jsxs(r.code,{className:`language-text code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_intl
`}),n.jsx(r.span,{className:`code-line`,children:`├── message_descriptor! and stable message IDs
`}),n.jsx(r.span,{className:`code-line`,children:`├── MessageCatalog and ICU4X locale negotiation
`}),n.jsx(r.span,{className:`code-line`,children:`├── IntlCache shared across requests
`}),n.jsx(r.span,{className:`code-line`,children:`└── formatjs_icu_messageformat
`}),n.jsx(r.span,{className:`code-line`,children:`    ├── ICU MessageFormat parser
`}),n.jsx(r.span,{className:`code-line`,children:`    ├── ICU skeleton parser
`}),n.jsx(r.span,{className:`code-line`,children:`    └── ICU4X number, date/time, and plural formatting
`})]})}),`
`,n.jsxs(r.h2,{id:`nachrichten-workflow-in-rust`,children:[`Nachrichten-Workflow in Rust`,n.jsx(r.a,{className:`header-link`,href:`#nachrichten-workflow-in-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Deklarieren Sie Nachrichten dort, wo Sie sie verwenden:`}),`
`,n.jsx(r.pre,{className:`language-rust`,children:n.jsxs(r.code,{className:`language-rust code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`use`}),` `,n.jsxs(r.span,{className:`token namespace`,children:[`formatjs_intl`,n.jsx(r.span,{className:`token punctuation`,children:`::`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` message_descriptor`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token macro property`,children:`message_descriptor!`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    default_message`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Hello, {name}!"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    description`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Greeting shown after sign-in"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`Extrahieren Sie die Deskriptoren mit der nativen CLI:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`cargo`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` formatjs_cli
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.rs"`}),` --out-file messages.json
`]})]})}),`
`,n.jsxs(r.p,{children:[`Wenn Sie `,n.jsx(r.code,{children:`id`}),` weglassen, generieren das Makro und das Extraktionstool mit
`,n.jsx(r.code,{children:`[sha512:contenthash:base64:10]`}),` dieselbe ID. Fügen Sie `,n.jsx(r.code,{children:`id: "greeting"`}),` hinzu, wenn Ihre
Anwendung semantische IDs verwendet.`]}),`
`,n.jsxs(r.h2,{id:`api-dokumentation`,children:[`API-Dokumentation`,n.jsx(r.a,{className:`header-link`,href:`#api-dokumentation`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_temporal`,children:n.jsx(r.code,{children:`formatjs_temporal`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_intl`,children:n.jsx(r.code,{children:`formatjs_intl`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_messageformat_parser`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat_parser`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_skeleton_parser`,children:n.jsx(r.code,{children:`formatjs_icu_skeleton_parser`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_linter`,children:n.jsx(r.code,{children:`formatjs_linter`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_cli`,children:n.jsx(r.code,{children:`formatjs_cli`})})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};