import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`O FormatJS oferece crates Rust para formatação de mensagens, negociação de localidade,
extração de mensagens, lint, parsers ICU, análise da sintaxe do Java Formatter e
operações de data e hora com Temporal.`}),`
`,n.jsxs(r.h2,{id:`escolha-de-um-crate`,children:[`Escolha de um crate`,n.jsx(r.a,{className:`header-link`,href:`#escolha-de-um-crate`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Crate`}),n.jsx(r.th,{children:`Finalidade`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`/docs/rust/temporal`,children:n.jsx(r.code,{children:`formatjs_temporal`})})}),n.jsxs(r.td,{children:[`Valores tipados de Temporal, aritmética de calendários e fusos horários da IANA com um núcleo `,n.jsx(r.code,{children:`no_std`}),` sem alocações`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_intl`,children:n.jsx(r.code,{children:`formatjs_intl`})})}),n.jsx(r.td,{children:`Descritores no nível da aplicação, catálogos de tradução, negociação de localidade e cache compartilhado de mensagens`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})})}),n.jsx(r.td,{children:`Formatação de baixo nível com ICU MessageFormat e uma localidade fornecida a cada chamada`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_intl_macros`,children:n.jsx(r.code,{children:`formatjs_intl_macros`})})}),n.jsxs(r.td,{children:[`Macro procedural usada por `,n.jsx(r.code,{children:`formatjs_intl::message_descriptor!`}),`. Em geral, as aplicações dependem de `,n.jsx(r.code,{children:`formatjs_intl`}),` em vez desse crate`]})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_messageformat_parser`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat_parser`})})}),n.jsx(r.td,{children:`Análise de ICU MessageFormat para gerar uma AST fortemente tipada`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_icu_skeleton_parser`,children:n.jsx(r.code,{children:`formatjs_icu_skeleton_parser`})})}),n.jsx(r.td,{children:`Análise de esqueletos de número e data/hora do ICU`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`/docs/rust/linter`,children:n.jsx(r.code,{children:`formatjs_linter`})})}),n.jsx(r.td,{children:`Linter nativo em Rust baseado em OXC com todas as 26 regras do FormatJS e correção automática`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.a,{href:`https://crates.io/crates/formatjs_cli`,children:n.jsx(r.code,{children:`formatjs_cli`})})}),n.jsxs(r.td,{children:[`Extração, compilação, verificação e lint de mensagens pelo comando `,n.jsx(r.code,{children:`formatjs`})]})]})]})]}),`
`,n.jsxs(r.p,{children:[`Use `,n.jsx(r.a,{href:`/docs/rust/intl`,children:n.jsx(r.code,{children:`formatjs_intl`})}),` em um backend Rust com catálogos de tradução. Use
`,n.jsx(r.a,{href:`/docs/rust/icu-messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})}),` quando a seleção de
mensagens, a negociação de localidade e o carregamento de catálogos já ocorrerem em
outro lugar.`]}),`
`,n.jsxs(r.p,{children:[`Para a sintaxe printf no estilo do Android, use
`,n.jsx(r.a,{href:`/docs/tooling/rust-java-printf-parser`,children:n.jsx(r.code,{children:`formatjs_java_printf_parser`})}),`. Ele analisa a
sintaxe do Java Formatter sem depender do ICU nem formatar valores em tempo de execução.
Para os formatos do Foundation de iOS/macOS, use
`,n.jsx(r.a,{href:`/docs/tooling/rust-apple-printf-parser`,children:n.jsx(r.code,{children:`formatjs_apple_printf_parser`})}),`, que inclui
marcadores de objetos, modificadores de comprimento e argumentos dinâmicos de largura e
precisão.`]}),`
`,n.jsxs(r.h2,{id:`camadas-do-ambiente-de-execução`,children:[`Camadas do ambiente de execução`,n.jsx(r.a,{className:`header-link`,href:`#camadas-do-ambiente-de-execução`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-text`,children:n.jsxs(r.code,{className:`language-text code-highlight`,children:[n.jsx(r.span,{className:`code-line`,children:`formatjs_intl
`}),n.jsx(r.span,{className:`code-line`,children:`├── message_descriptor! and stable message IDs
`}),n.jsx(r.span,{className:`code-line`,children:`├── MessageCatalog and ICU4X locale negotiation
`}),n.jsx(r.span,{className:`code-line`,children:`├── IntlCache shared across requests
`}),n.jsx(r.span,{className:`code-line`,children:`└── formatjs_icu_messageformat
`}),n.jsx(r.span,{className:`code-line`,children:`    ├── ICU MessageFormat parser
`}),n.jsx(r.span,{className:`code-line`,children:`    ├── ICU skeleton parser
`}),n.jsx(r.span,{className:`code-line`,children:`    └── ICU4X number, date/time, and plural formatting
`})]})}),`
`,n.jsxs(r.h2,{id:`fluxo-de-trabalho-de-mensagens-em-rust`,children:[`Fluxo de trabalho de mensagens em Rust`,n.jsx(r.a,{className:`header-link`,href:`#fluxo-de-trabalho-de-mensagens-em-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Declare as mensagens perto de onde são usadas:`}),`
`,n.jsx(r.pre,{className:`language-rust`,children:n.jsxs(r.code,{className:`language-rust code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`use`}),` `,n.jsxs(r.span,{className:`token namespace`,children:[`formatjs_intl`,n.jsx(r.span,{className:`token punctuation`,children:`::`})]}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` message_descriptor`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` `,n.jsx(r.span,{className:`token constant`,children:`GREETING`}),n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token class-name`,children:`MessageDescriptor`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token macro property`,children:`message_descriptor!`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    default_message`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Hello, {name}!"`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    description`,n.jsx(r.span,{className:`token punctuation`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`"Greeting shown after sign-in"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`;`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`Extraia os descritores com a CLI nativa:`}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsxs(r.code,{className:`language-sh code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`cargo`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` formatjs_cli
`]}),n.jsxs(r.span,{className:`code-line`,children:[`formatjs extract `,n.jsx(r.span,{className:`token string`,children:`"src/**/*.rs"`}),` --out-file messages.json
`]})]})}),`
`,n.jsxs(r.p,{children:[`Quando `,n.jsx(r.code,{children:`id`}),` é omitido, a macro e o extrator geram o mesmo ID com
`,n.jsx(r.code,{children:`[sha512:contenthash:base64:10]`}),`. Adicione `,n.jsx(r.code,{children:`id: "greeting"`}),` se a aplicação usar IDs
semânticos.`]}),`
`,n.jsxs(r.h2,{id:`documentação-da-api`,children:[`Documentação da API`,n.jsx(r.a,{className:`header-link`,href:`#documentação-da-api`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_temporal`,children:n.jsx(r.code,{children:`formatjs_temporal`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_intl`,children:n.jsx(r.code,{children:`formatjs_intl`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_messageformat`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_messageformat_parser`,children:n.jsx(r.code,{children:`formatjs_icu_messageformat_parser`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_icu_skeleton_parser`,children:n.jsx(r.code,{children:`formatjs_icu_skeleton_parser`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_linter`,children:n.jsx(r.code,{children:`formatjs_linter`})})}),`
`,n.jsx(r.li,{children:n.jsx(r.a,{href:`https://docs.rs/formatjs_cli`,children:n.jsx(r.code,{children:`formatjs_cli`})})}),`
`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};