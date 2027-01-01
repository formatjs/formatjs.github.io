import{n as e,t}from"./index-YSyYQJ2H.js";var n=e();function r(e){let r={a:`a`,code:`code`,h2:`h2`,h3:`h3`,h4:`h4`,img:`img`,li:`li`,p:`p`,pre:`pre`,span:`span`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components},{Admonition:i,TabItem:o,Tabs:s}=r;return i||a(`Admonition`,!0),o||a(`TabItem`,!0),s||a(`Tabs`,!0),n.jsxs(n.Fragment,{children:[n.jsxs(r.p,{children:[`Um polyfill para `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#numberformat-objects`,children:n.jsx(r.code,{children:`Intl.NumberFormat`})}),` e `,n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString`,children:n.jsx(r.code,{children:`Number.prototype.toLocaleString`})}),` do ESNext.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://www.npmjs.org/package/@formatjs/intl-numberformat`,children:n.jsx(r.img,{src:`https://img.shields.io/npm/v/@formatjs/intl-numberformat.svg?style=flat-square`,alt:`Versão no npm`})}),`
`,n.jsx(r.img,{src:`https://badgen.net/bundlephobia/minzip/@formatjs/intl-numberformat`,alt:`tamanho`})]}),`
`,n.jsxs(r.h2,{id:`conformidade-com-a-especificação-ecma-402`,children:[`Conformidade com a especificação ECMA-402`,n.jsx(r.a,{className:`header-link`,href:`#conformidade-com-a-especificação-ecma-402`,children:`#`})]}),`
`,n.jsx(r.p,{children:`O acesso a slots privados e os caches de padrões numéricos comuns usam operações de
WeakMap capturadas durante o carregamento dos módulos.`}),`
`,n.jsxs(r.p,{children:[`Este pacote implementa `,n.jsx(r.code,{children:`Intl.NumberFormat`}),`. Consulte o `,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/blob/main/knowledge-base/014-test262-conformance.md`,children:`relatório de conformidade`}),` para conhecer a cobertura dos testes e as limitações conhecidas.`]}),`
`,n.jsxs(r.p,{children:[`Os resultados de `,n.jsx(r.code,{children:`formatToParts`}),` para um único valor contêm novos objetos com
propriedades de dados próprias `,n.jsx(r.code,{children:`type`}),` e `,n.jsx(r.code,{children:`value`}),`, graváveis, enumeráveis e configuráveis.`]}),`
`,n.jsxs(r.h3,{id:`-todos-os-recursos-implementados`,children:[`✅ Todos os recursos implementados`,n.jsx(r.a,{className:`header-link`,href:`#-todos-os-recursos-implementados`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`métodos-principais`,children:[`Métodos principais`,n.jsx(r.a,{className:`header-link`,href:`#métodos-principais`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`format(number)`})}),` - Formata um único número`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatToParts(number)`})}),` - Formata um número e retorna um array de partes`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRange(start, end)`})}),` - Formata um intervalo numérico (`,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`NumberFormat v3`}),`)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`formatRangeToParts(start, end)`})}),` - Formata um intervalo numérico e retorna um array de partes com indicação da origem`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`resolvedOptions()`})}),` - Retorna as opções de formatação resolvidas`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`chamadas-legadas-ao-construtor`,children:[`Chamadas legadas ao construtor`,n.jsx(r.a,{className:`header-link`,href:`#chamadas-legadas-ao-construtor`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Chamar `,n.jsx(r.code,{children:`NumberFormat.call(receiver, locales, options)`}),` com um receptor que herda de
`,n.jsx(r.code,{children:`NumberFormat.prototype`}),` retorna esse receptor com um formatador oculto. Seus métodos
`,n.jsx(r.code,{children:`format`}),` e `,n.jsx(r.code,{children:`resolvedOptions`}),` usam o formatador oculto. Os métodos `,n.jsx(r.code,{children:`formatToParts`}),`,
`,n.jsx(r.code,{children:`formatRange`}),` e `,n.jsx(r.code,{children:`formatRangeToParts`}),` exigem um formatador inicializado e geram exceções
nesses wrappers. Repetir a inicialização legada gera uma exceção. Chamar um formatador
já inicializado preserva suas opções originais.`]}),`
`,n.jsx(r.p,{children:`Os métodos de localidade instalados para Number e BigInt aceitam primitivos e valores
encapsulados do próprio tipo. Receptores inválidos geram exceções antes da leitura das
opções.`}),`
`,n.jsxs(r.h4,{id:`estilos-de-formatação`,children:[`Estilos de formatação`,n.jsx(r.a,{className:`header-link`,href:`#estilos-de-formatação`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'decimal'`})}),` - Formato numérico simples (padrão)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'currency'`})}),` - Formatação de moeda (por exemplo, "$1,234.56")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'percent'`})}),` - Formatação de porcentagem (por exemplo, "12.34%")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'unit'`})}),` - Formatação de unidade (por exemplo, "12.34 meters")`]}),`
`]}),`
`,n.jsxs(r.h4,{id:`recursos-de-numberformat-v3`,children:[`Recursos de NumberFormat v3`,n.jsx(r.a,{className:`header-link`,href:`#recursos-de-numberformat-v3`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Todos os recursos da `,n.jsx(r.a,{href:`https://github.com/tc39/proposal-intl-numberformat-v3`,children:`proposta Intl.NumberFormat v3`}),` estão implementados:`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`1. formatRange e formatRangeToParts`})}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` nf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token number`,children:`200`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "$100.00 – $200.00"`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`2. Melhorias em useGrouping`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'always'`}),` - Sempre usar separadores de agrupamento`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),` (padrão) - Usar o agrupamento da localidade`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'min2'`}),` - Agrupar apenas se houver pelo menos 2 dígitos`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`false`}),` - Nunca agrupar`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`3. Opções abrangentes de arredondamento`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingIncrement`}),` - Arredondar para incrementos específicos (1, 2, 5, 10, 20, 25, 50, 100, ...)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingMode`}),` - Nove modos de arredondamento:`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'ceil'`}),`, `,n.jsx(r.code,{children:`'floor'`}),`, `,n.jsx(r.code,{children:`'expand'`}),`, `,n.jsx(r.code,{children:`'trunc'`}),`, `,n.jsx(r.code,{children:`'halfCeil'`}),`, `,n.jsx(r.code,{children:`'halfFloor'`}),`, `,n.jsx(r.code,{children:`'halfExpand'`}),`, `,n.jsx(r.code,{children:`'halfTrunc'`}),`, `,n.jsx(r.code,{children:`'halfEven'`})]}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`roundingPriority`}),` - Controlar a prioridade de dígitos significativos e casas decimais no arredondamento`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),`, `,n.jsx(r.code,{children:`'morePrecision'`}),`, `,n.jsx(r.code,{children:`'lessPrecision'`})]}),`
`]}),`
`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`trailingZeroDisplay`}),` - Controlar os zeros finais`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),` (padrão), `,n.jsx(r.code,{children:`'stripIfInteger'`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`4. Suporte a decimais em strings`})}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Preserve precision for very large/small numbers`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'12345678901234567890'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]})]})}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`5. Melhorias em signDisplay`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'auto'`}),` (padrão), `,n.jsx(r.code,{children:`'always'`}),`, `,n.jsx(r.code,{children:`'never'`}),`, `,n.jsx(r.code,{children:`'exceptZero'`}),`, `,n.jsx(r.code,{children:`'negative'`})]}),`
`]}),`
`,n.jsxs(r.h4,{id:`preservação-dos-zeros-finais-estágio-3`,children:[`Preservação dos zeros finais (estágio 3)`,n.jsx(r.a,{className:`header-link`,href:`#preservação-dos-zeros-finais-estágio-3`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Implementa o `,n.jsx(r.a,{href:`https://tc39.es/proposal-intl-keep-trailing-zeros/`,children:`rascunho da proposta Keep trailing zeros`}),`.
As strings numéricas mantêm sua precisão dentro dos limites de dígitos configurados. As
notações científica e de engenharia usam o valor decimal exato para selecionar o
expoente. As entradas Number e BigInt mantêm o comportamento atual.`]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` nf `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.00'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.00"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1"`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.0000'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.000" (default maximumFractionDigits: 3)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`nf`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'1.0'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token string`,children:`'1.00'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1.0–1.00"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`trailingZeroDisplay`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'stripToMinimum'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token string`,children:`'1.00'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "1"`}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`stripToMinimum`}),` remove os zeros finais da entrada que excedem o mínimo configurado de
casas decimais ou dígitos significativos. A opção `,n.jsx(r.code,{children:`stripIfInteger`}),` remove a parte
fracionária apenas quando o resultado arredondado é um inteiro. A notação exponencial em
strings de entrada também mantém a precisão original: `,n.jsx(r.code,{children:`nf.format('1.20e1')`}),` retorna
`,n.jsx(r.code,{children:`"12.0"`}),`. Como a proposta está no estágio 3, `,n.jsx(r.code,{children:`shouldPolyfill(locale)`}),` não exige esse
recurso por padrão. Use `,n.jsx(r.code,{children:`shouldPolyfill(locale, {stage3: true})`}),` para detectar a falta
de suporte nativo ou importe `,n.jsx(r.code,{children:`@formatjs/intl-numberformat/polyfill-force.js`}),`.`]}),`
`,n.jsxs(r.h4,{id:`estilos-de-notação`,children:[`Estilos de notação`,n.jsx(r.a,{className:`header-link`,href:`#estilos-de-notação`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'standard'`})}),` - Notação simples (padrão)`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'scientific'`})}),` - Notação científica (por exemplo, "1.234E3")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'engineering'`})}),` - Notação de engenharia (por exemplo, "1.234E3")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:n.jsx(r.code,{children:`'compact'`})}),` - Notação compacta (por exemplo, "1.2K", "1.2M")`,`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`compactDisplay`}),`: `,n.jsx(r.code,{children:`'short'`}),` ou `,n.jsx(r.code,{children:`'long'`})]}),`
`]}),`
`]}),`
`]}),`
`,n.jsxs(r.p,{children:[`A notação compacta mantém os sinais de porcentagem e a formatação monetária e contábil.
A opção `,n.jsx(r.code,{children:`useGrouping`}),` continua valendo. As partes de porcentagem continuam sendo
`,n.jsx(r.code,{children:`percentSign`}),`. Alguns formatos do ICU nativo diferem do modelo atual do ECMA-402.
Consulte o `,n.jsx(r.a,{href:`https://github.com/tc39/ecma402/pull/1117`,children:`PR nº 1117 da especificação`}),`.`]}),`
`,n.jsxs(r.h4,{id:`opções-de-moeda`,children:[`Opções de moeda`,n.jsx(r.a,{className:`header-link`,href:`#opções-de-moeda`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`currencyDisplay`}),`: `,n.jsx(r.code,{children:`'symbol'`}),`, `,n.jsx(r.code,{children:`'narrowSymbol'`}),`, `,n.jsx(r.code,{children:`'code'`}),`, `,n.jsx(r.code,{children:`'name'`})]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.strong,{children:`currencySign`}),`: `,n.jsx(r.code,{children:`'standard'`}),`, `,n.jsx(r.code,{children:`'accounting'`})]}),`
`,n.jsx(r.li,{children:`Há suporte para todos os códigos de moeda ISO 4217 (mais de 150 moedas)`}),`
`]}),`
`,n.jsxs(r.h4,{id:`suporte-a-unidades`,children:[`Suporte a unidades`,n.jsx(r.a,{className:`header-link`,href:`#suporte-a-unidades`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Há suporte completo para as `,n.jsx(r.strong,{children:`45 unidades autorizadas pelo ECMA-402`}),`:`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Digitais (11 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`bit`}),`, `,n.jsx(r.code,{children:`byte`}),`, `,n.jsx(r.code,{children:`kilobit`}),`, `,n.jsx(r.code,{children:`kilobyte`}),`, `,n.jsx(r.code,{children:`megabit`}),`, `,n.jsx(r.code,{children:`megabyte`}),`, `,n.jsx(r.code,{children:`gigabit`}),`, `,n.jsx(r.code,{children:`gigabyte`}),`, `,n.jsx(r.code,{children:`terabit`}),`, `,n.jsx(r.code,{children:`terabyte`}),`, `,n.jsx(r.code,{children:`petabyte`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Duração (10 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`year`}),`, `,n.jsx(r.code,{children:`month`}),`, `,n.jsx(r.code,{children:`week`}),`, `,n.jsx(r.code,{children:`day`}),`, `,n.jsx(r.code,{children:`hour`}),`, `,n.jsx(r.code,{children:`minute`}),`, `,n.jsx(r.code,{children:`second`}),`, `,n.jsx(r.code,{children:`millisecond`}),`, `,n.jsx(r.code,{children:`microsecond`}),`, `,n.jsx(r.code,{children:`nanosecond`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Comprimento (9 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`centimeter`}),`, `,n.jsx(r.code,{children:`meter`}),`, `,n.jsx(r.code,{children:`kilometer`}),`, `,n.jsx(r.code,{children:`millimeter`}),`, `,n.jsx(r.code,{children:`foot`}),`, `,n.jsx(r.code,{children:`inch`}),`, `,n.jsx(r.code,{children:`yard`}),`, `,n.jsx(r.code,{children:`mile`}),`, `,n.jsx(r.code,{children:`mile-scandinavian`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Massa (5 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`gram`}),`, `,n.jsx(r.code,{children:`kilogram`}),`, `,n.jsx(r.code,{children:`ounce`}),`, `,n.jsx(r.code,{children:`pound`}),`, `,n.jsx(r.code,{children:`stone`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Volume (4 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`liter`}),`, `,n.jsx(r.code,{children:`milliliter`}),`, `,n.jsx(r.code,{children:`gallon`}),`, `,n.jsx(r.code,{children:`fluid-ounce`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Área (2 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`acre`}),`, `,n.jsx(r.code,{children:`hectare`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Temperatura (2 unidades)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`celsius`}),`, `,n.jsx(r.code,{children:`fahrenheit`})]}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Ângulo (1 unidade)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`degree`})}),`
`]}),`
`,n.jsx(r.p,{children:n.jsx(r.strong,{children:`Concentração (1 unidade)`})}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsx(r.li,{children:n.jsx(r.code,{children:`percent`})}),`
`]}),`
`,n.jsxs(r.p,{children:[`Também há suporte a `,n.jsx(r.strong,{children:`unidades compostas`}),` (por exemplo, `,n.jsx(r.code,{children:`'meter-per-second'`}),`, `,n.jsx(r.code,{children:`'kilogram-per-square-meter'`}),`)`]}),`
`,n.jsxs(r.h4,{id:`opções-de-exibição-de-unidades`,children:[`Opções de exibição de unidades`,n.jsx(r.a,{className:`header-link`,href:`#opções-de-exibição-de-unidades`,children:`#`})]}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'long'`}),` - Nome completo da unidade (por exemplo, "12.34 meters")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'short'`}),` - Unidade abreviada (por exemplo, "12.34 m")`]}),`
`,n.jsxs(r.li,{children:[n.jsx(r.code,{children:`'narrow'`}),` - Forma mais compacta (por exemplo, "12.34m")`]}),`
`]}),`
`,n.jsxs(r.h3,{id:`exemplo-de-uso`,children:[`Exemplo de uso`,n.jsx(r.a,{className:`header-link`,href:`#exemplo-de-uso`,children:`#`})]}),`
`,n.jsxs(r.h4,{id:`importação-global`,children:[`Importação global`,n.jsx(r.a,{className:`header-link`,href:`#importação-global`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` currency `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currencySign`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'accounting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`currency`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`-`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Unit formatting`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` unit `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'unit'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`unit`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilometer-per-hour'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`unitDisplay`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'long'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`unit`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "100 kilometers per hour"`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Rounding with increment`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` rounded `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`roundingIncrement`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`5`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`minimumFractionDigits`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`maximumFractionDigits`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`rounded`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`10.03`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "$10.05" (rounded to nearest 0.05)`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Format range`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` range `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'percent'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`range`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`formatRange`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`0.2`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token number`,children:`0.3`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "20% – 30%"`}),`
`]})]})}),`
`,n.jsxs(i,{type:`info`,children:[n.jsx(r.p,{children:`A importação global não inclui declarações de tipos do TypeScript. Para projetos TypeScript, recomendamos importar módulos ES.`}),n.jsx(r.p,{children:`Se optar pela importação global, inclua manualmente no projeto os arquivos de declaração de tipos correspondentes (.d.ts) para evitar erros de tipo.`})]}),`
`,n.jsxs(r.h4,{id:`módulos-es`,children:[`Módulos ES`,n.jsx(r.a,{className:`header-link`,href:`#módulos-es`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-js`,children:n.jsxs(r.code,{className:`language-js code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword module`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),`
`]}),n.jsx(r.span,{className:`code-line`,children:`
`}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// Currency with accounting sign`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` currency `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsxs(r.span,{className:`token class-name`,children:[`Intl`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),`NumberFormat`]}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`style`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'currency'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currency`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'USD'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token literal-property property`,children:`currencySign`}),n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'accounting'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`currency`,n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`-`}),n.jsx(r.span,{className:`token number`,children:`100`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// "($100.00)"`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`instalação`,children:[`Instalação`,n.jsx(r.a,{className:`header-link`,href:`#instalação`,children:`#`})]}),`
`,n.jsxs(s,{groupId:`npm`,defaultValue:`npm`,values:[{label:`npm`,value:`npm`},{label:`yarn`,value:`yarn`},{label:`pnpm`,value:`pnpm`}],children:[n.jsx(o,{value:`npm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`npm`}),` i @formatjs/intl-numberformat
`]})})})}),n.jsx(o,{value:`yarn`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`yarn`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})}),n.jsx(o,{value:`pnpm`,children:n.jsx(r.pre,{className:`language-sh`,children:n.jsx(r.code,{className:`language-sh code-highlight`,children:n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token function`,children:`pnpm`}),` `,n.jsx(r.span,{className:`token function`,children:`add`}),` @formatjs/intl-numberformat
`]})})})})]}),`
`,n.jsxs(r.h2,{id:`requisitos`,children:[`Requisitos`,n.jsx(r.a,{className:`header-link`,href:`#requisitos`,children:`#`})]}),`
`,n.jsx(r.p,{children:`Este pacote exige os seguintes recursos:`}),`
`,n.jsxs(r.ul,{children:[`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[`Suporte nativo a `,n.jsx(r.code,{children:`Proxy`}),` para o comportamento do construtor.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/getCanonicalLocales`,children:n.jsx(r.code,{children:`Intl.getCanonicalLocales`})}),` ou `,n.jsx(r.a,{href:`intl-getcanonicallocales`,children:`polyfill`})]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Locale`,children:n.jsx(r.code,{children:`Intl.Locale`})}),` ou `,n.jsx(r.a,{href:`intl-locale`,children:`polyfill`}),`.`]}),`
`]}),`
`,n.jsxs(r.li,{children:[`
`,n.jsxs(r.p,{children:[n.jsx(r.a,{href:`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/PluralRules`,children:n.jsx(r.code,{children:`Intl.PluralRules`})}),` ou `,n.jsx(r.a,{href:`intl-pluralrules`,children:`polyfill`}),`.`]}),`
`]}),`
`]}),`
`,n.jsxs(r.h2,{id:`recursos`,children:[`Recursos`,n.jsx(r.a,{className:`header-link`,href:`#recursos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Tudo o que consta na especificação da API de internacionalização do ES2020 (`,n.jsx(r.a,{href:`https://tc39.es/ecma402`,children:`https://tc39.es/ecma402`}),`).`]}),`
`,n.jsxs(r.p,{children:[`Os sistemas de numeração numéricos do CLDR estão disponíveis pela opção
`,n.jsx(r.code,{children:`numberingSystem`}),` ou pela extensão `,n.jsx(r.code,{children:`nu`}),` da localidade. A formatação usa os dígitos,
símbolos e padrões de localidade de cada sistema, inclusive dígitos de planos
suplementares, como os do adlam:`]}),`
`,n.jsx(r.pre,{className:`language-ts`,children:n.jsxs(r.code,{className:`language-ts code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`NumberFormat`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`numberingSystem`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token string`,children:`'adlm'`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token function`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`12345.67`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:`// '𞥑𞥒,𞥓𞥔𞥕.𞥖𞥗'`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`uso`,children:[`Uso`,n.jsx(r.a,{className:`header-link`,href:`#uso`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`via-polyfill-fastlyio`,children:[`Via polyfill-fastly.io`,n.jsx(r.a,{className:`header-link`,href:`#via-polyfill-fastlyio`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Use o `,n.jsx(r.a,{href:`https://polyfill-fastly.io/`,children:`Construtor de URL do polyfill-fastly.io`}),` para criar uma tag de script do polyfill de `,n.jsx(r.code,{children:`Intl.NumberFormat`}),`. Por padrão, a URL gerada não inclui dados de localidade. Para adicioná-los, acrescente `,n.jsx(r.code,{children:`Intl.NumberFormat.~locale.<locale>`}),` à lista de recursos junto com os dados de localidade dos demais polyfills necessários. Por exemplo:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.p,{children:[`Ou, se `,n.jsx(r.code,{children:`Intl.PluralRules`}),` também precisar de um polyfill:`]}),`
`,n.jsx(r.pre,{className:`language-html`,children:n.jsxs(r.code,{className:`language-html code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token comment`,children:"<!-- Polyfill Intl.NumberFormat, its dependencies & `en` locale data -->"}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`<`}),`script`]}),` `,n.jsx(r.span,{className:`token attr-name`,children:`src`}),n.jsxs(r.span,{className:`token attr-value`,children:[n.jsx(r.span,{className:`token punctuation attr-equals`,children:`=`}),n.jsx(r.span,{className:`token punctuation`,children:`"`}),`https://polyfill-fastly.io/v3/polyfill.min.js?features=Intl.NumberFormat,Intl.NumberFormat.~locale.en,Intl.PluralRules.~locale.en`,n.jsx(r.span,{className:`token punctuation`,children:`"`})]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),n.jsx(r.span,{className:`token script`}),n.jsxs(r.span,{className:`token tag`,children:[n.jsxs(r.span,{className:`token tag`,children:[n.jsx(r.span,{className:`token punctuation`,children:`</`}),`script`]}),n.jsx(r.span,{className:`token punctuation`,children:`>`})]}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`simples`,children:[`Simples`,n.jsx(r.a,{className:`header-link`,href:`#simples`,children:`#`})]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill.js'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`import`}),` `,n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/locale-data/en.js'`}),` `,n.jsx(r.span,{className:`token comment`,children:`// locale-data for en`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`importação-dinâmica--detecção-de-recursos`,children:[`Importação dinâmica + detecção de recursos`,n.jsx(r.a,{className:`header-link`,href:`#importação-dinâmica--detecção-de-recursos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`shouldPolyfill()`}),` verifica o suporte nativo a consultas de localidade, formatação de
intervalos e formatação em partes. Se a verificação do ambiente gerar uma exceção, o
polyfill também será selecionado.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`async`}),` `,n.jsx(r.span,{className:`token keyword`,children:`function`}),` `,n.jsx(r.span,{className:`token function`,children:`polyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token builtin`,children:`string`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`const`}),` unsupportedLocale `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token function`,children:`shouldPolyfill`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`locale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// This locale is supported`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`if`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token operator`,children:`!`}),`unsupportedLocale`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsx(r.span,{className:`token keyword`,children:`return`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token comment`,children:`// Load the polyfill 1st BEFORE loading data`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'@formatjs/intl-numberformat/polyfill-force.js'`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token keyword`,children:`await`}),` `,n.jsx(r.span,{className:`token keyword`,children:`import`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`    `,n.jsxs(r.span,{className:`token template-string`,children:[n.jsx(r.span,{className:`token template-punctuation string`,children:"`"}),n.jsx(r.span,{className:`token string`,children:`@formatjs/intl-numberformat/locale-data/`}),n.jsxs(r.span,{className:`token interpolation`,children:[n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:"${"}),`unsupportedLocale`,n.jsx(r.span,{className:`token interpolation-punctuation punctuation`,children:`}`})]}),n.jsx(r.span,{className:`token string`,children:`.js`}),n.jsx(r.span,{className:`token template-punctuation string`,children:"`"})]}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token punctuation`,children:`}`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`unidades-aceitas`,children:[`Unidades aceitas`,n.jsx(r.a,{className:`header-link`,href:`#unidades-aceitas`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`unidades-simples`,children:[`Unidades simples`,n.jsx(r.a,{className:`header-link`,href:`#unidades-simples`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Atualmente, `,n.jsx(r.a,{href:`https://tc39.es/ecma402/#sec-issanctionedsimpleunitidentifier`,children:`a especificação`}),` define a seguinte lista de unidades autorizadas.`]}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`type`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Unit`}),` `,n.jsx(r.span,{className:`token operator`,children:`=`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'acre'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'bit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'byte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'celsius'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'centimeter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'day'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'degree'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'fahrenheit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'fluid-ounce'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'foot'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gallon'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gigabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gigabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'gram'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'hectare'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'hour'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'inch'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilobit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilobyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilogram'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'kilometer'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'liter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'megabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'megabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'meter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'microsecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'mile'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'mile-scandinavian'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'millimeter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'milliliter'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'millisecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'minute'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'month'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'nanosecond'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'ounce'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'percent'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'petabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'pound'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'second'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'stone'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'terabit'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'terabyte'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'week'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'yard'`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[`  `,n.jsx(r.span,{className:`token operator`,children:`|`}),` `,n.jsx(r.span,{className:`token string`,children:`'year'`}),`
`]})]})}),`
`,n.jsxs(r.h3,{id:`unidades-compostas`,children:[`Unidades compostas`,n.jsx(r.a,{className:`header-link`,href:`#unidades-compostas`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Você pode especificar uma unidade `,n.jsx(r.code,{children:`X-per-Y`}),`, em que `,n.jsx(r.code,{children:`X`}),` e `,n.jsx(r.code,{children:`Y`}),` são unidades simples
autorizadas (por exemplo, `,n.jsx(r.code,{children:`kilometer-per-hour`}),`). A biblioteca escolhe o padrão
localizado mais adequado para formatar essa unidade composta.`]}),`
`,n.jsxs(r.h2,{id:`validação-do-sistema-de-numeração`,children:[`Validação do sistema de numeração`,n.jsx(r.a,{className:`header-link`,href:`#validação-do-sistema-de-numeração`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Se o valor de `,n.jsx(r.code,{children:`numberingSystem`}),` for bem-formado, mas não tiver suporte, será usado o
sistema de numeração aceito pela localidade. Apenas identificadores de tipo Unicode
malformados geram `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.h2,{id:`opções-que-podem-ser-chamadas`,children:[`Opções que podem ser chamadas`,n.jsx(r.a,{className:`header-link`,href:`#opções-que-podem-ser-chamadas`,children:`#`})]}),`
`,n.jsx(r.p,{children:`As opções podem ser objetos de função com propriedades de formatação. O construtor lê
essas propriedades sem chamar a função.`}),`
`,n.jsx(r.pre,{className:`language-tsx`,children:n.jsxs(r.code,{className:`language-tsx code-highlight`,children:[n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`const`}),` options `,n.jsx(r.span,{className:`token operator`,children:`=`}),` `,n.jsx(r.span,{className:`token known-class-name class-name`,children:`Object`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`assign`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token arrow operator`,children:`=>`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` `,n.jsx(r.span,{className:`token punctuation`,children:`{`}),`maximumFractionDigits`,n.jsx(r.span,{className:`token operator`,children:`:`}),` `,n.jsx(r.span,{className:`token number`,children:`2`}),n.jsx(r.span,{className:`token punctuation`,children:`}`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),`
`]}),n.jsxs(r.span,{className:`code-line`,children:[n.jsx(r.span,{className:`token keyword`,children:`new`}),` `,n.jsx(r.span,{className:`token class-name`,children:`Intl`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:n.jsx(r.span,{className:`token maybe-class-name`,children:`NumberFormat`})}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token string`,children:`'en'`}),n.jsx(r.span,{className:`token punctuation`,children:`,`}),` options`,n.jsx(r.span,{className:`token punctuation`,children:`)`}),n.jsx(r.span,{className:`token punctuation`,children:`.`}),n.jsx(r.span,{className:`token method function property-access`,children:`format`}),n.jsx(r.span,{className:`token punctuation`,children:`(`}),n.jsx(r.span,{className:`token number`,children:`1.234`}),n.jsx(r.span,{className:`token punctuation`,children:`)`}),` `,n.jsx(r.span,{className:`token comment`,children:`// '1.23'`}),`
`]})]})}),`
`,n.jsxs(r.h2,{id:`testes-de-conformidade`,children:[`Testes de conformidade`,n.jsx(r.a,{className:`header-link`,href:`#testes-de-conformidade`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O alvo `,n.jsx(r.code,{children:`:test262`}),` do repositório executa os testes originais e verifica uma referência
explícita de falhas conhecidas. Passar nessa verificação não significa que todos os
testes passaram. Execute `,n.jsx(r.code,{children:`bazel test //packages/intl-numberformat:test262-strict`}),` para
exigir que não haja falhas. Os dois modos informam separadamente as contagens de
execuções bem-sucedidas e com falha.`]}),`
`,n.jsxs(r.p,{children:[`Com `,n.jsx(r.code,{children:`signDisplay: "exceptZero"`}),`, NaN não tem sinal (`,n.jsx(r.code,{children:`"NaN"`}),` em inglês). A opção
`,n.jsx(r.code,{children:`signDisplay: "always"`}),` continua incluindo o sinal de mais (`,n.jsx(r.code,{children:`"+NaN"`}),`).`]}),`
`,n.jsxs(r.h3,{id:`argumentos-de-intervalo`,children:[`Argumentos de intervalo`,n.jsx(r.a,{className:`header-link`,href:`#argumentos-de-intervalo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`formatRange(start, end)`}),` e `,n.jsx(r.code,{children:`formatRangeToParts(start, end)`}),` exigem os dois extremos.
Extremos ausentes ou com valor `,n.jsx(r.code,{children:`undefined`}),` geram `,n.jsx(r.code,{children:`TypeError`}),` antes da conversão de
qualquer um dos valores. Extremos NaN geram `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Os métodos de formatação geram `,n.jsx(r.code,{children:`TypeError`}),` para valores Symbol, inclusive objetos que se
convertem em Symbol. Strings numéricas inválidas continuam sendo formatadas como NaN.`]}),`
`,n.jsxs(r.h3,{id:`validação-das-opções`,children:[`Validação das opções`,n.jsx(r.a,{className:`header-link`,href:`#validação-das-opções`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Os identificadores de unidades diferenciam maiúsculas de minúsculas: `,n.jsx(r.code,{children:`mile`}),` é válido,
mas `,n.jsx(r.code,{children:`MILE`}),` gera `,n.jsx(r.code,{children:`RangeError`}),`, mesmo quando o estilo selecionado não exibe unidades.
Incrementos de arredondamento sem suporte também geram `,n.jsx(r.code,{children:`RangeError`}),`.`]}),`
`,n.jsxs(r.p,{children:[`As unidades `,n.jsx(r.code,{children:`microsecond`}),` e `,n.jsx(r.code,{children:`nanosecond`}),` são aceitas, inclusive em unidades compostas e
na lista de `,n.jsx(r.code,{children:`Intl.supportedValuesOf("unit")`}),`.`]}),`
`,n.jsxs(r.p,{children:[`Carregar os dados da localidade `,n.jsx(r.code,{children:`und`}),` preserva os dados existentes de inglês. Os padrões
da raiz permanecem separados dos padrões de cada idioma, independentemente da ordem de
registro.`]}),`
`,n.jsxs(r.h3,{id:`métodos-nativos`,children:[`Métodos nativos`,n.jsx(r.a,{className:`header-link`,href:`#métodos-nativos`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Os métodos de NumberFormat podem ser chamados, mas não instanciados com `,n.jsx(r.code,{children:`new`}),`. Eles não
têm uma propriedade `,n.jsx(r.code,{children:`prototype`}),` própria.`]}),`
`,n.jsxs(r.h3,{id:`prioridade-de-arredondamento`,children:[`Prioridade de arredondamento`,n.jsx(r.a,{className:`header-link`,href:`#prioridade-de-arredondamento`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`roundingPriority`}),` compara a precisão do arredondamento antes da remoção dos zeros
finais. Com `,n.jsx(r.code,{children:`minimumSignificantDigits: 2`}),` e `,n.jsx(r.code,{children:`minimumFractionDigits: 2`}),`, a formatação de
`,n.jsx(r.code,{children:`1`}),` produz `,n.jsx(r.code,{children:`"1.0"`}),` para `,n.jsx(r.code,{children:`"morePrecision"`}),` e `,n.jsx(r.code,{children:`"1.00"`}),` para `,n.jsx(r.code,{children:`"lessPrecision"`}),`.`]}),`
`,n.jsxs(r.h3,{id:`validação-do-receptor`,children:[`Validação do receptor`,n.jsx(r.a,{className:`header-link`,href:`#validação-do-receptor`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Os métodos de formatação exigem um receptor NumberFormat inicializado. Objetos simples,
objetos que herdam de NumberFormat.prototype e proxies de instâncias geram `,n.jsx(r.code,{children:`TypeError`}),`
antes da conversão dos argumentos. Alterar o protótipo de uma instância real não remove
sua marca interna.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`resolvedOptions()`}),` retorna as propriedades na ordem da especificação, inclusive
`,n.jsx(r.code,{children:`roundingPriority`}),` antes de `,n.jsx(r.code,{children:`trailingZeroDisplay`}),`.`]}),`
`,n.jsx(r.p,{children:`A seleção interna de plural usa opções com protótipo nulo para impedir que getters de
opções herdados afetem NumberFormat ou os consumidores de RelativeTimeFormat que o
utilizam.`}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`useGrouping: "auto"`}),` respeita o mínimo de dígitos de agrupamento do CLDR. Números de
quatro dígitos em polonês continuam sem agrupamento. O valor `,n.jsx(r.code,{children:`"always"`}),` continua
solicitando o agrupamento.`]}),`
`,n.jsxs(r.p,{children:[`Os dados de localidade registram as variantes de conteúdo padrão do CLDR, como `,n.jsx(r.code,{children:`en-US`}),`
para inglês. Carregar dados regionais preserva os dados de idioma carregados
explicitamente.`]}),`
`,n.jsxs(r.p,{children:[`Intervalos numéricos preservam os separadores específicos de cada localidade. Os afixos
compartilhados recebem o rótulo `,n.jsx(r.code,{children:`shared`}),` de `,n.jsx(r.code,{children:`formatRangeToParts`}),`. Sinais distintos nos
extremos permanecem separados.`]}),`
`,n.jsxs(r.p,{children:[`Intervalos cujos extremos têm formatação idêntica usam um sinal de aproximação adequado
à localidade, por exemplo, `,n.jsx(r.code,{children:`~$3`}),` em inglês. Sua posição segue o padrão de sinais da
localidade.`]}),`
`,n.jsx(r.p,{children:`Extremos com sinais iguais podem compartilhar um afixo de moeda ou unidade no intervalo.
Sinais diferentes permanecem separados.`}),`
`,n.jsxs(r.h2,{id:`pré-processamento-dos-padrões-de-localidade`,children:[`Pré-processamento dos padrões de localidade`,n.jsx(r.a,{className:`header-link`,href:`#pré-processamento-dos-padrões-de-localidade`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Os bundles de localidade gerados incluem padrões numéricos preparados e compartilhados
com o SDK em Rust. Os dados de localidade existentes sem padrões preparados continuam
sendo aceitos por `,n.jsx(r.code,{children:`NumberFormat.__addLocaleData()`}),`. As importações por localidade
continuam compatíveis com tree-shaking.`]}),`
`,n.jsxs(r.h2,{id:`extensão-do-hermes-em-rust`,children:[`Extensão do Hermes em Rust`,n.jsx(r.a,{className:`header-link`,href:`#extensão-do-hermes-em-rust`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`O crate experimental `,n.jsx(r.code,{children:`formatjs_intl_numberformat`}),` implementa formatação, partes,
intervalos e opções resolvidas com os mesmos dados gerados do CLDR que o polyfill
TypeScript. Aceita os estilos decimal, percentual, monetário e de unidade, inclusive com
notação compacta, científica e de engenharia.`]}),`
`,n.jsxs(r.p,{children:[`O `,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`SDK Hermes Intl`}),` compila os dados de localidade
selecionados em Rust. Para provedores Rust personalizados, compile
`,n.jsx(r.code,{children:`//crates/intl_numberformat:locale_data`}),` e use `,n.jsx(r.code,{children:`Registry::add_locale_data`}),`. Sem
compilação, o registro começa vazio. Os formatadores existentes mantêm seus registros de
localidade quando se registra um pacote substituto. A função `,n.jsx(r.code,{children:`add_unit_data`}),` atualiza
explicitamente os padrões compartilhados de unidades.`]}),`
`,n.jsxs(r.p,{children:[n.jsx(r.code,{children:`Registry::create`}),` aceita tags de localidade e opções tipadas. Os métodos de formatação
aceitam as strings normalizadas de ToIntlMathematicalValue do ambiente, preservando os
valores inteiros exatos de BigInt. A fachada do Hermes cuida da coerção observável em
JavaScript e da ordem dos getters de opções. A ABI C que detém os dados captura a
resolução de localidade separadamente das opções de formatação posteriores, preservando
as instâncias existentes mesmo quando o registro é substituído ou destruído. Vincule o
alvo `,n.jsx(r.code,{children:`:numberformat`}),` do SDK e chame `,n.jsx(r.code,{children:`formatjs::installNumberFormat`}),` após a canonização.
Para a configuração pré-compilada, use `,n.jsx(r.code,{children:`js/38-IntlNumberFormat.js`}),` e a sobrecarga do
instalador que recebe o objeto de configuração. Para substituições explícitas em tempo
de execução, use `,n.jsx(r.code,{children:`Intl.NumberFormat.__addLocaleData(jsonText)`}),`. Como elas têm regras de
plural próprias, não é necessário instalar PluralRules em JS. O SDK inclui bibliotecas
para Linux/macOS, cabeçalhos públicos, o código-fonte do adaptador e um teste de fumaça
tipado com um consumidor independente. Consulte o
`,n.jsx(r.a,{href:`/docs/guides/hermes-intl`,children:`guia do SDK do Hermes`}),`.`]}),`
`,n.jsx(r.p,{children:`Os expoentes científicos usam dígitos localizados, independentemente dos incrementos de
arredondamento da mantissa. Quando falta a tradução do nome de uma moeda, usa-se o
código da moeda.`}),`
`,n.jsxs(r.h2,{id:`desempenho-medido`,children:[`Desempenho medido`,n.jsx(r.a,{className:`header-link`,href:`#desempenho-medido`,children:`#`})]}),`
`,n.jsxs(r.h3,{id:`typescript-e-javascript-nativo`,children:[`TypeScript e JavaScript nativo`,n.jsx(r.a,{className:`header-link`,href:`#typescript-e-javascript-nativo`,children:`#`})]}),`
`,n.jsxs(r.p,{children:[`Medições de 2026-10-31 em Apple M4 Max, macOS arm64, Node 24.14.0 / ICU 78.2, revisão `,n.jsx(r.code,{children:`56d15e997`}),`. Mediana de sete rodadas após aquecimento.`]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`TS com todos os auxiliares (ops/s)`}),n.jsx(r.th,{style:{textAlign:`right`},children:`JS nativo (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação decimal`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,599,170`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,587,734`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,831,639`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,485,792`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,448,501`}),n.jsx(r.td,{style:{textAlign:`right`},children:`830,322`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`585,925`}),n.jsx(r.td,{style:{textAlign:`right`},children:`584,530`}),n.jsx(r.td,{style:{textAlign:`right`},children:`63,138`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`621,251`}),n.jsx(r.td,{style:{textAlign:`right`},children:`627,891`}),n.jsx(r.td,{style:{textAlign:`right`},children:`55,439`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Valores de tempo x60`}),n.jsx(r.td,{style:{textAlign:`right`},children:`79,629`}),n.jsx(r.td,{style:{textAlign:`right`},children:`80,705`}),n.jsx(r.td,{style:{textAlign:`right`},children:`98,065`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação monetária`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,212,590`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,200,218`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,460,517`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação de unidade`}),n.jsx(r.td,{style:{textAlign:`right`},children:`847,284`}),n.jsx(r.td,{style:{textAlign:`right`},children:`510,565`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,103,808`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação percentual`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,484,939`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,473,882`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,439,826`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação científica`}),n.jsx(r.td,{style:{textAlign:`right`},children:`821,324`}),n.jsx(r.td,{style:{textAlign:`right`},children:`831,359`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,729,988`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação compacta`}),n.jsx(r.td,{style:{textAlign:`right`},children:`320,403`}),n.jsx(r.td,{style:{textAlign:`right`},children:`271,129`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,385,488`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação de dígitos significativos`}),n.jsx(r.td,{style:{textAlign:`right`},children:`728,792`}),n.jsx(r.td,{style:{textAlign:`right`},children:`760,763`}),n.jsx(r.td,{style:{textAlign:`right`},children:`3,430,845`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Construção + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`414,271`}),n.jsx(r.td,{style:{textAlign:`right`},children:`388,558`}),n.jsx(r.td,{style:{textAlign:`right`},children:`212,664`})]})]})]}),`
`,n.jsxs(r.p,{children:[`A coluna TS usa os auxiliares Intl do ambiente. Na coluna TS com todos os auxiliares,
todas as APIs Intl do FormatJS estão instaladas. As medições excluem o carregamento de
módulos e o registro de dados. As linhas de construção incluem `,n.jsx(r.code,{children:`resolvedOptions()`}),`. São
microbenchmarks de desktop. Os dados de localidade nativos podem variar. O símbolo †
indica linhas com alta variação (máximo/mínimo das rodadas > 1,5). Veja as
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills`,children:`cargas de trabalho, os comandos e os resultados brutos`}),`.`]}),`
`,n.jsxs(r.h3,{id:`núcleo-rust`,children:[`Núcleo Rust`,n.jsx(r.a,{className:`header-link`,href:`#núcleo-rust`,children:`#`})]}),`
`,n.jsxs(r.table,{children:[n.jsx(r.thead,{children:n.jsxs(r.tr,{children:[n.jsx(r.th,{children:`Operação do núcleo Rust`}),n.jsx(r.th,{style:{textAlign:`right`},children:`µs/chamada`}),n.jsx(r.th,{style:{textAlign:`right`},children:`Núcleo Rust (ops/s)`})]})}),n.jsxs(r.tbody,{children:[n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação decimal`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.430`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,326,815`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.409`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,442,026`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRange`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.035`}),n.jsx(r.td,{style:{textAlign:`right`},children:`966,362`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`formatRangeToParts`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.950`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,052,147`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Valores de tempo x60`}),n.jsx(r.td,{style:{textAlign:`right`},children:`14.991`}),n.jsx(r.td,{style:{textAlign:`right`},children:`66,706`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação monetária`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.675`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,480,993`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação de unidade`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.022`}),n.jsx(r.td,{style:{textAlign:`right`},children:`978,777`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação percentual`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.549`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,820,686`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação científica`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.565`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,770,631`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação compacta`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.717`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1,394,030`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Formatação de dígitos significativos`}),n.jsx(r.td,{style:{textAlign:`right`},children:`0.483`}),n.jsx(r.td,{style:{textAlign:`right`},children:`2,068,331`})]}),n.jsxs(r.tr,{children:[n.jsx(r.td,{children:`Construção + resolvedOptions`}),n.jsx(r.td,{style:{textAlign:`right`},children:`1.057`}),n.jsx(r.td,{style:{textAlign:`right`},children:`945,655`})]})]})]}),`
`,n.jsxs(r.p,{children:[`Mesma máquina e revisão do código, build otimizado de Rust e sete rodadas após
aquecimento. Os tempos do núcleo Rust excluem Hermes/JSI e o trabalho na interface com
JS. As entradas são strings Rust ou sequências UTF-16 preparadas previamente. Diferenças
nos dados e nas interfaces das APIs impedem afirmar ganhos de velocidade por comparação
direta com TS/JS nativo. O símbolo † indica máximo/mínimo das rodadas > 1,5.
`,n.jsx(r.a,{href:`https://github.com/formatjs/formatjs/tree/main/benchmarks/polyfills#rust-core-suite`,children:`Detalhes das cargas de trabalho e resultados brutos`}),`.`]})]})}function i(e={}){let{wrapper:i}={...t(),...e.components};return i?n.jsx(i,{...e,children:n.jsx(r,{...e})}):r(e)}function a(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{i as default};