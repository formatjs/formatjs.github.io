import{n as e,t}from"./index-DAb6PZKk.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return n.jsxs(n.Fragment,{children:[n.jsxs(r.h1,{id:`temporal`,children:[`Temporal`,n.jsx(r.a,{className:`header-link`,href:`#temporal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`@formatjs/temporal`}),` fornece os oito tipos de valor do Temporal, `,n.jsx(r.code,{children:`Now`}),` e 16
calendários em JavaScript.`]}),`
`,n.jsxs(r.h2,{id:`instalação`,children:[`Instalação`,n.jsx(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` `,n.jsx(r.span,{className:`token function`,children:`install`}),` @formatjs/temporal
`]})})}),`
`,n.jsxs(r.p,{children:[`Para aplicações React Native no Hermes (0.76+ com Nova Arquitetura), use em vez disso o wrapper nativo
baseado em Rust `,n.jsx(r.code,{children:`@formatjs/react-native-hermes-temporal`}),`; consulte o
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`guia do Hermes Intl e Temporal`}),`.`]}),`
`,n.jsx(r.p,{children:`Importe o namespace sem alterar globais:`}),`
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
`,n.jsx(r.p,{children:`Um dia de calendário pode diferir de 24 horas quando o deslocamento de fuso horário muda.`}),`
`,n.jsxs(r.h2,{id:`escolha-um-ponto-de-entrada`,children:[`Escolha um ponto de entrada`,n.jsx(r.a,{className:`header-link`,href:`#escolha-um-ponto-de-entrada`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Entrada`}),n.jsx(r.th,{children:`Use para`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal`})}),n.jsx(r.td,{children:`Namespace isolado usando dados Intl já instalados`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/polyfill.js`})}),n.jsx(r.td,{children:`Instalação global quando a API Temporal do ambiente está ausente ou incompleta`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/polyfill-force.js`})}),n.jsx(r.td,{children:`Instalação global incondicional`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:n.jsx(r.code,{children:`@formatjs/temporal/standalone.js`})}),n.jsx(r.td,{children:`Namespace isolado com dados de calendário e fuso horário empacotados`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Os pontos de entrada de instalação também fornecem `,n.jsx(r.code,{children:`Date.prototype.toTemporalInstant`}),`.`]}),`
`,n.jsxs(r.h2,{id:`calendários-e-dados-de-fuso-horário`,children:[`Calendários e dados de fuso horário`,n.jsx(r.a,{className:`header-link`,href:`#calendários-e-dados-de-fuso-horário`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Carregue quaisquer polyfills Intl e seus dados `,n.jsx(r.strong,{children:`antes de importar o Temporal`}),`. O
ponto de entrada padrão captura o DateTimeFormat instalado para fusos horários nomeados e
dados Umm al-Qura. UTC e deslocamentos numéricos funcionam sem Intl.`]}),`
`,n.jsx(r.p,{children:`O Intl nativo fornece os deslocamentos, de modo que o ponto de entrada padrão faz amostragens para encontrar
transições. Alterações muito próximas podem passar despercebidas se os deslocamentos nas duas
extremidades de um intervalo de amostragem forem iguais. Use o modo standalone para histórico IANA empacotado e
regras recorrentes além de 2100. Atualize o pacote quando essas regras mudarem.`}),`
`,n.jsx(r.p,{children:`Os calendários chinês e Dangi usam dados compactos do ICU4X para 1900–2102 e uma aproximação
aritmética fora desse intervalo. O ponto de entrada padrão usa dados Umm al-Qura do ambiente
para AH 1300–1600, com aritmética civil fora desse intervalo.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Temporal.Now`}),` usa o fuso horário do sistema. Sem DateTimeFormat, ele usa
o deslocamento atual de `,n.jsx(r.code,{children:`Date`}),`. Se a busca falhar ou o identificador não puder ser usado,
Now recorre ao UTC. Se o relógio configurado lançar um erro, Now usa a hora do sistema fornecida pelo runtime.
Se você passar explicitamente um fuso horário inválido, ainda ocorrerá um erro.`]}),`
`,n.jsxs(r.p,{children:[`Totais de Duration em unidades de calendário validam ambos os extremos de interpolação. Próximo aos limites
de data, um resultado exato ou um total zerado com fuso horário ainda pode lançar `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.h2,{id:`formatação-por-localidade`,children:[`Formatação por localidade`,n.jsx(r.a,{className:`header-link`,href:`#formatação-por-localidade`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`PlainDate`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`from`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'2026-11-17'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`toLocaleString`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  dateStyle`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// 'November 17, 2026'`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Valores de data e hora usam `,n.jsx(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`DateTimeFormat`}),`.
Duration usa `,n.jsx(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`DurationFormat`}),`. Se o
formatador não estiver disponível, `,n.jsx(r.code,{children:`toLocaleString()`}),` retorna uma representação ISO.`]}),`
`,n.jsxs(r.p,{children:[`Crie formatadores após a instalação global do Temporal. Para usar um namespace
isolado com formatadores do FormatJS, registre-o com
`,n.jsx(r.code,{children:`DateTimeFormat.__addTemporalNamespace(Temporal)`}),` ou
`,n.jsx(r.code,{children:`DurationFormat.__addTemporalNamespace(Temporal)`}),` na classe do FormatJS em uso.`]}),`
`,n.jsxs(r.h2,{id:`hermes-e-rust`,children:[`Hermes e Rust`,n.jsx(r.a,{className:`header-link`,href:`#hermes-e-rust`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Use TypeScript no Hermes ou recompile sua aplicação com o
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`SDK nativo do Hermes`}),` para o Temporal baseado em Rust.
Para aplicações nativas em Rust, consulte `,n.jsx(r.a,{href:`/docs/rust/temporal`,children:`Temporal para Rust`}),`.`]}),`
`,n.jsxs(r.h2,{id:`conformidade-e-verificação`,children:[`Conformidade e verificação`,n.jsx(r.a,{className:`header-link`,href:`#conformidade-e-verificação`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O Test262 cobre o comportamento JavaScript no Node.js e no Hermes. Fixtures ICU
independentes cobrem aritmética de calendário, deslocamentos, transições, arredondamento e
formatação. Fixtures de calendário verificam intervalos específicos de validade dos dados de referência.
O `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/015-temporal.md`,children:`guia de implementação`}),`
traz links para perfis de teste, exclusões documentadas de versões de dados e limites de provedores.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}export{i as default};