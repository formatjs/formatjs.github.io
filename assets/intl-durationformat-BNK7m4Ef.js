import{n as e,t}from"./index-Y_J4vS23.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsx(r.p,{children:`Um polyfill para Intl.DurationFormat`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.com/package/@formatjs/intl-durationformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-durationformat.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-durationformat`,alt:`tamanho`})]}),`
`,n.jsxs(r.h2,{id:`conformidade-com-a-especificação-ecma-402`,children:[`Conformidade com a especificação ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#conformidade-com-a-especificação-ecma-402`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Este pacote implementa `,n.jsx(r.code,{children:`Intl.DurationFormat`}),`. Consulte o `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),` para conhecer a cobertura dos testes e as limitações conhecidas.`]}),`
`,n.jsxs(r.p,{children:[`Os campos de objetos que representam durações passam uma única vez pela conversão para
Number. Resultados fracionários ou não finitos geram `,n.jsx(r.code,{children:`RangeError`}),`. Valores BigInt e
Symbol geram `,n.jsx(r.code,{children:`TypeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Objetos do ambiente como `,n.jsx(r.code,{children:`document.all`}),` mantêm a semântica de objeto nas opções e nos
campos de duração, inclusive na formatação por meio de
`,n.jsx(r.code,{children:`Temporal.Duration.prototype.toLocaleString`}),`.`]}),`
`,n.jsx(r.p,{children:`Temporal pode ser carregado antes ou depois de DurationFormat. Após carregar uma
implementação compatível de Temporal, registre seu namespace para formatar durações com
marca de tipo e strings de duração ISO:`}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`DurationFormat`,n.jsx(r.span,{className:`token punctuation`,children:`}`}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`DurationFormat`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`__addTemporalNamespace`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`Temporal`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`style`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'PT1H2M3S'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// '1:02:03'`}),`
`]})]})}),`
`,n.jsx(r.p,{children:`O instalador do Temporal do FormatJS faz o registro automaticamente. Faça o registro
antes de alterar os métodos públicos ou getters de Temporal. A formatação usa os
recursos intrínsecos capturados.`}),`
`,n.jsxs(r.h3,{id:`detalhes-da-especificação`,children:[`Detalhes da especificação`,n.jsx(r.a,{className:`header-link`,href:`#detalhes-da-especificação`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Proposta do TC39`}),`: `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-duration-format/`,children:`Intl.DurationFormat`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Estágio`}),`: estágio 4 (finalizado)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Edição do ECMA-402`}),`: 12ª edição (junho de 2025)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Páginas da especificação`}),`: 57 a 62`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`-todos-os-recursos-implementados`,children:[`✅ Todos os recursos implementados`,n.jsx(r.a,{className:`header-link`,href:`#-todos-os-recursos-implementados`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`métodos-principais`,children:[`Métodos principais`,n.jsx(r.a,{className:`header-link`,href:`#métodos-principais`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(duration)`})}),` - Formata um objeto de duração como uma string localizada`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(duration)`})}),` - Formata uma duração e retorna um array de partes`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - Retorna as opções de formatação resolvidas`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`supportedLocalesOf(locales)`})}),` - Verifica quais localidades têm suporte`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`opções-de-estilo`,children:[`Opções de estilo`,n.jsx(r.a,{className:`header-link`,href:`#opções-de-estilo`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Há suporte para os 4 valores de estilo:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'long'`})}),` - Formato completo (por exemplo, "3 hours, 25 minutes")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'short'`})}),` (padrão) - Formato abreviado (por exemplo, "3 hr, 25 min")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'narrow'`})}),` - Formato mais compacto (por exemplo, "3h 25m")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'digital'`})}),` - Formato de relógio digital (por exemplo, "3:25:00")`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`unidades-de-duração`,children:[`Unidades de duração`,n.jsx(r.a,{className:`header-link`,href:`#unidades-de-duração`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Há suporte completo para os 10 campos de duração:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Anos`}),` (`,n.jsx(r.code,{children:`years`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Meses`}),` (`,n.jsx(r.code,{children:`months`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Semanas`}),` (`,n.jsx(r.code,{children:`weeks`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Dias`}),` (`,n.jsx(r.code,{children:`days`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Horas`}),` (`,n.jsx(r.code,{children:`hours`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Minutos`}),` (`,n.jsx(r.code,{children:`minutes`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Segundos`}),` (`,n.jsx(r.code,{children:`seconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Milissegundos`}),` (`,n.jsx(r.code,{children:`milliseconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Microssegundos`}),` (`,n.jsx(r.code,{children:`microseconds`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`Nanossegundos`}),` (`,n.jsx(r.code,{children:`nanoseconds`}),`)`]}),`
`]}),`
`,n.jsx(r.p,{children:`Cada unidade aceita vários estilos de formatação:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'long'`}),`, `,n.jsx(r.code,{children:`'short'`}),`, `,n.jsx(r.code,{children:`'narrow'`}),` - Formatos de texto`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'numeric'`}),` - Formato numérico`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'2-digit'`}),` - Formato numérico de dois dígitos (para horas, minutos e segundos)`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`controle-da-exibição`,children:[`Controle da exibição`,n.jsx(r.a,{className:`header-link`,href:`#controle-da-exibição`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Opções de exibição por unidade com valores `,n.jsx(r.code,{children:`'always'`}),` | `,n.jsx(r.code,{children:`'auto'`}),`:`]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`yearsDisplay`}),`, `,n.jsx(r.code,{children:`monthsDisplay`}),`, `,n.jsx(r.code,{children:`weeksDisplay`}),`, `,n.jsx(r.code,{children:`daysDisplay`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`hoursDisplay`}),`, `,n.jsx(r.code,{children:`minutesDisplay`}),`, `,n.jsx(r.code,{children:`secondsDisplay`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`millisecondsDisplay`}),`, `,n.jsx(r.code,{children:`microsecondsDisplay`}),`, `,n.jsx(r.code,{children:`nanosecondsDisplay`})]}),`
`]}),`
`,n.jsxs(r.p,{children:[`Com `,n.jsx(r.code,{children:`'auto'`}),`, os valores iguais a zero são omitidos. Com `,n.jsx(r.code,{children:`'always'`}),`, eles são incluídos.`]}),`
`,n.jsxs(r.h4,{id:`opções-adicionais`,children:[`Opções adicionais`,n.jsx(r.a,{className:`header-link`,href:`#opções-adicionais`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`fractionalDigits`})}),` - Controla a precisão decimal (0 a 9 dígitos)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`numberingSystem`})}),` - Sistemas de numeração alternativos (mais de 50 disponíveis)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`localeMatcher`})}),` - Algoritmo de resolução de localidade (`,n.jsx(r.code,{children:`'best fit'`}),` ou `,n.jsx(r.code,{children:`'lookup'`}),`)`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`exemplo-de-uso`,children:[`Exemplo de uso`,n.jsx(r.a,{className:`header-link`,href:`#exemplo-de-uso`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`importação-global`,children:[`Importação global`,n.jsx(r.a,{className:`header-link`,href:`#importação-global`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`25`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Digital format`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` digital `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`DurationFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'digital'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`digital`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`45`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "1:30:45"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// formatToParts`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` parts `,n.jsx(r.span,{className:`token operator`,children:`=`}),` formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatToParts`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`30`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// [`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "integer", value: "2", unit: "hour"},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "literal", value: " hours, "},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "integer", value: "30", unit: "minute"},`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`//   {type: "literal", value: " minutes"}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// ]`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`A importação global não inclui declarações de tipos do TypeScript. Para projetos TypeScript, recomendamos importar módulos ES.`}),n.jsx(r.p,{children:`Se optar pela importação global, inclua manualmente no projeto os arquivos de declaração de tipos correspondentes (.d.ts) para evitar erros de tipo.`})]}),`
`,n.jsxs(r.h4,{id:`módulos-es`,children:[`Módulos ES`,n.jsx(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token maybe-class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword module`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` formatter `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`DurationFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'numeric'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[`formatter`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`hours`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`3`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`minutes`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`25`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`seconds`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`7`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// "3 hours, 25 minutes, 7 seconds"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`instalação`,children:[`Instalação`,n.jsx(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-durationformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-durationformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`requisitos`,children:[`Requisitos`,n.jsx(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat`,children:n.jsx(r.code,{children:`Intl.ListFormat`})}),` ou `,n.jsx(r.a,{href:`intl-listformat`,children:`polyfill`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` ou `,n.jsx(r.a,{href:`intl-numberformat`,children:`polyfill`}),`.`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`Antes de criar instâncias de DurationFormat, carregue os polyfills necessários de
NumberFormat ou ListFormat. Use o ponto de entrada `,n.jsx(r.code,{children:`polyfill`}),` ou `,n.jsx(r.code,{children:`polyfill-force`}),` do
pacote para que as novas instâncias usem o formatador instalado. Cada instância mantém
os formatadores selecionados na construção.`]}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`simples`,children:[`Simples`,n.jsx(r.a,{className:`header-link`,href:`#simples`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsx(r.code,{className:`language-tsx code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill.js'`}),`
`]})})}),`
`,n.jsxs(r.h3,{id:`importação-dinâmica--detecção-de-recursos`,children:[`Importação dinâmica + detecção de recursos`,n.jsx(r.a,{className:`header-link`,href:`#importação-dinâmica--detecção-de-recursos`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsxs(r.span,{className:`token imports`,children:[n.jsx(r.span,{className:`token punctuation`,children:`{`}),`shouldPolyfill`,n.jsx(r.span,{className:`token punctuation`,children:`}`})]}),` `,n.jsx(r.span,{className:`token keyword`,children:`from`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/should-polyfill.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-durationformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`validação-do-sistema-de-numeração`,children:[`Validação do sistema de numeração`,n.jsx(r.a,{className:`header-link`,href:`#validação-do-sistema-de-numeração`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Se o valor de `,n.jsx(r.code,{children:`numberingSystem`}),` for bem-formado, mas não tiver suporte, será usado o
sistema de numeração aceito pela localidade. Apenas identificadores de tipo Unicode
malformados geram `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.h2,{id:`validação-do-registro-de-duração`,children:[`Validação do registro de duração`,n.jsx(r.a,{className:`header-link`,href:`#validação-do-registro-de-duração`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Cada campo da duração é lido uma vez na ordem do ECMA-402. Os campos devem ser
convertidos em inteiros finitos de mesmo sinal. Campos numéricos inválidos geram
`,n.jsx(r.code,{children:`RangeError`}),` e um registro vazio gera `,n.jsx(r.code,{children:`TypeError`}),`. Os valores absolutos de anos, meses e
semanas devem ser menores que `,n.jsx(r.code,{children:`2 ** 32`}),`. O valor absoluto dos segundos normalizados deve
ser menor que `,n.jsx(r.code,{children:`2 ** 53`}),`. As contribuições das frações de segundo entram na comparação
com o limite sem perda de precisão.`]}),`
`,n.jsxs(r.h2,{id:`metadados-nativos`,children:[`Metadados nativos`,n.jsx(r.a,{className:`header-link`,href:`#metadados-nativos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O valor de `,n.jsx(r.code,{children:`DurationFormat.length`}),` é `,n.jsx(r.code,{children:`0`}),` e o de
`,n.jsx(r.code,{children:`DurationFormat.supportedLocalesOf.length`}),` é `,n.jsx(r.code,{children:`1`}),`. As instâncias são identificadas como
`,n.jsx(r.code,{children:`[object Intl.DurationFormat]`}),` por meio de `,n.jsx(r.code,{children:`Symbol.toStringTag`}),`. O método
`,n.jsx(r.code,{children:`resolvedOptions()`}),` retorna as propriedades na ordem da especificação e omite
`,n.jsx(r.code,{children:`fractionalDigits`}),` quando nenhum valor foi definido explicitamente.`]}),`
`,n.jsxs(r.h2,{id:`durações-negativas`,children:[`Durações negativas`,n.jsx(r.a,{className:`header-link`,href:`#durações-negativas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Uma duração negativa tem um único sinal de menos, na primeira unidade exibida, mesmo que
ela seja zero: em inglês, a formatação digital de `,n.jsx(r.code,{children:`{seconds: -1}`}),` produz `,n.jsx(r.code,{children:`"-0:00:01"`}),`.
As unidades seguintes omitem o sinal tanto em `,n.jsx(r.code,{children:`format()`}),` quanto em `,n.jsx(r.code,{children:`formatToParts()`}),`.`]}),`
`,n.jsx(r.p,{children:`Campos numéricos de duração omitem separadores de agrupamento, mesmo para valores
grandes. Os separadores de horário seguem a localidade resolvida na construção do
formatador. Os estilos de texto mantêm o agrupamento da localidade. A aritmética
fracionária preserva o valor inteiro exato de cada Number de entrada, inclusive valores
fora do intervalo de inteiros seguros.`}),`
`,n.jsxs(r.p,{children:[`Um estilo numérico de horário se propaga para as unidades menores. Minutos e segundos
continuam visíveis por padrão. Unidades fracionárias menores usam `,n.jsx(r.code,{children:`auto`}),`. Unidades
fracionárias não podem solicitar a exibição `,n.jsx(r.code,{children:`always`}),` nem ser seguidas de uma unidade com
estilo de texto.`]}),`
`,n.jsxs(r.p,{children:[`Minutos iguais a zero continuam entre horas e segundos exibidos numericamente, mesmo com
`,n.jsx(r.code,{children:`minutesDisplay: "auto"`}),`. Por exemplo, `,n.jsx(r.code,{children:`{hours: 1, seconds: 1}`}),` é formatado como
`,n.jsx(r.code,{children:`"1:00:01"`}),`.`]}),`
`,n.jsxs(r.p,{children:[`A resolução do sistema de numeração inclui os sistemas aceitos pela dependência
`,n.jsx(r.code,{children:`Intl.NumberFormat`}),` selecionada, com o padrão da localidade em primeiro lugar. O suporte
é verificado sob demanda para cada construtor. Os dados de separadores de horário
incluem todos os registros de símbolos dos sistemas de numeração fornecidos pelo CLDR.`]}),`
`,n.jsxs(r.h3,{id:`integração-com-temporal`,children:[`Integração com Temporal`,n.jsx(r.a,{className:`header-link`,href:`#integração-com-temporal`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Quando uma implementação de Temporal está disponível antes do carregamento deste pacote,
`,n.jsx(r.code,{children:`format`}),` e `,n.jsx(r.code,{children:`formatToParts`}),` aceitam strings de duração ISO por meio de
`,n.jsx(r.code,{children:`Temporal.Duration.from`}),`. As durações de Temporal são lidas com getters intrínsecos
capturados. Assim, mudanças posteriores em `,n.jsx(r.code,{children:`Temporal.Duration.prototype`}),` não afetam a
formatação. Objetos comuns que representam durações mantêm a ordem de leitura das
propriedades do ECMA-402.`]}),`
`,n.jsxs(r.p,{children:[`Sem Temporal, os objetos que representam durações continuam funcionando, mas strings de
duração geram `,n.jsx(r.code,{children:`RangeError`}),`. Essa integração segue as mudanças de Intl da proposta
Temporal.`]}),`
`,n.jsxs(r.h2,{id:`extensão-do-hermes-em-rust`,children:[`Extensão do Hermes em Rust`,n.jsx(r.a,{className:`header-link`,href:`#extensão-do-hermes-em-rust`,children:`#`})]}),`
`,n.jsx(r.p,{children:`A versão nativa implementa em Rust a validação de durações, a resolução de localidade e
opções e a formatação. A fachada do Hermes preserva a ordem dos getters, a coerção de
primitivos, as marcas dos receptores e os recursos intrínsecos capturados de Temporal.
Os instaladores de código-fonte e de bytecode usam a mesma fábrica e ambos são
comparados com este pacote TypeScript.`}),`
`,n.jsxs(r.p,{children:[`Os metadados de localidade de duração e de separadores de horário permanecem estáticos.
As dependências nativas NumberFormat e ListFormat usam dados de localidade compilados do
SDK e dispensam callbacks públicos de formatadores em JS. Consulte o
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`guia do SDK do Hermes`}),` para saber mais sobre instalação,
hooks de dados, momento de carregamento de Temporal e o consumidor independente.`]}),`
`,n.jsxs(r.h2,{id:`desempenho-medido`,children:[`Desempenho medido`,n.jsx(r.a,{className:`header-link`,href:`#desempenho-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-e-javascript-nativo`,children:[`TypeScript e JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-e-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Medições de 2026-10-31 em Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2, revisão `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de sete rodadas após aquecimento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS com todos os auxiliares (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação longa`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,664`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,675`}),n.jsx(r.td,{style:{textAlign:`right`},children:`31,950`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts longo`}),n.jsx(r.td,{style:{textAlign:`right`},children:`91,340`}),n.jsx(r.td,{style:{textAlign:`right`},children:`89,470`}),n.jsx(r.td,{style:{textAlign:`right`},children:`29,683`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`132,696`}),n.jsx(r.td,{style:{textAlign:`right`},children:`176,617`}),n.jsx(r.td,{style:{textAlign:`right`},children:`77,434`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`134,372`}),n.jsx(r.td,{style:{textAlign:`right`},children:`172,715`}),n.jsx(r.td,{style:{textAlign:`right`},children:`65,289`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Construção + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`184,968`}),n.jsx(r.td,{style:{textAlign:`right`},children:`175,152`}),n.jsx(r.td,{style:{textAlign:`right`},children:`33,707`})]})]})]}),`
`,n.jsxs(r.p,{children:[`A coluna TS usa os auxiliares Intl do ambiente. Na coluna TS com todos os auxiliares,
todas as APIs Intl do FormatJS estão instaladas. As medições excluem o carregamento de
módulos e o registro de dados. As linhas de construção incluem `,n.jsx(r.code,{children:`resolvedOptions()`}),`. São
microbenchmarks de desktop. Os dados de localidade nativos podem variar. O símbolo †
indica linhas com alta variação (máximo/mínimo das rodadas > 1,5). Veja as
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabalho, os comandos e os resultados brutos`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-rust`,children:[`Núcleo Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação do núcleo Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/chamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo Rust (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação longa`}),n.jsx(r.td,{style:{textAlign:`right`},children:`4.084`}),n.jsx(r.td,{style:{textAlign:`right`},children:`244,837`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts longo`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3.996`}),n.jsx(r.td,{style:{textAlign:`right`},children:`250,227`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.719`}),n.jsx(r.td,{style:{textAlign:`right`},children:`581,591`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts digital`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.628`}),n.jsx(r.td,{style:{textAlign:`right`},children:`614,293`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Construção + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.806`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,241,261`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Mesma máquina e revisão do código, build otimizado de Rust e sete rodadas após
aquecimento. Os tempos do núcleo Rust excluem Hermes/JSI e o trabalho na interface com
JS. As entradas são strings Rust ou sequências UTF-16 preparadas previamente. Diferenças
nos dados e nas interfaces das APIs impedem afirmar ganhos de velocidade por comparação
direta com TS/JS nativo. O símbolo † indica máximo/mínimo das rodadas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalhes das cargas de trabalho e resultados brutos`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};