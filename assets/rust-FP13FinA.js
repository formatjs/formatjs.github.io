import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`FormatJS fournit des crates Rust pour le formatage de messages, la négociation de locale,
l'extraction de messages, le linting, les analyseurs ICU, l'analyse de Java Formatter et les opérations Temporal sur les dates et heures.`}),`
`,n.jsxs(r.h2,{id:`choisir-une-crate`,children:[`Choisir une crate`,n.jsx(r.a,{className:`header-link`,href:`#choisir-une-crate`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Crate`}),n.jsx(r.th,{children:`Utilisation`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`/docs/rust/temporal`,children:n.jsx(r.code,{children:`formatjs_temporal`})})}),n.jsxs(r.td,{children:[`Valeurs Temporal typées, arithmétique calendaire et fuseaux horaires IANA avec un noyau `,n.jsx(r.code,{children:`no_std`}),` sans allocation`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_intl`,children:n.jsx(r.code,{children:`formatjs_intl`})})}),n.jsx(r.td,{children:`Descripteurs au niveau applicatif, catalogues de traduction, négociation de locale et mise en cache partagée des messages`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})})}),n.jsx(r.td,{children:`Formatage ICU MessageFormat de bas niveau avec une locale fournie à chaque appel`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_intl_macros`,children:n.jsx(r.code,{children:`formatjs_intl_macros`})})}),n.jsxs(r.td,{children:[`Macro procédurale utilisée par `,n.jsx(r.code,{children:`formatjs_intl::message_descriptor!`}),` ; les applications dépendent normalement plutôt de `,n.jsx(r.code,{children:`formatjs_intl`})]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat_parser`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat_parser`})})}),n.jsx(r.td,{children:`Analyse d'ICU MessageFormat vers un AST fortement typé`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_skeleton_parser`,children:n.jsx(r.code,{children:`formatjs_icu_skeleton_parser`})})}),n.jsx(r.td,{children:`Analyse de squelettes ICU de nombres et de dates/heures`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`/docs/rust/linter`,children:n.jsx(r.code,{children:`formatjs_linter`})})}),n.jsx(r.td,{children:`Linter Rust natif basé sur OXC avec l'ensemble des 26 règles FormatJS et correction automatique`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_cli`,children:n.jsx(r.code,{children:`formatjs_cli`})})}),n.jsxs(r.td,{children:[`Extraction, compilation, vérification et linting des messages depuis la commande `,n.jsx(r.code,{children:`formatjs`})]})]})]})]}),`
`,n.jsxs(r.p,{children:[`Utilisez `,n.jsx(r.a,{href:`/docs/rust/intl`,children:n.jsx(r.code,{children:`formatjs_intl`})}),` pour un backend Rust utilisant des catalogues
de traduction. Utilisez
`,n.jsx(r.a,{href:`/docs/rust/icu-messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})}),` lorsque la sélection des messages,
la négociation de locale et le chargement des catalogues s'effectuent déjà ailleurs.`]}),`
`,n.jsxs(r.p,{children:[`Pour la syntaxe printf de style Android, utilisez
`,n.jsx(r.a,{href:`/docs/tooling/rust-java-printf-parser`,children:n.jsx(r.code,{children:`formatjs_java_printf_parser`})}),`. Elle analyse
la syntaxe Java Formatter sans dépendre d'ICU ni formater de valeurs à l'exécution.
Pour les formats Foundation iOS/macOS, utilisez
`,n.jsx(r.a,{href:`/docs/tooling/rust-apple-printf-parser`,children:n.jsx(r.code,{children:`formatjs_apple_printf_parser`})}),`, prenant en charge
les espaces réservés d'objets, les modificateurs de longueur et les arguments dynamiques de largeur/précision.`]}),`
`,n.jsxs(r.h2,{id:`couches-dexécution`,children:[`Couches d'exécution`,n.jsx(r.a,{className:`header-link`,href:`#couches-dexécution`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-text`,children:n.jsxs(r.code,{className:`language-text code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_intl
`}),n.jsx(r.span,{className:`code-line`,children:`├── message_descriptor! and stable message IDs
`}),n.jsx(r.span,{className:`code-line`,children:`├── MessageCatalog and ICU4X locale negotiation
`}),n.jsx(r.span,{className:`code-line`,children:`├── IntlCache shared across requests
`}),n.jsx(r.span,{className:`code-line`,children:`└── formatjs_icu_messageformat
`}),n.jsx(r.span,{className:`code-line`,children:`    ├── ICU MessageFormat parser
`}),n.jsx(r.span,{className:`code-line`,children:`    ├── ICU skeleton parser
`}),n.jsx(r.span,{className:`code-line`,children:`    └── ICU4X number, date/time, and plural formatting
`})]})}),`
`,n.jsxs(r.h2,{id:`workflow-des-messages-en-rust`,children:[`Workflow des messages en Rust`,n.jsx(r.a,{className:`header-link`,href:`#workflow-des-messages-en-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Déclarez les messages à proximité de leur utilisation :`}),`
`,n.jsx(r.pre,{className:`language-rust`,children:n.jsxs(r.code,{className:`language-rust code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`use`}),` `,n.jsxs(r.span,{className:`token namespace`,children:[`formatjs_intl`,n.jsx(r.span,{className:`token punctuation`,children:`::`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` message_descriptor`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token macro property`,children:`message_descriptor!`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    default_message`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Hello, {name}!"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    description`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Greeting shown after sign-in"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`Extrayez les descripteurs avec la CLI native :`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`cargo`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` formatjs_cli
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.rs"`}),` --out-file messages.json
`]})]})}),`
`,n.jsxs(r.p,{children:[`Lorsque `,n.jsx(r.code,{children:`id`}),` est omis, la macro et l'extracteur génèrent le même identifiant avec
`,n.jsx(r.code,{children:`[sha512:contenthash:base64:10]`}),`. Ajoutez `,n.jsx(r.code,{children:`id: "greeting"`}),` lorsque votre application
utilise des identifiants sémantiques.`]}),`
`,n.jsxs(r.h2,{id:`documentation-de-lapi`,children:[`Documentation de l'API`,n.jsx(r.a,{className:`header-link`,href:`#documentation-de-lapi`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_temporal`,children:n.jsx(r.code,{children:`formatjs_temporal`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_intl`,children:n.jsx(r.code,{children:`formatjs_intl`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_messageformat_parser`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat_parser`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_skeleton_parser`,children:n.jsx(r.code,{children:`formatjs_icu_skeleton_parser`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_linter`,children:n.jsx(r.code,{children:`formatjs_linter`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_cli`,children:n.jsx(r.code,{children:`formatjs_cli`})})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};