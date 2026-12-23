import{n as e,t}from"./index-ZWxNOULB.js";var n=e();function r(e){let r={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...t(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:`temporal`,children:[`Temporal`,(0,n.jsx)(r.a,{className:`header-link`,href:`#temporal`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`@formatjs/temporal`}),` fornece os oito tipos de valor do Temporal, `,(0,n.jsx)(r.code,{children:`Now`}),` e 16
calendários em JavaScript.`]}),`
`,(0,n.jsxs)(r.h2,{id:`instalação`,children:[`Instalação`,(0,n.jsx)(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`install`}),` @formatjs/temporal
`]})})}),`
`,(0,n.jsxs)(r.p,{children:[`Para aplicações React Native no Hermes (0.76+ com Nova Arquitetura), use em vez disso o wrapper nativo
baseado em Rust `,(0,n.jsx)(r.code,{children:`@formatjs/react-native-hermes-temporal`}),`; consulte o
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`guia do Hermes Intl e Temporal`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Importe o namespace sem alterar globais:`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/temporal'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` meeting `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`ZonedDateTime`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`from`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token string`,children:`'2020-03-07T12:00-05:00[America/New_York]'`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`meeting`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`add`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`days`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`toString`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// '2020-03-08T12:00:00-04:00[America/New_York]'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`meeting`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`add`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`hours`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`24`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`toString`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// '2020-03-08T13:00:00-04:00[America/New_York]'`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`Um dia de calendário pode diferir de 24 horas quando o deslocamento de fuso horário muda.`}),`
`,(0,n.jsxs)(r.h2,{id:`escolha-um-ponto-de-entrada`,children:[`Escolha um ponto de entrada`,(0,n.jsx)(r.a,{className:`header-link`,href:`#escolha-um-ponto-de-entrada`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Entrada`}),(0,n.jsx)(r.th,{children:`Use para`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal`})}),(0,n.jsx)(r.td,{children:`Namespace isolado usando dados Intl já instalados`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal/polyfill.js`})}),(0,n.jsx)(r.td,{children:`Instalação global quando a API Temporal do ambiente está ausente ou incompleta`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal/polyfill-force.js`})}),(0,n.jsx)(r.td,{children:`Instalação global incondicional`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:`@formatjs/temporal/standalone.js`})}),(0,n.jsx)(r.td,{children:`Namespace isolado com dados de calendário e fuso horário empacotados`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Os pontos de entrada de instalação também fornecem `,(0,n.jsx)(r.code,{children:`Date.prototype.toTemporalInstant`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`calendários-e-dados-de-fuso-horário`,children:[`Calendários e dados de fuso horário`,(0,n.jsx)(r.a,{className:`header-link`,href:`#calendários-e-dados-de-fuso-horário`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Carregue quaisquer polyfills Intl e seus dados `,(0,n.jsx)(r.strong,{children:`antes de importar o Temporal`}),`. O
ponto de entrada padrão captura o DateTimeFormat instalado para fusos horários nomeados e
dados Umm al-Qura. UTC e deslocamentos numéricos funcionam sem Intl.`]}),`
`,(0,n.jsx)(r.p,{children:`O Intl nativo fornece os deslocamentos, de modo que o ponto de entrada padrão faz amostragens para encontrar
transições. Alterações muito próximas podem passar despercebidas se os deslocamentos nas duas
extremidades de um intervalo de amostragem forem iguais. Use o modo standalone para histórico IANA empacotado e
regras recorrentes além de 2100. Atualize o pacote quando essas regras mudarem.`}),`
`,(0,n.jsx)(r.p,{children:`Os calendários chinês e Dangi usam dados compactos do ICU4X para 1900–2102 e uma aproximação
aritmética fora desse intervalo. O ponto de entrada padrão usa dados Umm al-Qura do ambiente
para AH 1300–1600, com aritmética civil fora desse intervalo.`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:`Temporal.Now`}),` usa o fuso horário do sistema. Sem DateTimeFormat, ele usa
o deslocamento atual de `,(0,n.jsx)(r.code,{children:`Date`}),`. Se a busca falhar ou o identificador não puder ser usado,
Now recorre ao UTC. Se o relógio configurado lançar um erro, Now usa a hora do sistema fornecida pelo runtime.
Se você passar explicitamente um fuso horário inválido, ainda ocorrerá um erro.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Totais de Duration em unidades de calendário validam ambos os extremos de interpolação. Próximo aos limites
de data, um resultado exato ou um total zerado com fuso horário ainda pode lançar `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`formatação-por-localidade`,children:[`Formatação por localidade`,(0,n.jsx)(r.a,{className:`header-link`,href:`#formatação-por-localidade`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/temporal/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`PlainDate`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`from`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'2026-11-17'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`toLocaleString`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  dateStyle`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// 'November 17, 2026'`}),`
`]})]})}),`
`,(0,n.jsxs)(r.p,{children:[`Valores de data e hora usam `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-datetimeformat`,children:`DateTimeFormat`}),`.
Duration usa `,(0,n.jsx)(r.a,{href:`/docs/polyfills/intl-durationformat`,children:`DurationFormat`}),`. Se o
formatador não estiver disponível, `,(0,n.jsx)(r.code,{children:`toLocaleString()`}),` retorna uma representação ISO.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Crie formatadores após a instalação global do Temporal. Para usar um namespace
isolado com formatadores do FormatJS, registre-o com
`,(0,n.jsx)(r.code,{children:`DateTimeFormat.__addTemporalNamespace(Temporal)`}),` ou
`,(0,n.jsx)(r.code,{children:`DurationFormat.__addTemporalNamespace(Temporal)`}),` na classe do FormatJS em uso.`]}),`
`,(0,n.jsxs)(r.h2,{id:`hermes-e-rust`,children:[`Hermes e Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#hermes-e-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Use TypeScript no Hermes ou recompile sua aplicação com o
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl#temporal`,children:`SDK nativo do Hermes`}),` para o Temporal baseado em Rust.
Para aplicações nativas em Rust, consulte `,(0,n.jsx)(r.a,{href:`/docs/rust/temporal`,children:`Temporal para Rust`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`conformidade-e-verificação`,children:[`Conformidade e verificação`,(0,n.jsx)(r.a,{className:`header-link`,href:`#conformidade-e-verificação`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`O Test262 cobre o comportamento JavaScript no Node.js e no Hermes. Fixtures ICU
independentes cobrem aritmética de calendário, deslocamentos, transições, arredondamento e
formatação. Fixtures de calendário verificam intervalos específicos de validade dos dados de referência.
O `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/015-temporal.md`,children:`guia de implementação`}),`
traz links para perfis de teste, exclusões documentadas de versões de dados e limites de provedores.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}export{i as default};