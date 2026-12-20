import{n as e,t}from"./index-CsPPTqLJ.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(r.p,{children:`Um polyfill para Intl.DurationFormat`}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.a,{href:`https://www.npmjs.com/package/@formatjs/intl-durationformat`,children:(0,n.jsx)(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-durationformat.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,(0,n.jsx)(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-durationformat`,alt:`tamanho`})]}),`
`,(0,n.jsxs)(r.h2,{id:`conformidade-com-a-especificação-ecma-402`,children:[`Conformidade com a especificação ECMA-402`,(0,n.jsx)(r.a,{className:`header-link`,href:`#conformidade-com-a-especificação-ecma-402`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Este pacote implementa `,(0,n.jsx)(r.code,{children:`Intl.DurationFormat`}),`. Consulte o `,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),` para conhecer a cobertura dos testes e as limitações conhecidas.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Os campos de objetos que representam durações passam uma única vez pela conversão para
Number. Resultados fracionários ou não finitos geram `,(0,n.jsx)(r.code,{children:`RangeError`}),`. Valores BigInt e
Symbol geram `,(0,n.jsx)(r.code,{children:`TypeError`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Objetos do ambiente como `,(0,n.jsx)(r.code,{children:`document.all`}),` mantêm a semântica de objeto nas opções e nos
campos de duração, inclusive na formatação por meio de
`,(0,n.jsx)(r.code,{children:`Temporal.Duration.prototype.toLocaleString`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Temporal pode ser carregado antes ou depois de DurationFormat. Após carregar uma
implementação compatível de Temporal, registre seu namespace para formatar durações com
marca de tipo e strings de duração ISO:`}),`
`,(0,n.jsx)(r.pre,{className:`language-ts`,children:(0,n.jsxs)(r.code,{className:`language-ts code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`DurationFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`DurationFormat`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`__addTemporalNamespace`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),`Temporal`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`style`,(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token function`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'PT1H2M3S'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token comment`,children:`// '1:02:03'`}),`
`]})]})}),`
`,(0,n.jsx)(r.p,{children:`O instalador do Temporal do FormatJS faz o registro automaticamente. Faça o registro
antes de alterar os métodos públicos ou getters de Temporal. A formatação usa os
recursos intrínsecos capturados.`}),`
`,(0,n.jsxs)(r.h3,{id:`detalhes-da-especificação`,children:[`Detalhes da especificação`,(0,n.jsx)(r.a,{className:`header-link`,href:`#detalhes-da-especificação`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Proposta do TC39`}),`: `,(0,n.jsx)(r.a,{href:`https://tc39.es/proposal-intl-duration-format/`,children:`Intl.DurationFormat`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Estágio`}),`: estágio 4 (finalizado)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Edição do ECMA-402`}),`: 12ª edição (junho de 2025)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Páginas da especificação`}),`: 57 a 62`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`-todos-os-recursos-implementados`,children:[`✅ Todos os recursos implementados`,(0,n.jsx)(r.a,{className:`header-link`,href:`#-todos-os-recursos-implementados`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`métodos-principais`,children:[`Métodos principais`,(0,n.jsx)(r.a,{className:`header-link`,href:`#métodos-principais`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`format(duration)`})}),` - Formata um objeto de duração como uma string localizada`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`formatToParts(duration)`})}),` - Formata uma duração e retorna um array de partes`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`resolvedOptions()`})}),` - Retorna as opções de formatação resolvidas`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`supportedLocalesOf(locales)`})}),` - Verifica quais localidades têm suporte`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`opções-de-estilo`,children:[`Opções de estilo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#opções-de-estilo`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Há suporte para os 4 valores de estilo:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'long'`})}),` - Formato completo (por exemplo, "3 hours, 25 minutes")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'short'`})}),` (padrão) - Formato abreviado (por exemplo, "3 hr, 25 min")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'narrow'`})}),` - Formato mais compacto (por exemplo, "3h 25m")`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`'digital'`})}),` - Formato de relógio digital (por exemplo, "3:25:00")`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`unidades-de-duração`,children:[`Unidades de duração`,(0,n.jsx)(r.a,{className:`header-link`,href:`#unidades-de-duração`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`Há suporte completo para os 10 campos de duração:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Anos`}),` (`,(0,n.jsx)(r.code,{children:`years`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Meses`}),` (`,(0,n.jsx)(r.code,{children:`months`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Semanas`}),` (`,(0,n.jsx)(r.code,{children:`weeks`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Dias`}),` (`,(0,n.jsx)(r.code,{children:`days`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Horas`}),` (`,(0,n.jsx)(r.code,{children:`hours`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Minutos`}),` (`,(0,n.jsx)(r.code,{children:`minutes`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Segundos`}),` (`,(0,n.jsx)(r.code,{children:`seconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Milissegundos`}),` (`,(0,n.jsx)(r.code,{children:`milliseconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Microssegundos`}),` (`,(0,n.jsx)(r.code,{children:`microseconds`}),`)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:`Nanossegundos`}),` (`,(0,n.jsx)(r.code,{children:`nanoseconds`}),`)`]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:`Cada unidade aceita vários estilos de formatação:`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'long'`}),`, `,(0,n.jsx)(r.code,{children:`'short'`}),`, `,(0,n.jsx)(r.code,{children:`'narrow'`}),` - Formatos de texto`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'numeric'`}),` - Formato numérico`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`'2-digit'`}),` - Formato numérico de dois dígitos (para horas, minutos e segundos)`]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:`controle-da-exibição`,children:[`Controle da exibição`,(0,n.jsx)(r.a,{className:`header-link`,href:`#controle-da-exibição`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Opções de exibição por unidade com valores `,(0,n.jsx)(r.code,{children:`'always'`}),` | `,(0,n.jsx)(r.code,{children:`'auto'`}),`:`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`yearsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`monthsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`weeksDisplay`}),`, `,(0,n.jsx)(r.code,{children:`daysDisplay`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`hoursDisplay`}),`, `,(0,n.jsx)(r.code,{children:`minutesDisplay`}),`, `,(0,n.jsx)(r.code,{children:`secondsDisplay`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:`millisecondsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`microsecondsDisplay`}),`, `,(0,n.jsx)(r.code,{children:`nanosecondsDisplay`})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Com `,(0,n.jsx)(r.code,{children:`'auto'`}),`, os valores iguais a zero são omitidos. Com `,(0,n.jsx)(r.code,{children:`'always'`}),`, eles são incluídos.`]}),`
`,(0,n.jsxs)(r.h4,{id:`opções-adicionais`,children:[`Opções adicionais`,(0,n.jsx)(r.a,{className:`header-link`,href:`#opções-adicionais`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`fractionalDigits`})}),` - Controla a precisão decimal (0 a 9 dígitos)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`numberingSystem`})}),` - Sistemas de numeração alternativos (mais de 50 disponíveis)`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:`localeMatcher`})}),` - Algoritmo de resolução de localidade (`,(0,n.jsx)(r.code,{children:`'best fit'`}),` ou `,(0,n.jsx)(r.code,{children:`'lookup'`}),`)`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:`exemplo-de-uso`,children:[`Exemplo de uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#exemplo-de-uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.h4,{id:`importação-global`,children:[`Importação global`,(0,n.jsx)(r.a,{className:`header-link`,href:`#importação-global`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`25`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`7`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// Digital format`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` digital `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsxs)(r.span,{className:`token class-name`,children:[`Intl`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'digital'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`digital`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`1`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`45`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "1:30:45"`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// formatToParts`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` parts `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`formatToParts`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`2`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`30`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// [`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "integer", value: "2", unit: "hour"},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "literal", value: " hours, "},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "integer", value: "30", unit: "minute"},`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`//   {type: "literal", value: " minutes"}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,(0,n.jsxs)(i,{type:`info`,children:[(0,n.jsx)(r.p,{children:`A importação global não inclui declarações de tipos do TypeScript. Para projetos TypeScript, recomendamos importar módulos ES.`}),(0,n.jsx)(r.p,{children:`Se optar pela importação global, inclua manualmente no projeto os arquivos de declaração de tipos correspondentes (.d.ts) para evitar erros de tipo.`})]}),`
`,(0,n.jsxs)(r.h4,{id:`módulos-es`,children:[`Módulos ES`,(0,n.jsx)(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-js`,children:(0,n.jsxs)(r.code,{className:`language-js code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword module`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token maybe-class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword module`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`const`}),` formatter `,(0,n.jsx)(r.span,{className:`token operator`,children:`=`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`new`}),` `,(0,n.jsx)(r.span,{className:`token class-name`,children:`DurationFormat`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'en'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`style`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'long'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'numeric'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`formatter`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`.`}),(0,n.jsx)(r.span,{className:`token method function property-access`,children:`format`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),(0,n.jsx)(r.span,{className:`token literal-property property`,children:`hours`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`3`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`minutes`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`25`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`,`}),` `,(0,n.jsx)(r.span,{className:`token literal-property property`,children:`seconds`}),(0,n.jsx)(r.span,{className:`token operator`,children:`:`}),` `,(0,n.jsx)(r.span,{className:`token number`,children:`7`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`instalação`,children:[`Instalação`,(0,n.jsx)(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,(0,n.jsxs)(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[(0,n.jsx)(o,{value:`npm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-durationformat
`]})})})}),(0,n.jsx)(o,{value:`yarn`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`yarn`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})}),(0,n.jsx)(o,{value:`pnpm`,children:(0,n.jsx)(r.pre,{className:`language-sh`,children:(0,n.jsx)(r.code,{className:`language-sh code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token function`,children:`pnpm`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})})]}),`
`,(0,n.jsxs)(r.h2,{id:`requisitos`,children:[`Requisitos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:(0,n.jsx)(r.code,{children:`Intl.ListFormat`})}),` ou `,(0,n.jsx)(r.a,{href:`intl-listformat`,children:`polyfill`})]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:(0,n.jsx)(r.code,{children:`Intl.NumberFormat`})}),` ou `,(0,n.jsx)(r.a,{href:`intl-numberformat`,children:`polyfill`}),`.`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`Antes de criar instâncias de DurationFormat, carregue os polyfills necessários de
NumberFormat ou ListFormat. Use o ponto de entrada `,(0,n.jsx)(r.code,{children:`polyfill`}),` ou `,(0,n.jsx)(r.code,{children:`polyfill-force`}),` do
pacote para que as novas instâncias usem o formatador instalado. Cada instância mantém
os formatadores selecionados na construção.`]}),`
`,(0,n.jsxs)(r.h2,{id:`uso`,children:[`Uso`,(0,n.jsx)(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`simples`,children:[`Simples`,(0,n.jsx)(r.a,{className:`header-link`,href:`#simples`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsx)(r.code,{className:`language-tsx code-highlight`,children:(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]})})}),`
`,(0,n.jsxs)(r.h3,{id:`importação-dinâmica--detecção-de-recursos`,children:[`Importação dinâmica + detecção de recursos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#importação-dinâmica--detecção-de-recursos`,children:`#`})]}),`
`,(0,n.jsx)(r.pre,{className:`language-tsx`,children:(0,n.jsxs)(r.code,{className:`language-tsx code-highlight`,children:[(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),` `,(0,n.jsxs)(r.span,{className:`token imports`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`})]}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`from`}),` `,(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/should-polyfill.js'`}),`
`]}),(0,n.jsx)(r.span,{className:`code-line`,children:`
`}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token keyword`,children:`async`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`function`}),` `,(0,n.jsx)(r.span,{className:`token function`,children:`polyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token keyword`,children:`if`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token function`,children:`shouldPolyfill`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),` `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`{`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`    `,(0,n.jsx)(r.span,{className:`token keyword`,children:`await`}),` `,(0,n.jsx)(r.span,{className:`token keyword`,children:`import`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`(`}),(0,n.jsx)(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill-force.js'`}),(0,n.jsx)(r.span,{className:`token punctuation`,children:`)`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[`  `,(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]}),(0,n.jsxs)(r.span,{className:`code-line`,children:[(0,n.jsx)(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,(0,n.jsxs)(r.h2,{id:`validação-do-sistema-de-numeração`,children:[`Validação do sistema de numeração`,(0,n.jsx)(r.a,{className:`header-link`,href:`#validação-do-sistema-de-numeração`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Se o valor de `,(0,n.jsx)(r.code,{children:`numberingSystem`}),` for bem-formado, mas não tiver suporte, será usado o
sistema de numeração aceito pela localidade. Apenas identificadores de tipo Unicode
malformados geram `,(0,n.jsx)(r.code,{children:`RangeError`}),`.`]}),`
`,(0,n.jsxs)(r.h2,{id:`validação-do-registro-de-duração`,children:[`Validação do registro de duração`,(0,n.jsx)(r.a,{className:`header-link`,href:`#validação-do-registro-de-duração`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Cada campo da duração é lido uma vez na ordem do ECMA-402. Os campos devem ser
convertidos em inteiros finitos de mesmo sinal. Campos numéricos inválidos geram
`,(0,n.jsx)(r.code,{children:`RangeError`}),` e um registro vazio gera `,(0,n.jsx)(r.code,{children:`TypeError`}),`. Os valores absolutos de anos, meses e
semanas devem ser menores que `,(0,n.jsx)(r.code,{children:`2 ** 32`}),`. O valor absoluto dos segundos normalizados deve
ser menor que `,(0,n.jsx)(r.code,{children:`2 ** 53`}),`. As contribuições das frações de segundo entram na comparação
com o limite sem perda de precisão.`]}),`
`,(0,n.jsxs)(r.h2,{id:`metadados-nativos`,children:[`Metadados nativos`,(0,n.jsx)(r.a,{className:`header-link`,href:`#metadados-nativos`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`O valor de `,(0,n.jsx)(r.code,{children:`DurationFormat.length`}),` é `,(0,n.jsx)(r.code,{children:`0`}),` e o de
`,(0,n.jsx)(r.code,{children:`DurationFormat.supportedLocalesOf.length`}),` é `,(0,n.jsx)(r.code,{children:`1`}),`. As instâncias são identificadas como
`,(0,n.jsx)(r.code,{children:`[object Intl.DurationFormat]`}),` por meio de `,(0,n.jsx)(r.code,{children:`Symbol.toStringTag`}),`. O método
`,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),` retorna as propriedades na ordem da especificação e omite
`,(0,n.jsx)(r.code,{children:`fractionalDigits`}),` quando nenhum valor foi definido explicitamente.`]}),`
`,(0,n.jsxs)(r.h2,{id:`durações-negativas`,children:[`Durações negativas`,(0,n.jsx)(r.a,{className:`header-link`,href:`#durações-negativas`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Uma duração negativa tem um único sinal de menos, na primeira unidade exibida, mesmo que
ela seja zero: em inglês, a formatação digital de `,(0,n.jsx)(r.code,{children:`{seconds: -1}`}),` produz `,(0,n.jsx)(r.code,{children:`"-0:00:01"`}),`.
As unidades seguintes omitem o sinal tanto em `,(0,n.jsx)(r.code,{children:`format()`}),` quanto em `,(0,n.jsx)(r.code,{children:`formatToParts()`}),`.`]}),`
`,(0,n.jsx)(r.p,{children:`Campos numéricos de duração omitem separadores de agrupamento, mesmo para valores
grandes. Os separadores de horário seguem a localidade resolvida na construção do
formatador. Os estilos de texto mantêm o agrupamento da localidade. A aritmética
fracionária preserva o valor inteiro exato de cada Number de entrada, inclusive valores
fora do intervalo de inteiros seguros.`}),`
`,(0,n.jsxs)(r.p,{children:[`Um estilo numérico de horário se propaga para as unidades menores. Minutos e segundos
continuam visíveis por padrão. Unidades fracionárias menores usam `,(0,n.jsx)(r.code,{children:`auto`}),`. Unidades
fracionárias não podem solicitar a exibição `,(0,n.jsx)(r.code,{children:`always`}),` nem ser seguidas de uma unidade com
estilo de texto.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Minutos iguais a zero continuam entre horas e segundos exibidos numericamente, mesmo com
`,(0,n.jsx)(r.code,{children:`minutesDisplay: "auto"`}),`. Por exemplo, `,(0,n.jsx)(r.code,{children:`{hours: 1, seconds: 1}`}),` é formatado como
`,(0,n.jsx)(r.code,{children:`"1:00:01"`}),`.`]}),`
`,(0,n.jsxs)(r.p,{children:[`A resolução do sistema de numeração inclui os sistemas aceitos pela dependência
`,(0,n.jsx)(r.code,{children:`Intl.NumberFormat`}),` selecionada, com o padrão da localidade em primeiro lugar. O suporte
é verificado sob demanda para cada construtor. Os dados de separadores de horário
incluem todos os registros de símbolos dos sistemas de numeração fornecidos pelo CLDR.`]}),`
`,(0,n.jsxs)(r.h3,{id:`integração-com-temporal`,children:[`Integração com Temporal`,(0,n.jsx)(r.a,{className:`header-link`,href:`#integração-com-temporal`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Quando uma implementação de Temporal está disponível antes do carregamento deste pacote,
`,(0,n.jsx)(r.code,{children:`format`}),` e `,(0,n.jsx)(r.code,{children:`formatToParts`}),` aceitam strings de duração ISO por meio de
`,(0,n.jsx)(r.code,{children:`Temporal.Duration.from`}),`. As durações de Temporal são lidas com getters intrínsecos
capturados. Assim, mudanças posteriores em `,(0,n.jsx)(r.code,{children:`Temporal.Duration.prototype`}),` não afetam a
formatação. Objetos comuns que representam durações mantêm a ordem de leitura das
propriedades do ECMA-402.`]}),`
`,(0,n.jsxs)(r.p,{children:[`Sem Temporal, os objetos que representam durações continuam funcionando, mas strings de
duração geram `,(0,n.jsx)(r.code,{children:`RangeError`}),`. Essa integração segue as mudanças de Intl da proposta
Temporal.`]}),`
`,(0,n.jsxs)(r.h2,{id:`extensão-do-hermes-em-rust`,children:[`Extensão do Hermes em Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#extensão-do-hermes-em-rust`,children:`#`})]}),`
`,(0,n.jsx)(r.p,{children:`A versão nativa implementa em Rust a validação de durações, a resolução de localidade e
opções e a formatação. A fachada do Hermes preserva a ordem dos getters, a coerção de
primitivos, as marcas dos receptores e os recursos intrínsecos capturados de Temporal.
Os instaladores de código-fonte e de bytecode usam a mesma fábrica e ambos são
comparados com este pacote TypeScript.`}),`
`,(0,n.jsxs)(r.p,{children:[`Os metadados de localidade de duração e de separadores de horário permanecem estáticos.
As dependências nativas NumberFormat e ListFormat usam dados de localidade compilados do
SDK e dispensam callbacks públicos de formatadores em JS. Consulte o
`,(0,n.jsx)(r.a,{href:`/docs/guides/hermes-intl`,children:`guia do SDK do Hermes`}),` para saber mais sobre instalação,
hooks de dados, momento de carregamento de Temporal e o consumidor independente.`]}),`
`,(0,n.jsxs)(r.h2,{id:`desempenho-medido`,children:[`Desempenho medido`,(0,n.jsx)(r.a,{className:`header-link`,href:`#desempenho-medido`,children:`#`})]}),`
`,(0,n.jsxs)(r.h3,{id:`typescript-e-javascript-nativo`,children:[`TypeScript e JavaScript nativo`,(0,n.jsx)(r.a,{className:`header-link`,href:`#typescript-e-javascript-nativo`,children:`#`})]}),`
`,(0,n.jsxs)(r.p,{children:[`Medições de 2026-10-31 em Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2, revisão `,(0,n.jsx)(r.code,{children:`56d15e997`}),`. Mediana de sete rodadas após aquecimento.`]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operação`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS (ops/s)`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`TS com todos os auxiliares (ops/s)`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`JS nativo (ops/s)`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação longa`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,664`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,675`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`31,950`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts longo`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`91,340`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`89,470`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`29,683`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação digital`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`132,696`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`176,617`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`77,434`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts digital`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`134,372`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`172,715`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`65,289`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Construção + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`184,968`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`175,152`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`33,707`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`A coluna TS usa os auxiliares Intl do ambiente. Na coluna TS com todos os auxiliares,
todas as APIs Intl do FormatJS estão instaladas. As medições excluem o carregamento de
módulos e o registro de dados. As linhas de construção incluem `,(0,n.jsx)(r.code,{children:`resolvedOptions()`}),`. São
microbenchmarks de desktop. Os dados de localidade nativos podem variar. O símbolo †
indica linhas com alta variação (máximo/mínimo das rodadas > 1,5). Veja as
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabalho, os comandos e os resultados brutos`}),`.`]}),`
`,(0,n.jsxs)(r.h3,{id:`núcleo-rust`,children:[`Núcleo Rust`,(0,n.jsx)(r.a,{className:`header-link`,href:`#núcleo-rust`,children:`#`})]}),`
`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:`Operação do núcleo Rust`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`µs/chamada`}),(0,n.jsx)(r.th,{style:{textAlign:`right`},children:`Núcleo Rust (ops/s)`})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação longa`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`4.084`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`244,837`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts longo`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`3.996`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`250,227`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Formatação digital`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.719`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`581,591`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`formatToParts digital`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1.628`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`614,293`})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:`Construção + resolvedOptions`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`0.806`}),(0,n.jsx)(r.td,{style:{textAlign:`right`},children:`1,241,261`})]})]})]}),`
`,(0,n.jsxs)(r.p,{children:[`Mesma máquina e revisão do código, build otimizado de Rust e sete rodadas após
aquecimento. Os tempos do núcleo Rust excluem Hermes/JSI e o trabalho na interface com
JS. As entradas são strings Rust ou sequências UTF-16 preparadas previamente. Diferenças
nos dados e nas interfaces das APIs impedem afirmar ganhos de velocidade por comparação
direta com TS/JS nativo. O símbolo † indica máximo/mínimo das rodadas > 1,5.
`,(0,n.jsx)(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalhes das cargas de trabalho e resultados brutos`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?(0,n.jsx)(i,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};